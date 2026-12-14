import type { WorkspaceState } from "./types";

/**
 * Demonstration workspace.
 *
 * Every record here is sample content used to show how Academic AI behaves once
 * a student adds their own subjects. The interface labels it as demonstration
 * data, and "Reset demo data" in Settings restores exactly this snapshot.
 */
export const DEMO_WORKSPACE_NAME = "Semester 5 · Computer Science";

function hoursAgo(hours: number, now: number): string {
  return new Date(now - hours * 60 * 60 * 1000).toISOString();
}

export function createDemoState(now = Date.now()): WorkspaceState {
  return {
    version: 1,
    settings: {
      displayName: "Aarav Sharma",
      institution: "National Institute of Technology",
      programme: "B.Tech · Computer Science",
      semester: "Semester 5",
    },
    subjects: [
      {
        id: "sub_dsa",
        name: "Data Structures & Algorithms",
        code: "CS-301",
        semester: "Semester 5",
        description:
          "Core data structures, algorithm analysis and problem-solving patterns used across the degree.",
        color: "indigo",
        createdAt: hoursAgo(720, now),
        updatedAt: hoursAgo(48, now),
        lastAccessedAt: hoursAgo(2, now),
        units: [
          {
            id: "unit_dsa_1",
            title: "Unit 1 · Complexity & Arrays",
            description: "Asymptotic notation, amortised analysis, dynamic arrays.",
          },
          {
            id: "unit_dsa_2",
            title: "Unit 2 · Linked Structures",
            description: "Singly and doubly linked lists, stacks, queues, deques.",
          },
          {
            id: "unit_dsa_3",
            title: "Unit 3 · Trees & Heaps",
            description: "Binary trees, BSTs, AVL rotations, priority queues.",
          },
          {
            id: "unit_dsa_4",
            title: "Unit 4 · Graphs",
            description: "Representations, BFS/DFS, shortest paths, spanning trees.",
          },
          {
            id: "unit_dsa_5",
            title: "Unit 5 · Algorithm Design",
            description: "Divide and conquer, greedy strategies, dynamic programming.",
          },
        ],
      },
      {
        id: "sub_os",
        name: "Operating Systems",
        code: "CS-302",
        semester: "Semester 5",
        description:
          "Processes, scheduling, memory management and file systems with practical lab work.",
        color: "teal",
        createdAt: hoursAgo(700, now),
        updatedAt: hoursAgo(96, now),
        lastAccessedAt: hoursAgo(20, now),
        units: [
          {
            id: "unit_os_1",
            title: "Unit 1 · Processes & Threads",
            description: "Process states, context switching, IPC primitives.",
          },
          {
            id: "unit_os_2",
            title: "Unit 2 · CPU Scheduling",
            description: "FCFS, SJF, priority and round-robin scheduling.",
          },
          {
            id: "unit_os_3",
            title: "Unit 3 · Memory Management",
            description: "Paging, segmentation, replacement policies, thrashing.",
          },
          {
            id: "unit_os_4",
            title: "Unit 4 · File Systems & I/O",
            description: "Directory structures, allocation methods, disk scheduling.",
          },
        ],
      },
      {
        id: "sub_dbms",
        name: "Database Management Systems",
        code: "CS-303",
        semester: "Semester 5",
        description:
          "Relational modelling, SQL, normalisation and transaction management.",
        color: "amber",
        createdAt: hoursAgo(680, now),
        updatedAt: hoursAgo(24, now),
        lastAccessedAt: hoursAgo(72, now),
        units: [
          {
            id: "unit_dbms_1",
            title: "Unit 1 · Relational Model",
            description: "Entities, relationships, keys and integrity constraints.",
          },
          {
            id: "unit_dbms_2",
            title: "Unit 2 · SQL & Query Design",
            description: "Joins, aggregation, subqueries, views and triggers.",
          },
          {
            id: "unit_dbms_3",
            title: "Unit 3 · Normalisation",
            description: "Functional dependencies, 2NF through BCNF, decomposition.",
          },
          {
            id: "unit_dbms_4",
            title: "Unit 4 · Transactions & Concurrency",
            description: "ACID properties, locking, isolation levels, recovery.",
          },
        ],
      },
      {
        id: "sub_dm",
        name: "Discrete Mathematics",
        code: "MA-305",
        semester: "Semester 5",
        description:
          "Logic, combinatorics and graph theory foundations for computer science.",
        color: "violet",
        createdAt: hoursAgo(48, now),
        updatedAt: hoursAgo(48, now),
        lastAccessedAt: hoursAgo(144, now),
        units: [
          {
            id: "unit_dm_1",
            title: "Unit 1 · Logic & Proofs",
            description: "Propositional logic, predicates, proof techniques.",
          },
          {
            id: "unit_dm_2",
            title: "Unit 2 · Combinatorics",
            description: "Counting principles, permutations, recurrences.",
          },
          {
            id: "unit_dm_3",
            title: "Unit 3 · Relations & Functions",
            description: "Equivalence relations, partial orders, mappings.",
          },
          {
            id: "unit_dm_4",
            title: "Unit 4 · Graph Theory",
            description: "Connectivity, colouring, Euler and Hamiltonian paths.",
          },
        ],
      },
    ],
    documents: [
      {
        id: "doc_1",
        title: "Lecture 12 — Dynamic Programming",
        fileName: "dsa-lecture-12-dp.pdf",
        subjectId: "sub_dsa",
        kind: "lecture-notes",
        pages: 24,
        sizeKb: 1840,
        addedAt: hoursAgo(30, now),
      },
      {
        id: "doc_2",
        title: "Graph Algorithms Cheat Sheet",
        fileName: "dsa-graphs-cheatsheet.pdf",
        subjectId: "sub_dsa",
        kind: "reference",
        pages: 6,
        sizeKb: 420,
        addedAt: hoursAgo(120, now),
      },
      {
        id: "doc_3",
        title: "Assignment 3 — Heaps & Priority Queues",
        fileName: "dsa-assignment-3.pdf",
        subjectId: "sub_dsa",
        kind: "assignment",
        pages: 3,
        sizeKb: 260,
        addedAt: hoursAgo(200, now),
      },
      {
        id: "doc_4",
        title: "Mid-Semester Paper (2024)",
        fileName: "dsa-midsem-2024.pdf",
        subjectId: "sub_dsa",
        kind: "past-paper",
        pages: 4,
        sizeKb: 380,
        addedAt: hoursAgo(400, now),
      },
      {
        id: "doc_5",
        title: "Lecture 07 — CPU Scheduling",
        fileName: "os-lecture-07-scheduling.pdf",
        subjectId: "sub_os",
        kind: "lecture-notes",
        pages: 31,
        sizeKb: 2260,
        addedAt: hoursAgo(9, now),
      },
      {
        id: "doc_6",
        title: "Lab Record — Process Synchronisation",
        fileName: "os-lab-record-04.pdf",
        subjectId: "sub_os",
        kind: "lab-record",
        pages: 18,
        sizeKb: 3120,
        addedAt: hoursAgo(150, now),
      },
      {
        id: "doc_7",
        title: "Memory Management Summary",
        fileName: "os-memory-summary.pdf",
        subjectId: "sub_os",
        kind: "reference",
        pages: 9,
        sizeKb: 640,
        addedAt: hoursAgo(300, now),
      },
      {
        id: "doc_8",
        title: "Unit 3 — Normalisation Worked Examples",
        fileName: "dbms-unit3-normalisation.pdf",
        subjectId: "sub_dbms",
        kind: "lecture-notes",
        pages: 22,
        sizeKb: 1580,
        addedAt: hoursAgo(60, now),
      },
      {
        id: "doc_9",
        title: "SQL Practice Set",
        fileName: "dbms-sql-practice.pdf",
        subjectId: "sub_dbms",
        kind: "assignment",
        pages: 5,
        sizeKb: 310,
        addedAt: hoursAgo(220, now),
      },
      {
        id: "doc_10",
        title: "Transactions & Isolation Levels",
        fileName: "dbms-transactions.pdf",
        subjectId: "sub_dbms",
        kind: "lecture-notes",
        pages: 16,
        sizeKb: 1120,
        addedAt: hoursAgo(340, now),
      },
      {
        id: "doc_11",
        title: "Unit 3 Problem Set",
        fileName: "dm-unit3-problems.pdf",
        subjectId: "sub_dm",
        kind: "assignment",
        pages: 4,
        sizeKb: 240,
        addedAt: hoursAgo(72, now),
      },
      {
        id: "doc_12",
        title: "Graph Theory Reference Notes",
        fileName: "dm-graph-theory.pdf",
        subjectId: "sub_dm",
        kind: "reference",
        pages: 12,
        sizeKb: 880,
        addedAt: hoursAgo(180, now),
      },
    ],
    activity: [
      {
        id: "act_1",
        kind: "subject-opened",
        message: "Opened Data Structures & Algorithms",
        subjectId: "sub_dsa",
        at: hoursAgo(2, now),
      },
      {
        id: "act_2",
        kind: "document-added",
        message: "Added “Lecture 07 — CPU Scheduling” to Operating Systems",
        subjectId: "sub_os",
        at: hoursAgo(9, now),
      },
      {
        id: "act_3",
        kind: "subject-updated",
        message: "Updated Database Management Systems",
        subjectId: "sub_dbms",
        at: hoursAgo(24, now),
      },
      {
        id: "act_4",
        kind: "subject-created",
        message: "Created Discrete Mathematics",
        subjectId: "sub_dm",
        at: hoursAgo(48, now),
      },
      {
        id: "act_5",
        kind: "document-added",
        message: "Added “Unit 3 Problem Set” to Discrete Mathematics",
        subjectId: "sub_dm",
        at: hoursAgo(72, now),
      },
      {
        id: "act_6",
        kind: "subject-opened",
        message: "Opened Operating Systems",
        subjectId: "sub_os",
        at: hoursAgo(96, now),
      },
    ],
  };
}
