Act as a Senior Full Stack Software Engineer.

Build a modern, production-quality Expense Splitter web application similar to Splitwise using Next.js (Frontend) and NestJS (Backend).

IMPORTANT REQUIREMENTS

• Do NOT use any database.
• Do NOT use MySQL, PostgreSQL, MongoDB, Firebase, Supabase, Prisma, SQLite, or any ORM.
• Store all application data inside Browser Local Storage.
• Backend should only provide business logic APIs.
• The frontend should save, update, delete, and retrieve all data using Local Storage.
• All data is temporary and persists only until browser storage is cleared.
• Write clean, modular, scalable, reusable TypeScript code.
• Follow SOLID principles and modern architecture.

------------------------------------------------
TECH STACK
------------------------------------------------

Frontend
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Shadcn UI
- Framer Motion
- React Hook Form
- Zod
- Lucide Icons
- Recharts

Backend
- NestJS
- REST API
- DTO Validation
- Class Validator
- Swagger Documentation

State Management
- Context API
or
- Zustand

Storage
- Browser Local Storage

------------------------------------------------
APPLICATION NAME
------------------------------------------------

SplitSmart

------------------------------------------------
HOME PAGE
------------------------------------------------

Modern landing page with:

• Hero Section
• Features
• Expense Statistics
• Dashboard Preview
• Testimonials
• CTA
• Footer

------------------------------------------------
DASHBOARD
------------------------------------------------

Dashboard should display:

Total Groups

Total Expenses

Total Members

You Owe

You Are Owed

Total Balance

Recent Expenses

Expense Chart

Monthly Spending Chart

Quick Actions

------------------------------------------------
GROUP MANAGEMENT
------------------------------------------------

User can

Create Group

Edit Group

Delete Group

Search Groups

Group contains

Group Name

Description

Group Icon

Created Date

Members

------------------------------------------------
MEMBER MANAGEMENT
------------------------------------------------

Each group can have unlimited members.

Each member contains

ID

Name

Email

Phone (Optional)

Avatar

Color

Current Balance

------------------------------------------------
EXPENSE MANAGEMENT
------------------------------------------------

User can

Add Expense

Edit Expense

Delete Expense

Duplicate Expense

Expense contains

Title

Description

Amount

Currency

Category

Date

Paid By

Split Between

Receipt Image (Base64)

Notes

------------------------------------------------
EXPENSE CATEGORIES
------------------------------------------------

Food

Travel

Fuel

Hotel

Shopping

Medical

Rent

Utilities

Entertainment

Education

Other

------------------------------------------------
SPLIT METHODS
------------------------------------------------

Support multiple split types.

1 Equal Split

Example

₹1200

4 Members

Each Pays

₹300

-------------------------------------

2 Exact Amount

Rahul ₹500

Amit ₹400

Rohit ₹300

-------------------------------------

3 Percentage Split

Rahul 50%

Amit 30%

Rohit 20%

-------------------------------------

4 Shares

Rahul 3 Shares

Amit 2 Shares

Rohit 1 Share

Automatically calculate amount.

------------------------------------------------
BALANCE CALCULATION
------------------------------------------------

Automatically calculate

Who Owes Whom

Example

Rahul paid ₹1200

Members

Rahul

Amit

Rohit

Each owes ₹400

Result

Rahul gets ₹800

Amit owes ₹400

Rohit owes ₹400

------------------------------------------------
SETTLE UP
------------------------------------------------

User can

Settle Expense

Mark Paid

Record Cash Payment

Record UPI Payment

Record Bank Transfer

Settlement History

------------------------------------------------
ANALYTICS
------------------------------------------------

Dashboard charts

Monthly Expenses

Category-wise Expenses

Top Spending Member

Group Spending

Average Expense

Pie Chart

Bar Chart

Line Chart

------------------------------------------------
SEARCH & FILTER
------------------------------------------------

Search by

Member

Category

Amount

Date

Group

Paid By

------------------------------------------------
EXPORT
------------------------------------------------

Export Expenses

CSV

JSON

Print Summary

------------------------------------------------
IMPORT
------------------------------------------------

Import Expenses

JSON

CSV

------------------------------------------------
SETTINGS
------------------------------------------------

Theme

Dark Mode

Light Mode

Currency

Language

Clear Local Storage

Backup Data

Restore Data

------------------------------------------------
LOCAL STORAGE
------------------------------------------------

Create a reusable Local Storage Service.

Store

groups

members

expenses

settlements

settings

Use JSON format.

Example

localStorage

splitsmart_groups

splitsmart_members

splitsmart_expenses

splitsmart_settings

------------------------------------------------
CUSTOM HOOKS
------------------------------------------------

Create reusable hooks

useLocalStorage

useExpenses

useGroups

useMembers

useBalance

useAnalytics

------------------------------------------------
REUSABLE COMPONENTS
------------------------------------------------

Navbar

Sidebar

Dashboard Card

Expense Card

Expense Table

Member Card

Group Card

Balance Card

Statistics Card

Pie Chart

Bar Chart

Confirmation Dialog

Empty State

Search Box

Filter Panel

Loading Skeleton

Toast Notification

------------------------------------------------
FOLDER STRUCTURE
------------------------------------------------

Frontend

app/

components/

hooks/

lib/

services/

types/

utils/

context/

store/

styles/

Backend

src/

modules/

controllers/

services/

dto/

common/

utils/

------------------------------------------------
DESIGN
------------------------------------------------

Modern Fintech UI

Rounded Corners

Glassmorphism

Smooth Animations

Gradient Cards

Dark Mode

Light Mode

Responsive

Professional Dashboard

Minimal Design

Excellent UX

------------------------------------------------
BONUS FEATURES
------------------------------------------------

Recurring Expenses

Expense Reminders

Offline Support

PWA Ready

Keyboard Shortcuts

Undo Delete

Bulk Delete

Drag & Drop Expense Categories

Expense Timeline

Activity Log

Favourite Groups

Pinned Expenses

Receipt Preview

Emoji Support
------------------------------------------------
BRANDING
------------------------------------------------

Application Name:
SplitSmart

Use the following logo as the official application logo throughout the application:

https://imgs.search.brave.com/EMLL_eflGcCOP0QeYuokkXIB8H3dslMMQKnuiR8inSE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBnLzE5LzcxLzc5LzIzLzM2MF9GXzE5NzE3OTIzODhfVkVWTGtTNkNJN3hFeEViM3QxeVBxTjRMMUk4NkdGMFIuanBn

Requirements:
• Download the image automatically.
• Store it inside the Next.js project under:
  /public/logo.png
• Use this logo in:
  - Navbar
  - Login page
  - Dashboard sidebar
  - Browser favicon (if possible)
  - Footer
  - Loading screen
• Clicking the logo should always redirect to the Dashboard/Home page.
• The logo should be responsive and maintain its aspect ratio.
• Use Next.js Image component for optimization.
------------------------------------------------
OUTPUT
------------------------------------------------

Generate

1 Complete folder structure

2 Next.js frontend

3 NestJS backend

4 API endpoints

5 Local Storage service

6 Context API / Zustand store

7 Reusable components

8 Custom hooks

9 DTOs

10 Utility functions

11 Expense calculation algorithms

12 Split algorithms

13 Charts

14 Responsive UI

15 Dark Mode

16 README

17 Setup Guide

18 Fully commented TypeScript code

The application should look and feel like Splitwise, with a clean, modern fintech dashboard. All CRUD operations should work using Browser Local Storage without any database. The code should be modular, maintainable, scalable, and follow industry best practices.