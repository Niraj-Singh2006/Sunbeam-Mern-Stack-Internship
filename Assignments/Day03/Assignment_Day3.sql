-- ASSIGNMENT DAY 3 --

-- Q1. Create a database named mern_web_db and select it for further operation
create database mern_web_db;
use mern_web_db;
create table departments(
department_id int primary key auto_increment,
department_name varchar(50) unique not null,
location varchar(50) not null
);

create table users(
id int primary key auto_increment,
first_name varchar(50) not null,
last_name varchar(50) not null,
email VARCHAR(100) UNIQUE NOT NULL,
phone VARCHAR(15) UNIQUE,
city VARCHAR(50) NOT NULL,
role ENUM('ADMIN', 'STAFF') DEFAULT 'STAFF',
is_active BOOLEAN DEFAULT TRUE,
department_id INT ,
FOREIGN KEY(department_id) REFERENCES departments(department_id),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

insert into departments(department_id,department_name,location) values
(1 ,"IT", "Pune"),
(2 ,"HR" ,"Mumbai"),
(3 ,"Finance" ,"Nashik"),
(4 ,"Marketing" ,"Nagpur"),
(5 ,"Sales" ,"Kolhapur");

-- Q2. Insert the following records into both tables using multiple-row INSERT statements.
insert into users(first_name,last_name,email,phone,city,role,department_id) values
("Rahul","Patil","rahul@example.com",9000000001,"Pune" ,"ADMIN ",1),
("Priya","Sharma","priya@example.com", 9000000002,"Mumbai", "STAFF",2),
("Amit","Deshmukh","amit@example.com" ,9000000003,"Pune" ,"STAFF" ,1),
("Sneha" ,"Joshi" ,"sneha@example.com", 9000000004, "Nashik", "STAFF",3),
("Rohan" ,"Shinde", "rohan@example.com ",9000000005 ,"Mumbai","ADMIN",2),
("Neha" ,"Pawar", "neha@example.com", 9000000006,"Pune","STAFF",1),
("Akash" ,"Kadam", "akash@example.com", 9000000007, "Nagpur", "STAFF",4),
("Pooja" ,"Jadhav", "pooja@example.com", 9000000008, "Kolhapur","STAFF", 5),
("Aditya", "More", "aditya@example.com", 9000000009 ,"Pune","STAFF",1),
("Sakshi", "Kulkarni","sakshi@example.com", 9000000010,"Mumbai","ADMIN",2);


-- Q3. Display all records from both the users and departments tables.
select * from users join departments on users.department_id= departments.department_id;

-- Q4. Display only the first name, last name, email and phone number of all users. 
select first_name , last_name ,email,phone from users;

-- Q5. Display all users belonging to Pune.
select * from users where city="Pune";

-- Q6. Display all active STAFF members belonging to Pune.
select * from users where is_active = 1 and role = "STAFF" and city="Pune";

-- Q7. Display all users belonging to either Mumbai or Nashik.
select * from users where city="Mumbai" or city="Nashik";

-- Q8. Display all users in ascending order of their first name.
select * from users order by first_name;

-- Q9. Display the five most recently added users based on their ID.
select * from users 
order by department_id DESC LIMIT 5;

-- Q10. Display the first name, last name and department name of all users along with their respective
-- departments.
select u.first_name,u.last_name,d.department_name from Departments d join users u on u.department_id = d.department_id;
 
-- Q11. Display the first name, last name and email of all users working in the IT department.
select u.first_name,u.last_name,email from users u join departments d on u.department_id = d.department_id where d.department_name ="IT";

-- Q12. Display the first name, last name and department location of all users working in departments located in
-- Mumbai.
select u.first_name,u.last_name,d.location from users u join departments d on u.department_id = d.department_id where d.location ="Mumbai";

--  Q13. Display the first name, last name and department name of all users having the ADMIN role along with
-- their respective departments
select u.first_name,u.last_name,d.department_name from users u join departments d on u.department_id = d.department_id where u.role ="ADMIN";

-- Q14 Display the first name, last name, user city and department name of all users belonging to Pune.
select u.first_name,u.last_name,u.city,d.department_name from users u join departments d on u.department_id = d.department_id where d.location ="Pune";

-- Q15 Display all users along with their department names, sorted alphabetically by department name.
select u.first_name,u.last_name,d.department_name from Departments d join users u on u.department_id = d.department_id order by d.department_name;


