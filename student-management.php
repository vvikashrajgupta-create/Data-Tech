<?php
require_once "db.php";

// Secure HTML output
function e($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
}

$message = "";
$error = "";

// ADD STUDENT
if ($_SERVER["REQUEST_METHOD"] === "POST" &&
    ($_POST["action"] ?? "") === "add") {

    $name = trim($_POST["student_name"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $phone = trim($_POST["phone"] ?? "");
    $course = trim($_POST["course"] ?? "");
    $status = $_POST["status"] ?? "Active";

    if ($name === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = "Please enter a valid name and email.";
    } elseif (!in_array($status, ["Active", "Pending"], true)) {
        $error = "Invalid student status.";
    } else {
        $stmt = $conn->prepare(
            "INSERT INTO students
            (student_name, email, phone, course, status)
            VALUES (?, ?, ?, ?, ?)"
        );

        $stmt->bind_param(
            "sssss", $name, $email, $phone, $course, $status
        );

        if ($stmt->execute()) {
            header("Location: student-management.php?success=added");
            exit;
        } else {
            $error = "Student could not be added.";
        }

        $stmt->close();
    }
}

// UPDATE STUDENT
if ($_SERVER["REQUEST_METHOD"] === "POST" &&
    ($_POST["action"] ?? "") === "update") {

    $id = (int)($_POST["id"] ?? 0);
    $name = trim($_POST["student_name"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $phone = trim($_POST["phone"] ?? "");
    $course = trim($_POST["course"] ?? "");
    $status = $_POST["status"] ?? "Active";

    if ($id <= 0 || $name === "" ||
        !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = "Please enter valid student details.";
    } elseif (!in_array($status, ["Active", "Pending"], true)) {
        $error = "Invalid student status.";
    } else {
        $stmt = $conn->prepare(
            "UPDATE students
             SET student_name=?, email=?, phone=?, course=?, status=?
             WHERE id=?"
        );

        $stmt->bind_param(
            "sssssi", $name, $email, $phone, $course, $status, $id
        );

        if ($stmt->execute()) {
            header("Location: student-management.php?success=updated");
            exit;
        } else {
            $error = "Student could not be updated.";
        }

        $stmt->close();
    }
}

// DELETE STUDENT
if ($_SERVER["REQUEST_METHOD"] === "POST" &&
    ($_POST["action"] ?? "") === "delete") {

    $id = (int)($_POST["id"] ?? 0);

    if ($id > 0) {
        $stmt = $conn->prepare(
            "DELETE FROM students WHERE id=?"
        );

        $stmt->bind_param("i", $id);

        if ($stmt->execute()) {
            header("Location: student-management.php?success=deleted");
            exit;
        } else {
            $error = "Student could not be deleted.";
        }

        $stmt->close();
    }
}

// EDIT: GET STUDENT DETAILS
$editStudent = null;

if (isset($_GET["edit"])) {
    $editId = (int)$_GET["edit"];

    $stmt = $conn->prepare(
        "SELECT * FROM students WHERE id=?"
    );

    $stmt->bind_param("i", $editId);
    $stmt->execute();

    $result = $stmt->get_result();
    $editStudent = $result->fetch_assoc();

    $stmt->close();

    if (!$editStudent) {
        $error = "Student record not found.";
    }
}

// SEARCH STUDENTS
$search = trim($_GET["search"] ?? "");

if ($search !== "") {
    $keyword = "%" . $search . "%";

    $stmt = $conn->prepare(
        "SELECT * FROM students
         WHERE student_name LIKE ?
         OR email LIKE ?
         OR phone LIKE ?
         OR course LIKE ?
         ORDER BY id DESC"
    );

    $stmt->bind_param(
        "ssss", $keyword, $keyword, $keyword, $keyword
    );

    $stmt->execute();
    $students = $stmt->get_result();

} else {
    $students = $conn->query(
        "SELECT * FROM students ORDER BY id DESC"
    );
}

// DASHBOARD COUNTS
$totalResult = $conn->query(
    "SELECT COUNT(*) AS total FROM students"
);
$totalStudents = $totalResult->fetch_assoc()["total"];

$activeResult = $conn->query(
    "SELECT COUNT(*) AS total FROM students WHERE status='Active'"
);
$activeStudents = $activeResult->fetch_assoc()["total"];

$pendingResult = $conn->query(
    "SELECT COUNT(*) AS total FROM students WHERE status='Pending'"
);
$pendingStudents = $pendingResult->fetch_assoc()["total"];

$success = $_GET["success"] ?? "";
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>DataTech - Student Management</title>

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          rel="stylesheet">

    <style>
        body {
            background: #f4f7fc;
            font-family: Arial, sans-serif;
        }

        .navbar {
            background: #0d6efd;
        }

        .page-title {
            color: #123c78;
            font-weight: 700;
        }

        .stat-card {
            border: none;
            border-left: 5px solid #0d6efd;
            border-radius: 12px;
            box-shadow: 0 3px 12px rgba(0,0,0,.06);
        }

        .main-card {
            border: none;
            border-radius: 12px;
            box-shadow: 0 3px 12px rgba(0,0,0,.06);
        }

        .table th {
            background: #eaf2ff;
            white-space: nowrap;
        }

        .form-control, .form-select {
            padding: 10px;
        }

        footer {
            text-align: center;
            padding: 25px;
            color: #777;
        }
    </style>
</head>

<body>

<!-- NAVBAR -->
<nav class="navbar navbar-dark">
    <div class="container">
        <a class="navbar-brand fw-bold" href="index.html">
            DataTech
        </a>

        <div>
            <a href="dashboard.html"
               class="btn btn-light btn-sm me-2">
                Dashboard
            </a>

            <a href="employee-management.html"
               class="btn btn-outline-light btn-sm">
                Employees
            </a>
        </div>
    </div>
</nav>

<div class="container py-4">

    <!-- PAGE HEADING -->
    <div class="mb-4">
        <h2 class="page-title">Student Management</h2>
        <p class="text-secondary">
            Add, view, update and manage student records.
        </p>
    </div>

    <!-- ALERTS -->
    <?php if ($success === "added"): ?>
        <div class="alert alert-success">
            Student added successfully!
        </div>
    <?php elseif ($success === "updated"): ?>
        <div class="alert alert-success">
            Student updated successfully!
        </div>
    <?php elseif ($success === "deleted"): ?>
        <div class="alert alert-success">
            Student deleted successfully!
        </div>
    <?php endif; ?>

    <?php if ($error !== ""): ?>
        <div class="alert alert-danger">
            <?= e($error) ?>
        </div>
    <?php endif; ?>

    <!-- STATISTICS -->
    <div class="row g-3 mb-4">

        <div class="col-md-4">
            <div class="card stat-card p-3">
                <h6>Total Students</h6>
                <h2><?= e($totalStudents) ?></h2>
            </div>
        </div>

        <div class="col-md-4">
            <div class="card stat-card p-3">
                <h6>Active Students</h6>
                <h2 class="text-success">
                    <?= e($activeStudents) ?>
                </h2>
            </div>
        </div>

        <div class="col-md-4">
            <div class="card stat-card p-3">
                <h6>Pending Students</h6>
                <h2 class="text-warning">
                    <?= e($pendingStudents) ?>
                </h2>
            </div>
        </div>

    </div>

    <!-- ADD / EDIT FORM -->
    <div class="card main-card mb-4">
        <div class="card-body p-4">

            <h4 class="mb-3">
                <?= $editStudent ? "Edit Student" : "Add New Student" ?>
            </h4>

            <form method="POST" action="student-management.php">

                <input type="hidden" name="action"
                       value="<?= $editStudent ? "update" : "add" ?>">

                <?php if ($editStudent): ?>
                    <input type="hidden" name="id"
                           value="<?= e($editStudent["id"]) ?>">
                <?php endif; ?>

                <div class="row g-3">

                    <div class="col-md-6">
                        <label class="form-label">Student Name</label>
                        <input type="text"
                               name="student_name"
                               class="form-control"
                               placeholder="Enter student name"
                               value="<?= e($editStudent["student_name"] ?? "") ?>"
                               required>
                    </div>

                    <div class="col-md-6">
                        <label class="form-label">Email Address</label>
                        <input type="email"
                               name="email"
                               class="form-control"
                               placeholder="Enter email"
                               value="<?= e($editStudent["email"] ?? "") ?>"
                               required>
                    </div>

                    <div class="col-md-6">
                        <label class="form-label">Phone Number</label>
                        <input type="tel"
                               name="phone"
                               class="form-control"
                               placeholder="Enter phone number"
                               value="<?= e($editStudent["phone"] ?? "") ?>">
                    </div>

                    <div class="col-md-6">
                        <label class="form-label">Course</label>
                        <select name="course" class="form-select" required>
                            <option value="">Select Course</option>

                            <?php
                            $courses = ["B.Tech", "BCA", "MCA", "BBA", "MBA"];

                            foreach ($courses as $course):
                            ?>
                                <option value="<?= e($course) ?>"
                                    <?= (($editStudent["course"] ?? "") === $course)
                                        ? "selected" : "" ?>>
                                    <?= e($course) ?>
                                </option>
                            <?php endforeach; ?>

                        </select>
                    </div>

                    <div class="col-md-6">
                        <label class="form-label">Status</label>
                        <select name="status" class="form-select">

                            <option value="Active"
                                <?= (($editStudent["status"] ?? "Active") === "Active")
                                    ? "selected" : "" ?>>
                                Active
                            </option>

                            <option value="Pending"
                                <?= (($editStudent["status"] ?? "") === "Pending")
                                    ? "selected" : "" ?>>
                                Pending
                            </option>

                        </select>
                    </div>

                    <div class="col-12">

                        <button type="submit" class="btn btn-primary">
                            <?= $editStudent ? "Update Student" : "Add Student" ?>
                        </button>

                        <?php if ($editStudent): ?>
                            <a href="student-management.php"
                               class="btn btn-secondary">
                                Cancel
                            </a>
                        <?php endif; ?>

                    </div>

                </div>
            </form>

        </div>
    </div>

    <!-- STUDENT TABLE -->
    <div class="card main-card">
        <div class="card-body p-4">

            <h4 class="mb-3">All Student Records</h4>

            <!-- SEARCH -->
            <form method="GET" class="row g-2 mb-3">

                <div class="col-md-10">
                    <input type="search"
                           name="search"
                           class="form-control"
                           placeholder="Search name, email, phone or course..."
                           value="<?= e($search) ?>">
                </div>

                <div class="col-md-2">
                    <button class="btn btn-primary w-100">
                        Search
                    </button>
                </div>

            </form>

            <div class="table-responsive">

                <table class="table table-hover align-middle">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Student Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Course</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                    <?php if ($students && $students->num_rows > 0): ?>

                        <?php while ($student = $students->fetch_assoc()): ?>

                            <tr>
                                <td><?= e($student["id"]) ?></td>

                                <td><?= e($student["student_name"]) ?></td>

                                <td><?= e($student["email"]) ?></td>

                                <td><?= e($student["phone"]) ?></td>

                                <td><?= e($student["course"]) ?></td>

                                <td>
                                    <?php if ($student["status"] === "Active"): ?>
                                        <span class="badge bg-success">
                                            Active
                                        </span>
                                    <?php else: ?>
                                        <span class="badge bg-warning text-dark">
                                            Pending
                                        </span>
                                    <?php endif; ?>
                                </td>

                                <td class="text-nowrap">

                                    <a href="student-management.php?edit=<?= e($student["id"]) ?>"
                                       class="btn btn-sm btn-outline-primary">
                                        Edit
                                    </a>

                                    <form method="POST"
                                          action="student-management.php"
                                          class="d-inline"
                                          onsubmit="return confirm('Delete this student?');">

                                        <input type="hidden"
                                               name="action"
                                               value="delete">

                                        <input type="hidden"
                                               name="id"
                                               value="<?= e($student["id"]) ?>">

                                        <button type="submit"
                                                class="btn btn-sm btn-outline-danger">
                                            Delete
                                        </button>

                                    </form>

                                </td>
                            </tr>

                        <?php endwhile; ?>

                    <?php else: ?>

                        <tr>
                            <td colspan="7"
                                class="text-center text-secondary py-4">
                                No student records found.
                            </td>
                        </tr>

                    <?php endif; ?>

                    </tbody>

                </table>

            </div>

        </div>
    </div>

</div>

<footer>
    Copyright © <?= date("Y") ?> DataTech Management System.
</footer>

</body>
</html>

<?php
if (isset($stmt) && $stmt instanceof mysqli_stmt) {
    $stmt->close();
}

$conn->close();
?>