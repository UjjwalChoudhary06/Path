import { useState, useEffect } from 'react';

// ─── FULL CURRICULUM ───────────────────────────────────────────────────────────
// Each day has: topic, what to do, resource, target (measurable)
const CURRICULUM = [
  // ── WEEK 1-2: Java Absolute Basics ──
  {
    day: 1,
    phase: 'Java Basics',
    week: 1,
    topic: 'Setup + Hello World',
    todo: 'Install JDK, install VS Code + Java extension, write your first Hello World program, run it successfully.',
    resource: 'MOOC.fi Part 1 → Chapter 1',
    target: "Program prints 'Hello World' in your terminal",
  },
  {
    day: 2,
    phase: 'Java Basics',
    week: 1,
    topic: 'Variables & Data Types',
    todo: 'Learn int, double, String, boolean. Declare 5 variables of each type. Print them all.',
    resource: 'MOOC.fi Part 1 → Chapter 2',
    target:
      'Write a program that stores your name, age, and GPA and prints them',
  },
  {
    day: 3,
    phase: 'Java Basics',
    week: 1,
    topic: 'Reading User Input',
    todo: 'Learn Scanner class. Write a program that asks your name and greets you.',
    resource: 'MOOC.fi Part 1 → Chapter 2',
    target: 'Program reads input and responds with it',
  },
  {
    day: 4,
    phase: 'Java Basics',
    week: 1,
    topic: 'If / Else Conditions',
    todo: 'Learn if, else if, else. Write a program that checks if a number is positive, negative, or zero.',
    resource: 'MOOC.fi Part 1 → Chapter 3',
    target: '3 programs using conditions',
  },
  {
    day: 5,
    phase: 'Java Basics',
    week: 1,
    topic: 'While Loops',
    todo: 'Learn while loops. Write a program that prints numbers 1 to 10, then counts down from 10.',
    resource: 'MOOC.fi Part 1 → Chapter 3',
    target: '2 working loop programs',
  },
  {
    day: 6,
    phase: 'Java Basics',
    week: 1,
    topic: 'For Loops',
    todo: 'Learn for loops. Print multiplication table of 5. Sum numbers 1–100.',
    resource: 'MOOC.fi Part 1 → Chapter 4',
    target: 'Print a multiplication table using for loop',
  },
  {
    day: 7,
    phase: 'Java Basics',
    week: 1,
    topic: 'Practice Day',
    todo: 'Review days 1–6. Re-do any exercise you found hard. Write a program that prints all even numbers from 1 to 50.',
    resource: 'MOOC.fi exercises',
    target: 'All 6 MOOC.fi exercises from this week submitted',
  },

  {
    day: 8,
    phase: 'Java Basics',
    week: 2,
    topic: 'Methods / Functions',
    todo: 'Learn how to write methods. Write a method that adds two numbers and returns the result.',
    resource: 'MOOC.fi Part 1 → Chapter 5',
    target: 'Write 3 methods: add, multiply, isEven',
  },
  {
    day: 9,
    phase: 'Java Basics',
    week: 2,
    topic: 'Arrays',
    todo: 'Learn arrays. Store 5 numbers in an array, find the largest one.',
    resource: 'MOOC.fi Part 1 → Chapter 6',
    target: 'Program that finds max and min of an array',
  },
  {
    day: 10,
    phase: 'Java Basics',
    week: 2,
    topic: 'Strings',
    todo: 'Learn String methods: length(), charAt(), substring(), contains(), toUpperCase(). Practice all of them.',
    resource: 'MOOC.fi Part 1 → Chapter 6',
    target: 'Reverse a string, count vowels in a string',
  },
  {
    day: 11,
    phase: 'Java Basics',
    week: 2,
    topic: 'ArrayList',
    todo: 'Learn ArrayList. Add 5 names, remove one, print all remaining.',
    resource: 'MOOC.fi Part 1 → Chapter 7',
    target: 'Program that stores and prints a shopping list',
  },
  {
    day: 12,
    phase: 'Java Basics',
    week: 2,
    topic: 'HashMap',
    todo: 'Learn HashMap. Store 3 students and their grades. Look up a grade by name.',
    resource: 'MOOC.fi Part 1 → Chapter 8',
    target: 'Student grade lookup program using HashMap',
  },
  {
    day: 13,
    phase: 'Java Basics',
    week: 2,
    topic: 'Practice + Mini Project',
    todo: 'Build a simple calculator: ask user for two numbers and an operation (+,-,*,/), return the result.',
    resource: 'Your own code',
    target: 'Working calculator program',
  },
  {
    day: 14,
    phase: 'Java Basics',
    week: 2,
    topic: 'Week 2 Review',
    todo: 'Go through everything from week 2 again. Fix any broken programs. Complete remaining MOOC.fi exercises.',
    resource: 'MOOC.fi exercises',
    target: 'All week 2 exercises done',
  },

  // ── WEEK 3-4: OOP ──
  {
    day: 15,
    phase: 'OOP',
    week: 3,
    topic: 'Classes & Objects',
    todo: 'Learn what a class is. Create a Car class with brand and speed. Create 2 car objects.',
    resource: 'MOOC.fi Part 2 → Chapter 1',
    target: 'Car class with constructor, fields, print method',
  },
  {
    day: 16,
    phase: 'OOP',
    week: 3,
    topic: 'Constructors & Methods',
    todo: 'Add a constructor to your class. Add methods like accelerate() and brake(). Call them on your objects.',
    resource: 'MOOC.fi Part 2 → Chapter 1',
    target: 'Class with constructor + 2 methods',
  },
  {
    day: 17,
    phase: 'OOP',
    week: 3,
    topic: 'Getters & Setters',
    todo: 'Make fields private. Write getters and setters. Understand why we do this (encapsulation).',
    resource: 'MOOC.fi Part 2 → Chapter 2',
    target: 'Fully encapsulated class',
  },
  {
    day: 18,
    phase: 'OOP',
    week: 3,
    topic: 'Inheritance',
    todo: 'Create an Animal class. Make Dog and Cat extend it. Override the sound() method.',
    resource: 'MOOC.fi Part 2 → Chapter 3',
    target: 'Animal → Dog, Cat with overridden methods',
  },
  {
    day: 19,
    phase: 'OOP',
    week: 3,
    topic: 'Polymorphism',
    todo: 'Create an array of Animals, put Dogs and Cats in it, call sound() on each. See how Java picks the right method.',
    resource: 'MOOC.fi Part 2 → Chapter 3',
    target: 'Polymorphism demo with animals array',
  },
  {
    day: 20,
    phase: 'OOP',
    week: 3,
    topic: 'Abstract Classes & Interfaces',
    todo: 'Create a Shape interface with area() method. Implement it in Circle and Rectangle classes.',
    resource: 'MOOC.fi Part 2 → Chapter 4',
    target: 'Shape interface with 2 implementations',
  },
  {
    day: 21,
    phase: 'OOP',
    week: 3,
    topic: 'OOP Practice',
    todo: "Build a small Bank Account system: BankAccount class with deposit(), withdraw(), getBalance(). Don't allow negative balance.",
    resource: 'Your own code',
    target: 'Working BankAccount class with validation',
  },

  {
    day: 22,
    phase: 'OOP',
    week: 4,
    topic: 'Exception Handling',
    todo: 'Learn try-catch-finally. Handle a case where user enters text instead of a number.',
    resource: 'MOOC.fi Part 2 → Chapter 5',
    target: 'Program that handles bad input gracefully',
  },
  {
    day: 23,
    phase: 'OOP',
    week: 4,
    topic: 'Custom Exceptions',
    todo: 'Create your own InsufficientFundsException. Throw it in your BankAccount when balance goes negative.',
    resource: 'MOOC.fi Part 2 → Chapter 5',
    target: 'Custom exception in BankAccount class',
  },
  {
    day: 24,
    phase: 'OOP',
    week: 4,
    topic: 'File I/O Basics',
    todo: 'Write a program that writes 5 lines to a file, then reads them back and prints them.',
    resource: 'MOOC.fi Part 2 → Chapter 6',
    target: 'Read and write a text file',
  },
  {
    day: 25,
    phase: 'OOP',
    week: 4,
    topic: 'Java Collections Deep Dive',
    todo: 'Practice LinkedList, Stack, Queue from java.util. Understand when to use each.',
    resource: 'MOOC.fi Part 2 → Chapter 7',
    target: 'Demo program using 3 different collection types',
  },
  {
    day: 26,
    phase: 'OOP',
    week: 4,
    topic: 'Generics Basics',
    todo: 'Understand what <T> means. Write a simple generic Box<T> class that stores any type.',
    resource: 'MOOC.fi Part 2 → Chapter 8',
    target: 'Generic class that works with String and Integer',
  },
  {
    day: 27,
    phase: 'OOP',
    week: 4,
    topic: 'OOP Mini Project',
    todo: 'Build a Student Management System: add students, remove, list all, search by name. Use ArrayList of Student objects.',
    resource: 'Your own code',
    target: 'Working student management program in terminal',
  },
  {
    day: 28,
    phase: 'OOP',
    week: 4,
    topic: 'OOP Review & MOOC.fi Finish',
    todo: 'Complete all remaining MOOC.fi exercises. Review your weakest topics. You now know Java.',
    resource: 'MOOC.fi exercises',
    target: 'MOOC.fi Part 1 and Part 2 fully completed',
  },

  // ── WEEK 5-6: DSA Foundations ──
  {
    day: 29,
    phase: 'DSA',
    week: 5,
    topic: 'Big O Notation',
    todo: 'Learn O(1), O(n), O(n²), O(log n). Analyze the time complexity of your BankAccount and Student Manager code.',
    resource: "YouTube: 'Big O Notation in 10 minutes'",
    target: 'Tell the complexity of 5 code snippets correctly',
  },
  {
    day: 30,
    phase: 'DSA',
    week: 5,
    topic: 'Arrays — Two Sum',
    todo: 'Solve LeetCode #1 Two Sum. Understand brute force O(n²) first, then HashMap solution O(n).',
    resource: 'LeetCode #1',
    target: 'Two Sum solved and both solutions understood',
  },
  {
    day: 31,
    phase: 'DSA',
    week: 5,
    topic: 'Arrays — Best Time to Buy Stock',
    todo: 'Solve LeetCode #121. Track minimum price as you go. O(n) solution.',
    resource: 'LeetCode #121',
    target: 'Solved without looking at hints',
  },
  {
    day: 32,
    phase: 'DSA',
    week: 5,
    topic: 'Arrays — Contains Duplicate',
    todo: 'Solve LeetCode #217. Use a HashSet. Understand why this is O(n).',
    resource: 'LeetCode #217',
    target: 'Solved using HashSet approach',
  },
  {
    day: 33,
    phase: 'DSA',
    week: 5,
    topic: 'Arrays — Maximum Subarray',
    todo: "Solve LeetCode #53. Learn Kadane's Algorithm. Very important pattern.",
    resource: 'LeetCode #53 + Striver sheet',
    target: "Kadane's algorithm understood and coded",
  },
  {
    day: 34,
    phase: 'DSA',
    week: 5,
    topic: 'Strings — Valid Anagram + Reverse',
    todo: 'Solve LeetCode #242 Valid Anagram and #344 Reverse String.',
    resource: 'LeetCode #242, #344',
    target: 'Both solved',
  },
  {
    day: 35,
    phase: 'DSA',
    week: 5,
    topic: 'DSA Review Day',
    todo: "Re-solve this week's problems without looking. If you get stuck, review only the topic, not the solution.",
    resource: 'LeetCode history',
    target: 'All 5 problems solved again from memory',
  },

  {
    day: 36,
    phase: 'DSA',
    week: 6,
    topic: 'Two Pointers — Valid Palindrome',
    todo: 'Learn two pointer technique. Solve LeetCode #125 Valid Palindrome.',
    resource: 'LeetCode #125',
    target: 'Two pointer approach understood',
  },
  {
    day: 37,
    phase: 'DSA',
    week: 6,
    topic: 'Two Pointers — 3Sum',
    todo: 'Solve LeetCode #15. Sort first, then use two pointers. Medium difficulty — take your time.',
    resource: 'LeetCode #15',
    target: 'At least understand the approach even if not solved',
  },
  {
    day: 38,
    phase: 'DSA',
    week: 6,
    topic: 'Sliding Window — Max Subarray of Size K',
    todo: 'Learn sliding window technique. Solve LeetCode #643.',
    resource: 'LeetCode #643',
    target: 'Sliding window pattern understood',
  },
  {
    day: 39,
    phase: 'DSA',
    week: 6,
    topic: 'Binary Search',
    todo: 'Learn binary search. Solve LeetCode #704 Binary Search and #35 Search Insert Position.',
    resource: 'LeetCode #704, #35',
    target: 'Both solved with O(log n) solution',
  },
  {
    day: 40,
    phase: 'DSA',
    week: 6,
    topic: 'Hashing — Group Anagrams',
    todo: 'Solve LeetCode #49 Group Anagrams. Use sorted string as HashMap key.',
    resource: 'LeetCode #49',
    target: 'Solved using HashMap',
  },
  {
    day: 41,
    phase: 'DSA',
    week: 6,
    topic: 'Sorting — Merge Intervals',
    todo: 'Solve LeetCode #56. Sort by start time, then merge. Important interview pattern.',
    resource: 'LeetCode #56',
    target: 'Solved — this pattern appears a lot',
  },
  {
    day: 42,
    phase: 'DSA',
    week: 6,
    topic: 'Revision + Striver Sheet Check',
    todo: "Open Striver's A2Z sheet. Check off every topic you've covered. Identify gaps.",
    resource: 'takeuforward.org Striver Sheet',
    target: 'Sheet reviewed, gaps identified',
  },

  // ── WEEK 7-8: Linked Lists + Stacks + Recursion ──
  {
    day: 43,
    phase: 'DSA',
    week: 7,
    topic: 'Linked List — Basics',
    todo: 'Understand what a linked list is and build one from scratch in Java with Node class. Add, print, delete.',
    resource: 'Striver sheet → Linked List section',
    target: 'LinkedList class built from scratch',
  },
  {
    day: 44,
    phase: 'DSA',
    week: 7,
    topic: 'Linked List — Reverse',
    todo: 'Solve LeetCode #206 Reverse Linked List. Iterative approach first, then recursive.',
    resource: 'LeetCode #206',
    target: 'Both approaches coded',
  },
  {
    day: 45,
    phase: 'DSA',
    week: 7,
    topic: 'Linked List — Middle + Cycle',
    todo: "Solve LeetCode #876 Middle of Linked List and #141 Linked List Cycle (Floyd's algo).",
    resource: 'LeetCode #876, #141',
    target: 'Both solved',
  },
  {
    day: 46,
    phase: 'DSA',
    week: 7,
    topic: 'Stacks — Valid Parentheses',
    todo: 'Solve LeetCode #20 Valid Parentheses. Use a Stack. Classic interview question.',
    resource: 'LeetCode #20',
    target: 'Solved using Stack',
  },
  {
    day: 47,
    phase: 'DSA',
    week: 7,
    topic: 'Stacks — Min Stack',
    todo: 'Solve LeetCode #155 Min Stack. Think about how to track minimum efficiently.',
    resource: 'LeetCode #155',
    target: 'Solved',
  },
  {
    day: 48,
    phase: 'DSA',
    week: 7,
    topic: 'Queues',
    todo: 'Implement a Queue using two Stacks. Solve LeetCode #232.',
    resource: 'LeetCode #232',
    target: 'Queue from Stacks working',
  },
  {
    day: 49,
    phase: 'DSA',
    week: 7,
    topic: 'Weekly Review',
    todo: 'Re-solve the 3 hardest problems from this week. Write down your thought process before coding.',
    resource: 'LeetCode history',
    target: '3 problems solved again from memory',
  },

  {
    day: 50,
    phase: 'DSA',
    week: 8,
    topic: 'Recursion — Basics',
    todo: 'Understand the call stack. Write recursive functions: factorial, fibonacci, sum of digits.',
    resource: "YouTube: 'Recursion for beginners'",
    target: '3 recursive programs written',
  },
  {
    day: 51,
    phase: 'DSA',
    week: 8,
    topic: 'Recursion — Subsets',
    todo: 'Solve LeetCode #78 Subsets. Draw the recursion tree on paper first.',
    resource: 'LeetCode #78',
    target: 'Recursion tree drawn + problem solved',
  },
  {
    day: 52,
    phase: 'DSA',
    week: 8,
    topic: 'Recursion — Permutations',
    todo: "Solve LeetCode #46 Permutations. Hard — spend the full session, it's okay if you need to look at hints.",
    resource: 'LeetCode #46',
    target: 'Approach understood even if not solved fully',
  },
  {
    day: 53,
    phase: 'DSA',
    week: 8,
    topic: 'Sorting Algorithms',
    todo: 'Implement Bubble Sort, Selection Sort, and Merge Sort in Java. Understand their complexities.',
    resource: 'Striver sheet → Sorting',
    target: 'All 3 sorting algorithms coded from scratch',
  },
  {
    day: 54,
    phase: 'DSA',
    week: 8,
    topic: 'Merge Sort Deep Dive',
    todo: 'Solve LeetCode #912 Sort an Array using Merge Sort. Count inversions bonus.',
    resource: 'LeetCode #912',
    target: 'Merge sort working on LeetCode',
  },
  {
    day: 55,
    phase: 'DSA',
    week: 8,
    topic: 'Practice Mixed Problems',
    todo: "Pick 3 easy problems you haven't done on LeetCode. Solve all 3 in one session.",
    resource: 'LeetCode easy problems',
    target: '3 new problems solved today',
  },
  {
    day: 56,
    phase: 'DSA',
    week: 8,
    topic: 'Month 2 Review',
    todo: "Count your LeetCode solved. You should have ~30+ problems. Review every pattern you've learned.",
    resource: 'LeetCode profile',
    target: '30+ LeetCode problems solved total',
  },

  // ── WEEK 9-10: Trees ──
  {
    day: 57,
    phase: 'DSA',
    week: 9,
    topic: 'Binary Tree Basics',
    todo: 'Build a Binary Tree from scratch in Java. Insert nodes, print the tree.',
    resource: 'Striver sheet → Trees',
    target: 'Binary Tree class built and working',
  },
  {
    day: 58,
    phase: 'DSA',
    week: 9,
    topic: 'Tree Traversals',
    todo: 'Implement Inorder, Preorder, Postorder traversal recursively. Solve LeetCode #144, #145, #94.',
    resource: 'LeetCode #94, #144, #145',
    target: 'All 3 traversals working',
  },
  {
    day: 59,
    phase: 'DSA',
    week: 9,
    topic: 'Level Order Traversal',
    todo: 'Solve LeetCode #102 Level Order Traversal using a Queue. BFS on a tree.',
    resource: 'LeetCode #102',
    target: 'BFS traversal understood and solved',
  },
  {
    day: 60,
    phase: 'DSA',
    week: 9,
    topic: 'Tree Height & Diameter',
    todo: 'Solve LeetCode #104 Max Depth and #543 Diameter of Binary Tree.',
    resource: 'LeetCode #104, #543',
    target: 'Both solved',
  },
  {
    day: 61,
    phase: 'DSA',
    week: 9,
    topic: 'BST Operations',
    todo: 'Solve LeetCode #700 Search in BST and #701 Insert into BST.',
    resource: 'LeetCode #700, #701',
    target: 'BST search and insert working',
  },
  {
    day: 62,
    phase: 'DSA',
    week: 9,
    topic: 'Validate BST',
    todo: 'Solve LeetCode #98 Validate BST. This is a classic interview question.',
    resource: 'LeetCode #98',
    target: 'Solved — understand why range tracking works',
  },
  {
    day: 63,
    phase: 'DSA',
    week: 9,
    topic: 'Tree Review Day',
    todo: 'Re-solve your 3 favourite tree problems. Explain your approach out loud as you code.',
    resource: 'LeetCode history',
    target: '3 tree problems solved while speaking out loud',
  },

  {
    day: 64,
    phase: 'DSA',
    week: 10,
    topic: 'Graphs — Representation',
    todo: 'Learn adjacency list and adjacency matrix. Build a graph class in Java with 5 nodes.',
    resource: 'Striver sheet → Graphs',
    target: 'Graph class built with adjacency list',
  },
  {
    day: 65,
    phase: 'DSA',
    week: 10,
    topic: 'BFS on Graph',
    todo: 'Implement BFS on your graph. Solve LeetCode #733 Flood Fill using BFS.',
    resource: 'LeetCode #733',
    target: 'BFS working on graph and flood fill solved',
  },
  {
    day: 66,
    phase: 'DSA',
    week: 10,
    topic: 'DFS on Graph',
    todo: 'Implement DFS recursively. Solve LeetCode #200 Number of Islands using DFS.',
    resource: 'LeetCode #200',
    target: 'Number of Islands solved — very common interview question',
  },
  {
    day: 67,
    phase: 'DSA',
    week: 10,
    topic: 'Cycle Detection',
    todo: 'Detect cycle in undirected graph using BFS. Solve LeetCode #261 or similar.',
    resource: 'Striver sheet → Graphs → Cycle Detection',
    target: 'Cycle detection implemented',
  },
  {
    day: 68,
    phase: 'DSA',
    week: 10,
    topic: 'Topological Sort',
    todo: 'Learn topological sort using DFS. Solve LeetCode #207 Course Schedule.',
    resource: 'LeetCode #207',
    target: 'Course Schedule solved — understand why topo sort works here',
  },
  {
    day: 69,
    phase: 'DSA',
    week: 10,
    topic: 'Graph Practice',
    todo: 'Solve LeetCode #133 Clone Graph and #695 Max Area of Island.',
    resource: 'LeetCode #133, #695',
    target: 'Both solved',
  },
  {
    day: 70,
    phase: 'DSA',
    week: 10,
    topic: 'DSA Midpoint Review',
    todo: 'Check your LeetCode count (should be 60+). List every pattern you know. Note 3 weak areas to revisit.',
    resource: 'LeetCode profile',
    target: '60+ problems solved, weak areas identified',
  },

  // ── WEEK 11-12: Dynamic Programming + Project Start ──
  {
    day: 71,
    phase: 'DSA',
    week: 11,
    topic: 'DP — Introduction',
    todo: 'Understand memoization vs tabulation. Solve Fibonacci 3 ways: recursion, memoization, tabulation.',
    resource: "YouTube: 'DP for beginners' by Neetcode",
    target: 'Fibonacci in all 3 forms written and understood',
  },
  {
    day: 72,
    phase: 'DSA',
    week: 11,
    topic: 'DP — Climbing Stairs',
    todo: 'Solve LeetCode #70 Climbing Stairs. This is Fibonacci in disguise.',
    resource: 'LeetCode #70',
    target: 'Solved with DP tabulation',
  },
  {
    day: 73,
    phase: 'DSA',
    week: 11,
    topic: 'DP — House Robber',
    todo: 'Solve LeetCode #198 House Robber. Classic DP pattern.',
    resource: 'LeetCode #198',
    target: 'Solved — understand the recurrence relation',
  },
  {
    day: 74,
    phase: 'DSA',
    week: 11,
    topic: 'DP — Coin Change',
    todo: 'Solve LeetCode #322 Coin Change. One of the most common DP interview questions.',
    resource: 'LeetCode #322',
    target: 'Solved with bottom-up DP',
  },
  {
    day: 75,
    phase: 'DSA',
    week: 11,
    topic: 'DP — Longest Common Subsequence',
    todo: 'Solve LeetCode #1143 LCS. Build the 2D DP table on paper first, then code.',
    resource: 'LeetCode #1143',
    target: 'DP table drawn + problem solved',
  },
  {
    day: 76,
    phase: 'DSA',
    week: 11,
    topic: 'Project — Spring Boot Setup',
    todo: "In parallel: Set up a new Spring Boot project. Get a '/hello' endpoint returning 'Hello World' from a browser.",
    resource: "YouTube: 'Spring Boot in 15 minutes'",
    target: 'Spring Boot app running on localhost:8080',
  },
  {
    day: 77,
    phase: 'DSA',
    week: 11,
    topic: 'DP Review',
    todo: 'Re-solve Climbing Stairs, House Robber, Coin Change without hints.',
    resource: 'LeetCode history',
    target: 'All 3 solved in under 45 minutes each',
  },

  {
    day: 78,
    phase: 'DSA + Project',
    week: 12,
    topic: 'DP — 0/1 Knapsack',
    todo: 'Implement 0/1 Knapsack from scratch. Not on LeetCode — code it yourself with pen and paper first.',
    resource: 'Striver sheet → DP',
    target: 'Knapsack coded and working',
  },
  {
    day: 79,
    phase: 'DSA + Project',
    week: 12,
    topic: 'Greedy — Jump Game',
    todo: 'Solve LeetCode #55 Jump Game. Think greedy — track the furthest you can reach.',
    resource: 'LeetCode #55',
    target: 'Solved using greedy approach',
  },
  {
    day: 80,
    phase: 'DSA + Project',
    week: 12,
    topic: 'Project — First REST API',
    todo: 'Build a Student entity in Spring Boot. Create GET /students endpoint that returns a list of students.',
    resource: 'Spring Boot REST tutorial',
    target: 'GET endpoint returning JSON working',
  },
  {
    day: 81,
    phase: 'DSA + Project',
    week: 12,
    topic: 'Project — Database Setup',
    todo: 'Connect your Spring Boot project to MySQL. Create a students table.',
    resource: 'Spring Boot + MySQL tutorial',
    target: 'Database connected, table created',
  },
  {
    day: 82,
    phase: 'DSA + Project',
    week: 12,
    topic: 'Project — CRUD Endpoints',
    todo: 'Build POST /students, PUT /students/{id}, DELETE /students/{id} endpoints.',
    resource: 'Spring Boot CRUD tutorial',
    target: 'All 4 CRUD operations working',
  },
  {
    day: 83,
    phase: 'DSA + Project',
    week: 12,
    topic: 'LeetCode Medium Blitz',
    todo: "Attempt 2 LeetCode medium problems from topics you've covered. 45 mins each.",
    resource: 'LeetCode mediums — Arrays/Trees',
    target: 'At least 1 of 2 solved without hints',
  },
  {
    day: 84,
    phase: 'DSA + Project',
    week: 12,
    topic: 'Month 3 Review',
    todo: 'Count LeetCode total (aim for 80+). Review project status. Are all CRUD endpoints working?',
    resource: 'LeetCode + your project',
    target: '80+ problems solved, working Spring Boot CRUD API',
  },

  // ── WEEK 13-16: CS Fundamentals + Project Completion ──
  {
    day: 85,
    phase: 'CS Fundamentals',
    week: 13,
    topic: 'OS — Processes & Threads',
    todo: 'Study what a process is vs a thread. Understand context switching, deadlock, mutex.',
    resource: 'GeeksForGeeks: OS basics',
    target: 'Can explain process vs thread in 2 minutes',
  },
  {
    day: 86,
    phase: 'CS Fundamentals',
    week: 13,
    topic: 'OS — Memory Management',
    todo: "Study stack vs heap memory, paging, segmentation. Relate to Java's memory model.",
    resource: 'GeeksForGeeks: Memory Management',
    target: 'Can explain stack vs heap with Java examples',
  },
  {
    day: 87,
    phase: 'CS Fundamentals',
    week: 13,
    topic: 'DBMS — SQL Basics',
    todo: 'Practice SELECT, WHERE, ORDER BY, GROUP BY, JOIN queries on a sample database.',
    resource: 'SQLZoo.net or W3Schools SQL',
    target: 'Write 10 SQL queries correctly',
  },
  {
    day: 88,
    phase: 'CS Fundamentals',
    week: 13,
    topic: 'DBMS — Normalization + Indexing',
    todo: 'Study 1NF, 2NF, 3NF. Understand what an index is and when to use one.',
    resource: 'GeeksForGeeks: DBMS',
    target: 'Can explain normalization with an example',
  },
  {
    day: 89,
    phase: 'CS Fundamentals',
    week: 13,
    topic: 'Networking — HTTP & TCP/IP',
    todo: 'Understand HTTP vs HTTPS, GET vs POST, status codes (200, 404, 500). Understand TCP vs UDP.',
    resource: "YouTube: 'Computer Networking in 1 hour'",
    target: 'Can explain what happens when you type google.com',
  },
  {
    day: 90,
    phase: 'CS Fundamentals',
    week: 13,
    topic: 'Project — Deploy to Railway',
    todo: 'Deploy your Spring Boot project to Railway.app (free). Get a live URL.',
    resource: 'Railway.app documentation',
    target: 'Project live on a public URL',
  },
  {
    day: 91,
    phase: 'CS Fundamentals',
    week: 13,
    topic: 'LeetCode Day',
    todo: "Solve 3 LeetCode problems — 1 easy, 2 medium. Don't skip this even on CS study weeks.",
    resource: 'LeetCode',
    target: '3 problems solved',
  },

  {
    day: 92,
    phase: 'CS Fundamentals',
    week: 14,
    topic: 'OOP — Deep Revision',
    todo: 'Revise all OOP concepts: SOLID principles, design patterns (Factory, Singleton, Observer). Be able to explain all.',
    resource: "YouTube: 'SOLID principles in Java'",
    target: 'Can explain 4 OOP pillars + 2 design patterns',
  },
  {
    day: 93,
    phase: 'CS Fundamentals',
    week: 14,
    topic: 'System Design Intro',
    todo: 'Understand what system design is. Learn: scalability, load balancing, caching, databases. Just conceptual today.',
    resource: "YouTube: 'System Design for beginners'",
    target: 'Can explain what happens when 1 million users hit your app',
  },
  {
    day: 94,
    phase: 'CS Fundamentals',
    week: 14,
    topic: 'Project — GitHub README',
    todo: 'Write a proper README for your project: what it does, how to run it, API endpoints list, tech stack.',
    resource: 'GitHub README examples',
    target: 'README pushed to GitHub. Project presentable.',
  },
  {
    day: 95,
    phase: 'CS Fundamentals',
    week: 14,
    topic: 'Resume Day',
    todo: 'Write your 1-page resume. Include: project, skills, CGPA 8.21, education. Use a clean template (no fancy designs).',
    resource: 'resumeworded.com for feedback',
    target: 'Resume PDF ready and reviewed',
  },
  {
    day: 96,
    phase: 'CS Fundamentals',
    week: 14,
    topic: 'LeetCode — Heap Problems',
    todo: 'Learn PriorityQueue in Java. Solve LeetCode #215 Kth Largest Element and #347 Top K Frequent.',
    resource: 'LeetCode #215, #347',
    target: 'Both solved using PriorityQueue',
  },
  {
    day: 97,
    phase: 'CS Fundamentals',
    week: 14,
    topic: 'LeetCode — Trie Intro',
    todo: 'Learn what a Trie is. Solve LeetCode #208 Implement Trie.',
    resource: 'LeetCode #208',
    target: 'Trie implemented',
  },
  {
    day: 98,
    phase: 'CS Fundamentals',
    week: 14,
    topic: 'Week Review',
    todo: 'Review OS, DBMS, Networking notes. Make a 1-page cheat sheet for each.',
    resource: 'Your notes',
    target: '3 cheat sheets made — OS, DBMS, Networking',
  },

  // ── WEEK 15-20: Applications + Interview Prep ──
  {
    day: 99,
    phase: 'Interview Prep',
    week: 15,
    topic: 'Start Applying',
    todo: 'Create LinkedIn profile (or update it). Apply to 3 companies today on LinkedIn and Instahyre.',
    resource: 'LinkedIn, Instahyre, Naukri',
    target: 'Profile ready, 3 applications submitted',
  },
  {
    day: 100,
    phase: 'Interview Prep',
    week: 15,
    topic: 'LeetCode Medium Grind',
    todo: 'Solve 2 medium LeetCode problems on topics you know well. Time yourself — 45 min each.',
    resource: 'LeetCode',
    target: '2 mediums solved in time',
  },
  {
    day: 101,
    phase: 'Interview Prep',
    week: 15,
    topic: 'Mock Interview — Self',
    todo: 'Pick any LeetCode problem, set a 40-min timer, open a blank file, solve it while speaking your thoughts out loud.',
    resource: 'LeetCode',
    target: '1 problem solved while narrating out loud',
  },
  {
    day: 102,
    phase: 'Interview Prep',
    week: 15,
    topic: 'Apply + LeetCode',
    todo: 'Apply to 3 more companies. Solve 2 LeetCode problems (any difficulty).',
    resource: 'LinkedIn, LeetCode',
    target: '3 apps sent, 2 problems solved',
  },
  {
    day: 103,
    phase: 'Interview Prep',
    week: 15,
    topic: 'Behavioral Questions',
    todo: 'Prepare answers for: Tell me about yourself, Why this company, Strengths/weaknesses, Where do you see yourself in 5 years.',
    resource: 'Write answers in a doc',
    target: '4 answers written and rehearsed',
  },
  {
    day: 104,
    phase: 'Interview Prep',
    week: 15,
    topic: 'LeetCode Hard — First Attempt',
    todo: "Attempt 1 LeetCode hard problem. Spend 60 minutes. It's okay not to solve it — understand the approach.",
    resource: 'LeetCode hard',
    target: 'Hard problem attempted, editorial read and understood',
  },
  {
    day: 105,
    phase: 'Interview Prep',
    week: 15,
    topic: 'Week Review',
    todo: 'Count applications sent (should be 6+). Count total LeetCode solved (should be 100+). Note weak areas.',
    resource: 'LeetCode + application tracker',
    target: '100+ LeetCode solved, 6+ companies applied',
  },

  {
    day: 106,
    phase: 'Interview Prep',
    week: 16,
    topic: 'Mock Interview — with Friend',
    todo: 'Ask a friend to give you a coding interview. They give you a LeetCode easy/medium, you solve it live.',
    resource: 'Friend or Pramp.com',
    target: '1 live mock interview done',
  },
  {
    day: 107,
    phase: 'Interview Prep',
    week: 16,
    topic: 'LeetCode + Apply',
    todo: '3 LeetCode problems + 3 job applications.',
    resource: 'LeetCode + LinkedIn',
    target: 'Done',
  },
  {
    day: 108,
    phase: 'Interview Prep',
    week: 16,
    topic: 'LeetCode + Apply',
    todo: '3 LeetCode problems + 3 job applications.',
    resource: 'LeetCode + LinkedIn',
    target: 'Done',
  },
  {
    day: 109,
    phase: 'Interview Prep',
    week: 16,
    topic: 'LeetCode + Apply',
    todo: '3 LeetCode problems + 3 job applications.',
    resource: 'LeetCode + LinkedIn',
    target: 'Done',
  },
  {
    day: 110,
    phase: 'Interview Prep',
    week: 16,
    topic: 'LeetCode + Apply',
    todo: '3 LeetCode problems + 3 job applications.',
    resource: 'LeetCode + LinkedIn',
    target: 'Done',
  },
  {
    day: 111,
    phase: 'Interview Prep',
    week: 16,
    topic: 'LeetCode + Apply',
    todo: '3 LeetCode problems + 3 job applications.',
    resource: 'LeetCode + LinkedIn',
    target: 'Done',
  },
  {
    day: 112,
    phase: 'Interview Prep',
    week: 16,
    topic: 'Month 4 Review',
    todo: 'Review everything. Are you applying consistently? Are you solving 3 problems/day? Keep pushing.',
    resource: 'Your tracker',
    target: '120+ LeetCode solved, 20+ applications sent',
  },
];

// Fill remaining days (113–365) with rolling interview prep pattern
for (let d = 113; d <= 365; d++) {
  const week = Math.floor((d - 1) / 7) + 1;
  const dayOfWeek = (d - 1) % 7;
  const patterns = [
    {
      topic: 'LeetCode Medium x2 + Apply x2',
      todo: 'Solve 2 medium LeetCode problems (45 min each). Apply to 2 companies on LinkedIn/Instahyre.',
      resource: 'LeetCode + LinkedIn',
      target: '2 problems solved, 2 applications sent',
    },
    {
      topic: 'LeetCode Medium x2 + Apply x2',
      todo: 'Solve 2 medium LeetCode problems (45 min each). Apply to 2 companies.',
      resource: 'LeetCode + Naukri',
      target: '2 problems solved, 2 applications sent',
    },
    {
      topic: 'Mock Interview Practice',
      todo: 'Set a 40-min timer. Pick a random LeetCode medium. Solve it while speaking your approach out loud. Then apply to 2 companies.',
      resource: 'LeetCode + Pramp.com',
      target: '1 mock interview done, 2 applications sent',
    },
    {
      topic: 'CS Fundamentals Revision',
      todo: 'Pick one topic: OS / DBMS / Networking / OOP. Review your notes for 1 hour. Then solve 2 LeetCode problems.',
      resource: 'Your notes + LeetCode',
      target: '1 topic revised, 2 problems solved',
    },
    {
      topic: 'LeetCode Hard Attempt + Apply',
      todo: 'Attempt 1 LeetCode hard (60 min). Read the editorial. Apply to 3 companies.',
      resource: 'LeetCode + LinkedIn',
      target: 'Hard attempted, editorial read, 3 apps sent',
    },
    {
      topic: 'System Design Study',
      todo: 'Study one system design topic: URL shortener / WhatsApp / Instagram Feed. Understand components involved.',
      resource: 'YouTube: Gaurav Sen system design',
      target: 'Can draw architecture diagram of the system',
    },
    {
      topic: 'Weekly Review',
      todo: 'Count LeetCode problems solved this week (target: 10+). Count applications sent (target: 5+). Note 1 thing to improve next week.',
      resource: 'Your tracker',
      target: 'Weekly targets reviewed',
    },
  ];
  const p = patterns[dayOfWeek];
  CURRICULUM.push({ day: d, phase: 'Interview Prep', week, ...p });
}

const STORAGE_PREFIX = 'roadmap_v2_';

function getToday() {
  return new Date().toISOString().split('T')[0];
}

function addDays(dateStr, n) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + n);
  return d.toISOString().split('T')[0];
}

function daysBetween(a, b) {
  return Math.floor((new Date(b) - new Date(a)) / 86400000);
}

function getStreak(checkins) {
  if (!checkins?.length) return 0;
  const sorted = [...new Set(checkins)].sort().reverse();
  let streak = 0;
  let cur = new Date(getToday());
  for (const d of sorted) {
    const diff = Math.floor((cur - new Date(d)) / 86400000);
    if (diff <= 1) {
      streak++;
      cur = new Date(d);
    } else break;
  }
  return streak;
}

function load(key) {
  try {
    const v = localStorage.getItem(STORAGE_PREFIX + key);
    return v ? JSON.parse(v) : null;
  } catch {
    return null;
  }
}
function save(key, val) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(val));
  } catch {}
}

const PHASE_COLORS = {
  'Java Basics': { color: '#1a6b4a', light: '#e8f5ee', dark: '#0a2e1e' },
  OOP: { color: '#1a4a8a', light: '#e8f0fc', dark: '#0a1e3e' },
  DSA: { color: '#6b3a0a', light: '#fef3e8', dark: '#2e1505' },
  'DSA + Project': { color: '#4a1a7a', light: '#f0e8fc', dark: '#1e0a3e' },
  'CS Fundamentals': { color: '#1a5a5a', light: '#e8f8f8', dark: '#0a2e2e' },
  'Interview Prep': { color: '#7a1a1a', light: '#fce8e8', dark: '#2e0505' },
};

export default function App() {
  const [user, setUser] = useState(null);
  const [loginName, setLoginName] = useState('');
  const [checkins, setCheckins] = useState([]);
  const [tab, setTab] = useState('today');
  const [dark, setDark] = useState(false);
  const [expandedDay, setExpandedDay] = useState(null);
  const [viewDay, setViewDay] = useState(null);

  useEffect(() => {
    setUser(load('user'));
    setCheckins(load('checkins') || []);
  }, []);

  const today = getToday();
  const startDate = user?.startDate || today;
  const actualDayNum = Math.min(
    Math.max(daysBetween(startDate, today) + 1, 1),
    365
  );

  const currentDayNum = viewDay || actualDayNum;

  const todayLesson =
    CURRICULUM.find((l) => l.day === currentDayNum) ||
    CURRICULUM[CURRICULUM.length - 1];
  const checkedInToday = checkins.includes(today);
  const streak = getStreak(checkins);
  const completedDays = checkins.length;
  const phaseCounts = {};
  checkins.forEach((date) => {
    const dNum = daysBetween(startDate, date) + 1;
    const lesson = CURRICULUM.find((l) => l.day === dNum);
    if (lesson)
      phaseCounts[lesson.phase] = (phaseCounts[lesson.phase] || 0) + 1;
  });

  function login() {
    if (!loginName.trim()) return;
    const u = { name: loginName.trim(), startDate: today };
    setUser(u);
    save('user', u);
  }

  function checkIn() {
    if (checkedInToday) return;
    const updated = [...checkins, today];
    setCheckins(updated);
    save('checkins', updated);
  }

  const bg = dark ? '#0f172a' : '#f8fafc';
  const card = dark ? '#111827' : '#ffffff';
  const border = dark ? '#1f2937' : '#e2e8f0';
  const text = dark ? '#f1f5f9' : '#0f172a';
  const muted = dark ? '#94a3b8' : '#64748b';
  const accent = '#2563eb';

  const s = {
    app: {
      minHeight: '100vh',
      background: bg,
      color: text,
      fontFamily: "'Georgia', serif",
      fontSize: '15px',
    },
    nav: {
      background: dark ? '#0a0a0a' : '#18150e',
      height: '54px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.5rem',
      position: 'sticky',
      top: 0,
      zIndex: 99,
    },
    logo: {
      color: '#e8c878',
      fontWeight: 'bold',
      fontSize: '15px',
      letterSpacing: '0.02em',
    },
    wrap: { maxWidth: '820px', margin: '0 auto', padding: '1.75rem 1.25rem' },
    card: {
      background: card,
      border: `1px solid ${border}`,
      borderRadius: '12px',
      padding: '1.25rem 1.5rem',
      marginBottom: '1rem',
    },
    h1: { fontSize: '24px', fontWeight: 'bold', margin: '0 0 4px' },
    h2: { fontSize: '17px', fontWeight: 'bold', margin: '0 0 10px' },
    label: {
      fontSize: '11px',
      fontWeight: 'bold',
      letterSpacing: '0.06em',
      color: muted,
      textTransform: 'uppercase',
      marginBottom: '6px',
    },
    bar: {
      height: '5px',
      background: dark ? '#252525' : '#ede9de',
      borderRadius: '3px',
      overflow: 'hidden',
    },
    fill: (w, c) => ({
      height: '100%',
      width: `${w}%`,
      background: c || accent,
      borderRadius: '3px',
      transition: 'width 0.6s ease',
    }),
    btn: (active) => ({
      background: active ? 'rgba(232,200,120,0.18)' : 'none',
      border: 'none',
      color: active ? '#e8c878' : '#aaa',
      padding: '6px 14px',
      borderRadius: '6px',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '13px',
    }),
    biggreen: {
      background: accent,
      color: '#fff',
      border: 'none',
      padding: '11px 24px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '14px',
      fontWeight: 'bold',
    },
    tag: (c, bg) => ({
      display: 'inline-block',
      fontSize: '11px',
      fontWeight: 'bold',
      letterSpacing: '0.04em',
      padding: '3px 10px',
      borderRadius: '20px',
      color: c,
      background: bg,
    }),
    input: {
      width: '100%',
      padding: '10px 14px',
      background: dark ? '#222' : '#fff',
      border: `1px solid ${border}`,
      borderRadius: '8px',
      color: text,
      fontFamily: 'inherit',
      fontSize: '15px',
      outline: 'none',
      boxSizing: 'border-box',
    },
  };

  // ── LOGIN ──
  if (!user)
    return (
      <div
        style={{
          ...s.app,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ width: '100%', maxWidth: '380px', padding: '2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ fontSize: '48px' }}>☕</div>
            <h1 style={{ ...s.h1, textAlign: 'center', fontSize: '26px' }}>
              Java → Google
            </h1>
            <p style={{ color: muted, fontSize: '14px', marginTop: '6px' }}>
              365-day roadmap. One day at a time.
            </p>
          </div>
          <div style={s.card}>
            <div style={{ ...s.label, marginBottom: '12px' }}>
              Enter your name to start
            </div>
            <input
              style={s.input}
              placeholder="Your name"
              value={loginName}
              onChange={(e) => setLoginName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && login()}
            />
            <button
              style={{ ...s.biggreen, width: '100%', marginTop: '10px' }}
              onClick={login}
            >
              Start my roadmap →
            </button>
          </div>
          <p
            style={{
              textAlign: 'center',
              color: muted,
              fontSize: '12px',
              marginTop: '10px',
            }}
          >
            Progress saved in your browser
          </p>
        </div>
      </div>
    );

  const phaseColor =
    PHASE_COLORS[todayLesson.phase] || PHASE_COLORS['Interview Prep'];

  // ── TODAY TAB ──
  const renderToday = () => (
    <div>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={s.h1}>
          Day {currentDayNum} · {user.name}
        </h1>

        <div
          style={{
            display: 'flex',
            gap: '10px',
            marginTop: '1rem',
            marginBottom: '1rem',
          }}
        >
          <button
            style={{
              ...s.biggreen,
              background: currentDayNum <= 1 ? '#94a3b8' : accent,
              padding: '8px 16px',
            }}
            disabled={currentDayNum <= 1}
            onClick={() => setViewDay(currentDayNum - 1)}
          >
            ← Previous
          </button>

          <button
            style={{
              ...s.biggreen,
              background: currentDayNum >= 365 ? '#94a3b8' : accent,
              padding: '8px 16px',
            }}
            disabled={currentDayNum >= 365}
            onClick={() => setViewDay(currentDayNum + 1)}
          >
            Next →
          </button>

          <button
            style={{
              ...s.biggreen,
              background: '#0f172a',
              padding: '8px 16px',
            }}
            onClick={() => setViewDay(actualDayNum)}
          >
            Today
          </button>
        </div>
        <p style={{ color: muted, fontSize: '13px' }}>
          Started {startDate} ·{' '}
          {streak > 0 ? `🔥 ${streak} day streak` : 'Start your streak today'}
        </p>
      </div>

      {/* TODAY'S LESSON — main card */}
      <div
        style={{
          ...s.card,
          border: `1.5px solid ${phaseColor.color}`,
          background: dark ? phaseColor.dark : phaseColor.light,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '12px',
          }}
        >
          <div>
            <span style={s.tag(phaseColor.color, dark ? '#1a1a1a' : '#fff')}>
              {todayLesson.phase}
            </span>
            <span
              style={{
                ...s.tag(muted, dark ? '#222' : '#f0ece0'),
                marginLeft: '6px',
              }}
            >
              Week {todayLesson.week}
            </span>
          </div>
          <span
            style={{
              fontSize: '22px',
              fontWeight: 'bold',
              color: phaseColor.color,
            }}
          >
            Day {currentDayNum}
          </span>
        </div>

        <h2
          style={{
            fontSize: '20px',
            fontWeight: 'bold',
            margin: '0 0 4px',
            color: text,
          }}
        >
          {todayLesson.topic}
        </h2>
        <p style={{ color: muted, fontSize: '13px', margin: '0 0 16px' }}>
          Today's focus
        </p>

        <div
          style={{
            background: dark ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.7)',
            borderRadius: '8px',
            padding: '1rem',
            marginBottom: '12px',
          }}
        >
          <div style={s.label}>What to do today</div>
          <p style={{ margin: 0, lineHeight: 1.7, fontSize: '14px' }}>
            {todayLesson.todo}
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
          }}
        >
          <div
            style={{
              background: dark ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.7)',
              borderRadius: '8px',
              padding: '0.75rem 1rem',
            }}
          >
            <div style={s.label}>Resource</div>
            <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.6 }}>
              {todayLesson.resource}
            </p>
          </div>
          <div
            style={{
              background: dark ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.7)',
              borderRadius: '8px',
              padding: '0.75rem 1rem',
            }}
          >
            <div style={s.label}>Today's target</div>
            <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.6 }}>
              {todayLesson.target}
            </p>
          </div>
        </div>
      </div>

      {/* CHECK IN */}
      <div style={s.card}>
        {checkedInToday ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: accent,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '20px',
                flexShrink: 0,
              }}
            >
              ✓
            </div>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '15px' }}>
                Done for today! 🔥
              </div>
              <div style={{ color: muted, fontSize: '13px' }}>
                Come back tomorrow for Day {currentDayNum + 1}. Keep the streak
                alive.
              </div>
            </div>
          </div>
        ) : (
          <div>
            <h2 style={s.h2}>Did you complete today's work?</h2>
            <p style={{ color: muted, fontSize: '13px', marginBottom: '14px' }}>
              Hit this once you've finished today's session. This keeps your
              streak going.
            </p>
            <button style={s.biggreen} onClick={checkIn}>
              ✓ I completed Day {currentDayNum}
            </button>
          </div>
        )}
      </div>

      {/* WHAT'S NEXT */}
      {currentDayNum < 365 &&
        (() => {
          const next = CURRICULUM.find((l) => l.day === currentDayNum + 1);
          if (!next) return null;
          const nc = PHASE_COLORS[next.phase] || PHASE_COLORS['Interview Prep'];
          return (
            <div style={{ ...s.card, opacity: 0.75 }}>
              <div style={s.label}>Tomorrow — Day {currentDayNum + 1}</div>
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
              >
                <span style={s.tag(nc.color, dark ? '#222' : nc.light)}>
                  {next.phase}
                </span>
                <span style={{ fontSize: '14px', fontWeight: 'bold' }}>
                  {next.topic}
                </span>
              </div>
            </div>
          );
        })()}
    </div>
  );

  // ── PROGRESS TAB ──
  const renderProgress = () => {
    const phases = [
      'Java Basics',
      'OOP',
      'DSA',
      'DSA + Project',
      'CS Fundamentals',
      'Interview Prep',
    ];
    const phaseDays = {};
    CURRICULUM.forEach((l) => {
      phaseDays[l.phase] = (phaseDays[l.phase] || 0) + 1;
    });

    return (
      <div>
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={s.h1}>Your Progress</h1>
          <p style={{ color: muted, fontSize: '13px' }}>
            Day {currentDayNum} of 365 · {completedDays} days completed
          </p>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '10px',
            marginBottom: '1.25rem',
          }}
        >
          {[
            { n: streak, label: 'day streak 🔥' },
            { n: completedDays, label: 'days done' },
            {
              n: `${Math.round((completedDays / 365) * 100)}%`,
              label: 'complete',
            },
            { n: 365 - currentDayNum, label: 'days left' },
          ].map((m, i) => (
            <div
              key={i}
              style={{
                background: dark ? '#1e1e1e' : '#f8f5ee',
                borderRadius: '10px',
                padding: '1rem',
                textAlign: 'center',
              }}
            >
              <div
                style={{ fontSize: '26px', fontWeight: 'bold', color: accent }}
              >
                {m.n}
              </div>
              <div style={{ color: muted, fontSize: '12px', marginTop: '2px' }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Overall bar */}
        <div style={s.card}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '6px',
            }}
          >
            <span style={{ fontSize: '14px', fontWeight: 'bold' }}>
              Overall journey
            </span>
            <span
              style={{ color: accent, fontWeight: 'bold', fontSize: '14px' }}
            >
              {currentDayNum}/365 days
            </span>
          </div>
          <div style={s.bar}>
            <div style={s.fill(Math.round((currentDayNum / 365) * 100))} />
          </div>
        </div>

        {/* Per phase */}
        <div style={s.card}>
          <h2 style={s.h2}>Phase breakdown</h2>
          {phases.map((phase) => {
            const pc = PHASE_COLORS[phase] || PHASE_COLORS['Interview Prep'];
            const total = phaseDays[phase] || 1;
            const done = phaseCounts[phase] || 0;
            const pct = Math.round((done / total) * 100);
            return (
              <div key={phase} style={{ marginBottom: '16px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '4px',
                  }}
                >
                  <span style={{ fontSize: '13px' }}>{phase}</span>
                  <span style={{ fontSize: '12px', color: muted }}>
                    {done}/{total} days
                  </span>
                </div>
                <div style={s.bar}>
                  <div style={s.fill(pct, pc.color)} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Check-in calendar */}
        <div style={s.card}>
          <h2 style={s.h2}>Last 35 days</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: '5px',
            }}
          >
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
              <div
                key={d}
                style={{
                  fontSize: '10px',
                  color: muted,
                  textAlign: 'center',
                  paddingBottom: '4px',
                }}
              >
                {d}
              </div>
            ))}
            {Array.from({ length: 35 }, (_, i) => {
              const d = new Date();
              d.setDate(d.getDate() - (34 - i));
              const ds = d.toISOString().split('T')[0];
              const done = checkins.includes(ds);
              const isToday = ds === today;
              return (
                <div
                  key={ds}
                  title={ds}
                  style={{
                    height: '28px',
                    borderRadius: '5px',
                    background: done ? accent : dark ? '#222' : '#ede9de',
                    border: isToday ? `2px solid #e8c878` : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '10px',
                    color: done ? '#fff' : muted,
                  }}
                >
                  {d.getDate()}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // ── SCHEDULE TAB ──
  const renderSchedule = () => {
    const range = CURRICULUM.slice(
      Math.max(0, currentDayNum - 4),
      Math.min(CURRICULUM.length, currentDayNum + 10)
    );
    return (
      <div>
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={s.h1}>Upcoming Schedule</h1>
          <p style={{ color: muted, fontSize: '13px' }}>
            Your next 10 days — so you know what's coming
          </p>
        </div>
        {range.map((lesson) => {
          const isToday = lesson.day === currentDayNum;
          const isPast = lesson.day < currentDayNum;
          const pc =
            PHASE_COLORS[lesson.phase] || PHASE_COLORS['Interview Prep'];
          const open = expandedDay === lesson.day;
          const lessonDate = addDays(startDate, lesson.day - 1);
          const done = checkins.includes(lessonDate);
          return (
            <div
              key={lesson.day}
              style={{
                ...s.card,
                border: isToday
                  ? `1.5px solid ${pc.color}`
                  : `1px solid ${border}`,
                opacity: isPast ? 0.55 : 1,
                cursor: 'pointer',
              }}
              onClick={() => setExpandedDay(open ? null : lesson.day)}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      flexShrink: 0,
                      background: done
                        ? accent
                        : isToday
                        ? pc.color
                        : dark
                        ? '#252525'
                        : '#f0ece0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: done || isToday ? '#fff' : muted,
                      fontWeight: 'bold',
                      fontSize: '13px',
                    }}
                  >
                    {done ? '✓' : lesson.day}
                  </div>
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        marginBottom: '2px',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '14px',
                          fontWeight: isToday ? 'bold' : 'normal',
                        }}
                      >
                        {lesson.topic}
                      </span>
                      {isToday && (
                        <span
                          style={{
                            ...s.tag('#fff', pc.color),
                            fontSize: '10px',
                          }}
                        >
                          TODAY
                        </span>
                      )}
                    </div>
                    <span style={{ fontSize: '12px', color: muted }}>
                      {lesson.phase} · Week {lesson.week}
                    </span>
                  </div>
                </div>
                <span style={{ color: muted, fontSize: '13px' }}>
                  {open ? '▲' : '▼'}
                </span>
              </div>
              {open && (
                <div
                  style={{
                    marginTop: '12px',
                    paddingTop: '12px',
                    borderTop: `1px solid ${border}`,
                  }}
                >
                  <div style={{ marginBottom: '10px' }}>
                    <div style={s.label}>What to do</div>
                    <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.7 }}>
                      {lesson.todo}
                    </p>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '10px',
                    }}
                  >
                    <div>
                      <div style={s.label}>Resource</div>
                      <p style={{ margin: 0, fontSize: '13px' }}>
                        {lesson.resource}
                      </p>
                    </div>
                    <div>
                      <div style={s.label}>Target</div>
                      <p style={{ margin: 0, fontSize: '13px' }}>
                        {lesson.target}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const tabs = [
    { id: 'today', label: 'Today' },
    { id: 'progress', label: 'Progress' },
    { id: 'schedule', label: 'Schedule' },
  ];

  return (
    <div style={s.app}>
      <nav style={s.nav}>
        <span style={s.logo}>☕ Java → Google</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {tabs.map((t) => (
            <button
              key={t.id}
              style={s.btn(tab === t.id)}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
          <button style={s.btn(false)} onClick={() => setDark(!dark)}>
            {dark ? '☀️' : '🌙'}
          </button>
          <button
            style={{ ...s.btn(false), color: '#c0392b' }}
            onClick={() => {
              setUser(null);
              save('user', null);
            }}
          >
            Out
          </button>
        </div>
      </nav>
      <div style={s.wrap}>
        {tab === 'today' && renderToday()}
        {tab === 'progress' && renderProgress()}
        {tab === 'schedule' && renderSchedule()}
      </div>
    </div>
  );
}
