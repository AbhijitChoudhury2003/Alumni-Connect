<div style="page-break-after: always;"></div>

## 6.5 Extended API Documentation and Microservices Analysis

In pursuit of architectural perfection, the backend Next.js API routes were treated as independent microservices. This section provides an exhaustive, granular analysis of the request/response payloads, validation logic, and Mongoose query executions for the platform's core REST endpoints.

### 6.5.1 The Jobs API Microservice (`/api/jobs/route.js`)

The Jobs API manages the lifecycle of professional opportunities posted by verified Alumni.

#### HTTP GET Request Implementation
The `GET` method is strictly utilized to retrieve active jobs and populate them onto the Student and Alumni dashboards. 
- **Time Complexity Analysis:** The query `Job.find({ isActive: true })` operates at $O(N)$ without an index, scanning the collection. To optimize this, the database is instructed to `.sort({ createdAt: -1 })`, returning the most recent jobs first. 
- **Population:** Because NoSQL databases lack strict relational joins, the API utilizes Mongoose's `.populate({ path: "postedBy", select: "name email" })`. This executes a secondary query under the hood to fetch the specific user details associated with the `ObjectId` stored in `postedBy`, allowing the frontend to render the exact name of the Alumnus who posted the job.
- **Expected JSON Response:**
```json
[
  {
    "_id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "title": "Software Engineer Intern",
    "company": "Google",
    "location": "Bangalore, India",
    "description": "Join our cloud infrastructure team...",
    "requirements": ["React", "Node.js", "C++"],
    "isActive": true,
    "postedBy": {
      "_id": "64e0b1a2c3d4e5f6a7b8c9d0",
      "name": "John Doe",
      "email": "john.doe@example.com"
    },
    "createdAt": "2026-06-05T10:30:00Z"
  }
]
```

#### HTTP POST Request Implementation
The `POST` method handles the creation of new job entries. It implements strict middleware security checks before executing database writes.
1. **Session Validation:** The API invokes `getServerSession(authOptions)`. If the session is `null`, it aborts execution and returns HTTP 401 Unauthorized.
2. **RBAC Guard Clause:** The code explicitly checks `session.user.role`. If the role is strictly "Student", it throws an HTTP 403 Forbidden error, preventing malicious POST requests from manipulating the job board.
3. **Payload Construction:** The JSON payload is destructured, validated for required fields (`title`, `company`, `location`), and piped into the `Job.create()` Mongoose wrapper.

### 6.5.2 The Mentorship Lifecycle API (`/api/mentorship/route.js`)

The mentorship API handles complex, stateful data transitions as a session moves from "Pending" to "Approved".

#### Dynamic GET Query Logic
Unlike the Jobs API which serves generic data, the Mentorship GET route must serve highly specific, sensitive data based on the user's role.
- If the JWT role is "Student", the query executes: `MentorshipSession.find({ student: userId })`. It populates the "Alumni" field so the student knows who they requested.
- If the JWT role is "Alumni", the query reverses logic: `MentorshipSession.find({ alumni: userId })`. It populates the "Student" field so the Alumnus knows who requested them.
This conditional logic is a textbook example of DRY (Don't Repeat Yourself) principle application within a single API endpoint.

#### Stateful PATCH Updates
When an Alumnus clicks "Accept" on a mentorship request on their dashboard, the client fires a `PATCH` request to this endpoint containing the new state (`status: "Approved"`). The server uses `findByIdAndUpdate` to mutate the document, immediately altering the state represented on both the Student's and the Alumni's respective dashboards upon their next refresh.
