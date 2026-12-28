
use course_management;
create table courses(
course_id int auto_increment primary key,
course_name varchar(150) NOT NULL,
description text,
start_date DATE,
end_date DATE,
total_planned_hours decimal(8,2),
status ENUM('ACTIVE','COMPLETED','INACTIVE')
);

create table modules(
module_id int primary key,
course_id int not null,
module_name varchar(150),
description text,
planned_hours decimal(8,2),
status ENUM('ACTIVE','COMPLETED','INACTIVE'),
foreign key (course_id) references courses(course_id)
);

create table schedules(
shcedule_id int primary key,
course_id int,
module_id int,
staff_id int,
schedule_date DATE,
start_time TIME,
end_time TIME,
session_type ENUM(''),
topic varchar(255),
status ENUM(''),
created_by int ,
created_at timestamp
);

create table users(
user_id int primary key,
name varchar(100) not null,
email varchar(100) unique not null,
password varchar(255) not null,
phone varchar(15),
designation varchar(100),
role ENUM('ADMIN','TRAINER','STUDENT'),
status ENUM('ACTIVE','COMPLETED','INACTIVE')
);

CREATE TABLE teaching_logs (
    schedule_id int auto_increment primary key,
    course_id int not null,
    module_id int not null,
    staff_id int not null,
    schedule_date time not null,
    start_time time not null,
    end_time time not null,
    session_type ENUM('Online', 'Offline'),
    topic varchar(255),
    status ENUM('Scheduled', 'Completed', 'Cancelled'),
    created_by int not null,
    created_at timestamp default current_timestamp,

    foreign key(course_id)
    references courses(course_id),

	foreign key(module_id)
    references modules(module_id),

    foreign key (staff_id)
    references users(user_id),

    foreign key(created_by)
	references users(user_id)
);

show tables;
desc courses;
desc modules;
desc schedules;
desc users;
desc teaching_logs;

USE course_management;

INSERT INTO users
(user_id, name, email, password, phone, designation, role, status)
VALUES
(1, 'Niraj', 'niraj@gmail.com', 'demo_hash_001', '9876543210', 'Administrator', 'ADMIN', 'ACTIVE'),
(2, 'Rahul Sharma', 'rahul@gmail.com', 'demo_hash_002', '9876543211', 'Java Trainer', 'TRAINER', 'ACTIVE'),
(3, 'Priya Patil', 'priya@gmail.com', 'demo_hash_003', '9876543212', 'Python Trainer', 'TRAINER', 'ACTIVE'),
(4, 'Amit Deshmukh', 'amit@gmail.com', 'demo_hash_004', '9876543213', 'Web Trainer', 'TRAINER', 'ACTIVE'),
(5, 'Sneha Kulkarni', 'sneha@gmail.com', 'demo_hash_005', '9876543214', 'Database Trainer', 'TRAINER', 'ACTIVE'),
(6, 'Rohan Jadhav', 'rohan@gmail.com', 'demo_hash_006', '9876543215', 'Student', 'STUDENT', 'ACTIVE'),
(7, 'Pooja More', 'pooja@gmail.com', 'demo_hash_007', '9876543216', 'Student', 'STUDENT', 'ACTIVE'),
(8, 'Karan Shah', 'karan@gmail.com', 'demo_hash_008', '9876543217', 'Student', 'STUDENT', 'ACTIVE'),
(9, 'Anjali Joshi', 'anjali@gmail.com', 'demo_hash_009', '9876543218', 'Student', 'STUDENT', 'ACTIVE'),
(10, 'Vivek Pawar', 'vivek@gmail.com', 'demo_hash_010', '9876543219', 'Student', 'STUDENT', 'INACTIVE');


INSERT INTO courses
(course_id, course_name, description, start_date, end_date, total_planned_hours, status)
VALUES
(1, 'Java Programming', 'Core Java and OOP concepts', '2026-01-01', '2026-03-31', 120.00, 'ACTIVE'),
(2, 'Python Programming', 'Python fundamentals and advanced concepts', '2026-01-05', '2026-04-05', 100.00, 'ACTIVE'),
(3, 'Web Development', 'HTML CSS and JavaScript', '2026-02-01', '2026-05-01', 150.00, 'ACTIVE'),
(4, 'Database Management', 'SQL and database design', '2026-01-10', '2026-03-10', 80.00, 'ACTIVE'),
(5, 'MERN Stack', 'MongoDB Express React Node', '2026-02-10', '2026-06-10', 180.00, 'ACTIVE'),
(6, 'Data Structures', 'DSA using Java', '2026-03-01', '2026-05-30', 100.00, 'ACTIVE'),
(7, 'Cloud Computing', 'Cloud fundamentals', '2026-03-05', '2026-06-05', 90.00, 'ACTIVE'),
(8, 'Machine Learning', 'Introduction to ML', '2026-04-01', '2026-07-01', 120.00, 'ACTIVE'),
(9, 'Cyber Security', 'Security fundamentals', '2026-04-10', '2026-07-10', 100.00, 'ACTIVE'),
(10, 'DevOps', 'CI CD and Docker', '2026-05-01', '2026-08-01', 110.00, 'ACTIVE');


ALTER TABLE schedules
MODIFY session_type ENUM('ONLINE', 'OFFLINE'),
MODIFY status ENUM('SCHEDULED', 'COMPLETED', 'CANCELLED');


INSERT INTO schedules
(shcedule_id, course_id, module_id, staff_id, schedule_date,
 start_time, end_time, session_type, topic, status, created_by, created_at)
VALUES
(1, 1, 1, 2, '2026-01-10', '09:00:00', '11:00:00', 'OFFLINE', 'Java Introduction', 'COMPLETED', 1, '2026-01-01 10:00:00'),
(2, 2, 2, 3, '2026-01-12', '11:00:00', '13:00:00', 'ONLINE', 'Python Introduction', 'COMPLETED', 1, '2026-01-02 10:00:00'),
(3, 3, 3, 4, '2026-02-10', '09:00:00', '11:00:00', 'OFFLINE', 'HTML Basics', 'COMPLETED', 1, '2026-02-01 10:00:00'),
(4, 4, 4, 5, '2026-02-12', '11:00:00', '13:00:00', 'ONLINE', 'SQL Queries', 'COMPLETED', 1, '2026-02-02 10:00:00'),
(5, 5, 5, 4, '2026-03-10', '09:00:00', '11:00:00', 'OFFLINE', 'React Components', 'COMPLETED', 1, '2026-03-01 10:00:00'),
(6, 6, 6, 2, '2026-03-12', '11:00:00', '13:00:00', 'ONLINE', 'Arrays', 'COMPLETED', 1, '2026-03-02 10:00:00'),
(7, 7, 7, 3, '2026-04-10', '09:00:00', '11:00:00', 'OFFLINE', 'Cloud Introduction', 'COMPLETED', 1, '2026-04-01 10:00:00'),
(8, 8, 8, 3, '2026-04-12', '11:00:00', '13:00:00', 'ONLINE', 'ML Basics', 'COMPLETED', 1, '2026-04-02 10:00:00'),
(9, 9, 9, 5, '2026-05-10', '09:00:00', '11:00:00', 'OFFLINE', 'Network Security', 'COMPLETED', 1, '2026-05-01 10:00:00'),
(10, 10, 10, 4, '2026-05-12', '11:00:00', '13:00:00', 'ONLINE', 'Docker Introduction', 'COMPLETED', 1, '2026-05-02 10:00:00');


INSERT INTO modules
(module_id, course_id, module_name, description, planned_hours, status)
VALUES
(1, 1, 'Java Basics', 'Variables and operators', 20.00, 'ACTIVE'),
(2, 2, 'Python Basics', 'Python fundamentals', 20.00, 'ACTIVE'),
(3, 3, 'HTML CSS', 'Frontend fundamentals', 25.00, 'ACTIVE'),
(4, 4, 'SQL Basics', 'Database queries', 20.00, 'ACTIVE'),
(5, 5, 'React Basics', 'React components', 30.00, 'ACTIVE'),
(6, 6, 'Arrays and Strings', 'DSA fundamentals', 25.00, 'ACTIVE'),
(7, 7, 'Cloud Basics', 'Cloud fundamentals', 20.00, 'ACTIVE'),
(8, 8, 'ML Fundamentals', 'Machine learning basics', 30.00, 'ACTIVE'),
(9, 9, 'Network Security', 'Cybersecurity basics', 25.00, 'ACTIVE'),
(10, 10, 'Docker Basics', 'Containers and images', 25.00, 'ACTIVE');

INSERT INTO teaching_logs
(course_id, module_id, staff_id, schedule_date,
 start_time, end_time, session_type, topic, status, created_by)
VALUES
(1, 1, 2, '09:00:00', '09:00:00', '11:00:00', 'Offline', 'Java Introduction', 'Completed', 1),
(2, 2, 3, '11:00:00', '11:00:00', '13:00:00', 'Online', 'Python Introduction', 'Completed', 1),
(3, 3, 4, '09:00:00', '09:00:00', '11:00:00', 'Offline', 'HTML Basics', 'Completed', 1),
(4, 4, 5, '11:00:00', '11:00:00', '13:00:00', 'Online', 'SQL Queries', 'Completed', 1),
(5, 5, 4, '09:00:00', '09:00:00', '11:00:00', 'Offline', 'React Components', 'Completed', 1),
(6, 6, 2, '11:00:00', '11:00:00', '13:00:00', 'Online', 'Arrays', 'Completed', 1),
(7, 7, 3, '09:00:00', '09:00:00', '11:00:00', 'Offline', 'Cloud Introduction', 'Completed', 1),
(8, 8, 3, '11:00:00', '11:00:00', '13:00:00', 'Online', 'ML Basics', 'Completed', 1),
(9, 9, 5, '09:00:00', '09:00:00', '11:00:00', 'Offline', 'Network Security', 'Completed', 1),
(10, 10, 4, '11:00:00', '11:00:00', '13:00:00', 'Online', 'Docker Introduction', 'Completed', 1);
