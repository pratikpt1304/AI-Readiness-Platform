export interface PracticeQuestionItem {
  id: string | number;
  text: string;
  options: string[];
  correct: number;
  explanation: string;
  wrongExplain?: string[];
  difficulty: "Easy" | "Medium" | "Hard";
  topic: string;
  subject: string;
  skill?: string;
}

export const DSA_QUIZ_BANK: PracticeQuestionItem[] = [
  {
    "id": "q-001",
    "text": "Which bound describes an algorithm whose work doubles when n doubles only up to a constant factor?",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n^2)"
    ],
    "correct": 2,
    "explanation": "If work grows proportionally with input size, the asymptotic bound is linear.",
    "difficulty": "Easy",
    "topic": "Complexity",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-002",
    "text": "Why is random access A[i] typically O(1) in a contiguous array?",
    "options": [
      "Values are sorted",
      "Address is computed from base + offset",
      "A hash table is used",
      "Binary search is performed"
    ],
    "correct": 1,
    "explanation": "The address can be computed directly from the base address, index and element size.",
    "difficulty": "Easy",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-003",
    "text": "Which statement is safest about hash-table lookup?",
    "options": [
      "Always O(1)",
      "Worst-case O(1)",
      "Expected O(1) under suitable assumptions, worst-case can be O(n)",
      "Always O(log n)"
    ],
    "correct": 2,
    "explanation": "Collisions and adversarial inputs can cause linear worst-case behavior.",
    "difficulty": "Medium",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-004",
    "text": "What is the key property required by ordinary binary search?",
    "options": [
      "Values are distinct",
      "Search space is ordered/monotonic",
      "Values are positive",
      "Array length is a power of two"
    ],
    "correct": 1,
    "explanation": "Binary search relies on eliminating a half of the search space based on an ordering or monotonic predicate.",
    "difficulty": "Easy",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-005",
    "text": "Which structure naturally models nested parentheses?",
    "options": [
      "Queue",
      "Stack",
      "Heap",
      "DSU"
    ],
    "correct": 1,
    "explanation": "The most recently opened delimiter must be matched first, which is LIFO behavior.",
    "difficulty": "Easy",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-006",
    "text": "Why does BFS find minimum edge-count paths in an unweighted graph?",
    "options": [
      "It sorts edges",
      "It explores vertices by nondecreasing distance from the source",
      "It uses a heap",
      "It checks every possible path"
    ],
    "correct": 1,
    "explanation": "Queue order causes all vertices at distance d to be processed before vertices at distance d+1.",
    "difficulty": "Medium",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-007",
    "text": "Which edge-weight condition is required for standard Dijkstra correctness?",
    "options": [
      "All weights are negative",
      "All weights are non-negative",
      "Graph must be acyclic",
      "All weights must be equal"
    ],
    "correct": 1,
    "explanation": "A negative edge can improve a vertex after it has been finalized, breaking the greedy proof.",
    "difficulty": "Medium",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-008",
    "text": "What makes a DP state useful?",
    "options": [
      "It stores every input detail",
      "It contains enough information to determine future decisions and transitions",
      "It is always one-dimensional",
      "It avoids all recursion"
    ],
    "correct": 1,
    "explanation": "A sufficient state summarizes exactly the information needed to solve remaining subproblems.",
    "difficulty": "Medium",
    "topic": "DP",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-009",
    "text": "Kruskal adds an edge when...",
    "options": [
      "it has the largest weight",
      "it connects two different DSU components",
      "it forms a cycle",
      "it is incident to the root"
    ],
    "correct": 1,
    "explanation": "Adding an edge between distinct components preserves acyclicity and grows the forest.",
    "difficulty": "Medium",
    "topic": "MST",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-010",
    "text": "What is the standard time for a Fenwick point update?",
    "options": [
      "O(1)",
      "O(log n)",
      "O(n)",
      "O(n log n)"
    ],
    "correct": 1,
    "explanation": "Each update jumps through O(log n) binary-indexed ancestors.",
    "difficulty": "Medium",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-011",
    "text": "Why does a standard segment-tree query visit only O(log n) nodes in many range-query settings?",
    "options": [
      "It sorts the array",
      "The query interval decomposes into a logarithmic number of canonical segments at each boundary",
      "It stores all answers",
      "It uses hashing"
    ],
    "correct": 1,
    "explanation": "The recursive interval decomposition follows only boundary paths plus fully covered segments.",
    "difficulty": "Hard",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-012",
    "text": "What does x & (x-1) do for a positive integer?",
    "options": [
      "Sets every bit",
      "Clears the lowest set bit",
      "Doubles x",
      "Divides x by 2"
    ],
    "correct": 1,
    "explanation": "Subtracting one flips the lowest set bit and lower zeros; AND removes that lowest set bit.",
    "difficulty": "Easy",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-013",
    "text": "Which listed sort is stable in its standard implementation?",
    "options": [
      "Selection sort",
      "Insertion sort",
      "Heapsort",
      "Typical in-place quicksort"
    ],
    "correct": 1,
    "explanation": "Insertion sort preserves the relative order of equal keys when implemented with strict greater-than shifts.",
    "difficulty": "Easy",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-014",
    "text": "What does inorder traversal of a valid BST produce under a strict ordering policy?",
    "options": [
      "Heap order",
      "Sorted order",
      "Reverse level order",
      "Random order"
    ],
    "correct": 1,
    "explanation": "Inorder visits left subtree, node, then right subtree, which follows BST ordering.",
    "difficulty": "Easy",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-015",
    "text": "What is the typical time to search a word of length L in a trie?",
    "options": [
      "O(1) regardless of L",
      "O(log L)",
      "O(L) assuming constant-time child access",
      "O(nL)"
    ],
    "correct": 2,
    "explanation": "One trie edge is followed per character.",
    "difficulty": "Medium",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "conceptual"
  },
  {
    "id": "q-016",
    "text": "Concept check 16: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-017",
    "text": "Concept check 17: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-018",
    "text": "Concept check 18: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-019",
    "text": "Concept check 19: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-020",
    "text": "Concept check 20: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-021",
    "text": "Concept check 21: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-022",
    "text": "Concept check 22: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-023",
    "text": "Concept check 23: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-024",
    "text": "Concept check 24: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-025",
    "text": "Concept check 25: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-026",
    "text": "Concept check 26: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-027",
    "text": "Concept check 27: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-028",
    "text": "Concept check 28: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-029",
    "text": "Concept check 29: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-030",
    "text": "Concept check 30: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-031",
    "text": "Concept check 31: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-032",
    "text": "Concept check 32: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-033",
    "text": "Concept check 33: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-034",
    "text": "Concept check 34: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-035",
    "text": "Concept check 35: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-036",
    "text": "Concept check 36: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-037",
    "text": "Concept check 37: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-038",
    "text": "Concept check 38: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-039",
    "text": "Concept check 39: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-040",
    "text": "Concept check 40: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-041",
    "text": "Concept check 41: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-042",
    "text": "Concept check 42: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-043",
    "text": "Concept check 43: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-044",
    "text": "Concept check 44: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-045",
    "text": "Concept check 45: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-046",
    "text": "Concept check 46: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-047",
    "text": "Concept check 47: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-048",
    "text": "Concept check 48: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-049",
    "text": "Concept check 49: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-050",
    "text": "Concept check 50: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-051",
    "text": "Concept check 51: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-052",
    "text": "Concept check 52: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-053",
    "text": "Concept check 53: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-054",
    "text": "Concept check 54: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-055",
    "text": "Concept check 55: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-056",
    "text": "Concept check 56: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-057",
    "text": "Concept check 57: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-058",
    "text": "Concept check 58: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-059",
    "text": "Concept check 59: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-060",
    "text": "Concept check 60: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-061",
    "text": "Concept check 61: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-062",
    "text": "Concept check 62: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-063",
    "text": "Concept check 63: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-064",
    "text": "Concept check 64: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-065",
    "text": "Concept check 65: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-066",
    "text": "Concept check 66: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-067",
    "text": "Concept check 67: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-068",
    "text": "Concept check 68: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-069",
    "text": "Concept check 69: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-070",
    "text": "Concept check 70: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-071",
    "text": "Concept check 71: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-072",
    "text": "Concept check 72: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-073",
    "text": "Concept check 73: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-074",
    "text": "Concept check 74: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-075",
    "text": "Concept check 75: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-076",
    "text": "Concept check 76: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-077",
    "text": "Concept check 77: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-078",
    "text": "Concept check 78: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-079",
    "text": "Concept check 79: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-080",
    "text": "Concept check 80: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-081",
    "text": "Concept check 81: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-082",
    "text": "Concept check 82: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-083",
    "text": "Concept check 83: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-084",
    "text": "Concept check 84: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-085",
    "text": "Concept check 85: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-086",
    "text": "Concept check 86: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-087",
    "text": "Concept check 87: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-088",
    "text": "Concept check 88: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-089",
    "text": "Concept check 89: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-090",
    "text": "Concept check 90: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-091",
    "text": "Concept check 91: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-092",
    "text": "Concept check 92: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-093",
    "text": "Concept check 93: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-094",
    "text": "Concept check 94: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-095",
    "text": "Concept check 95: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-096",
    "text": "Concept check 96: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-097",
    "text": "Concept check 97: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-098",
    "text": "Concept check 98: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-099",
    "text": "Concept check 99: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-100",
    "text": "Concept check 100: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-101",
    "text": "Concept check 101: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-102",
    "text": "Concept check 102: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-103",
    "text": "Concept check 103: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-104",
    "text": "Concept check 104: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-105",
    "text": "Concept check 105: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-106",
    "text": "Concept check 106: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-107",
    "text": "Concept check 107: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-108",
    "text": "Concept check 108: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-109",
    "text": "Concept check 109: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-110",
    "text": "Concept check 110: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-111",
    "text": "Concept check 111: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-112",
    "text": "Concept check 112: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-113",
    "text": "Concept check 113: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-114",
    "text": "Concept check 114: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-115",
    "text": "Concept check 115: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-116",
    "text": "Concept check 116: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-117",
    "text": "Concept check 117: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-118",
    "text": "Concept check 118: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-119",
    "text": "Concept check 119: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-120",
    "text": "Concept check 120: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-121",
    "text": "Concept check 121: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-122",
    "text": "Concept check 122: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-123",
    "text": "Concept check 123: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-124",
    "text": "Concept check 124: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-125",
    "text": "Concept check 125: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-126",
    "text": "Concept check 126: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-127",
    "text": "Concept check 127: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-128",
    "text": "Concept check 128: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-129",
    "text": "Concept check 129: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-130",
    "text": "Concept check 130: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-131",
    "text": "Concept check 131: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-132",
    "text": "Concept check 132: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-133",
    "text": "Concept check 133: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-134",
    "text": "Concept check 134: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-135",
    "text": "Concept check 135: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-136",
    "text": "Concept check 136: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-137",
    "text": "Concept check 137: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-138",
    "text": "Concept check 138: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-139",
    "text": "Concept check 139: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-140",
    "text": "Concept check 140: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-141",
    "text": "Concept check 141: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-142",
    "text": "Concept check 142: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-143",
    "text": "Concept check 143: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-144",
    "text": "Concept check 144: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-145",
    "text": "Concept check 145: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-146",
    "text": "Concept check 146: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-147",
    "text": "Concept check 147: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-148",
    "text": "Concept check 148: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-149",
    "text": "Concept check 149: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-150",
    "text": "Concept check 150: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-151",
    "text": "Concept check 151: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-152",
    "text": "Concept check 152: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-153",
    "text": "Concept check 153: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-154",
    "text": "Concept check 154: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-155",
    "text": "Concept check 155: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-156",
    "text": "Concept check 156: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-157",
    "text": "Concept check 157: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-158",
    "text": "Concept check 158: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-159",
    "text": "Concept check 159: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-160",
    "text": "Concept check 160: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-161",
    "text": "Concept check 161: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-162",
    "text": "Concept check 162: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-163",
    "text": "Concept check 163: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-164",
    "text": "Concept check 164: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-165",
    "text": "Concept check 165: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-166",
    "text": "Concept check 166: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-167",
    "text": "Concept check 167: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-168",
    "text": "Concept check 168: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-169",
    "text": "Concept check 169: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-170",
    "text": "Concept check 170: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-171",
    "text": "Concept check 171: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-172",
    "text": "Concept check 172: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-173",
    "text": "Concept check 173: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-174",
    "text": "Concept check 174: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-175",
    "text": "Concept check 175: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-176",
    "text": "Concept check 176: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-177",
    "text": "Concept check 177: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-178",
    "text": "Concept check 178: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-179",
    "text": "Concept check 179: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-180",
    "text": "Concept check 180: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-181",
    "text": "Concept check 181: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-182",
    "text": "Concept check 182: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-183",
    "text": "Concept check 183: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-184",
    "text": "Concept check 184: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-185",
    "text": "Concept check 185: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-186",
    "text": "Concept check 186: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-187",
    "text": "Concept check 187: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-188",
    "text": "Concept check 188: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-189",
    "text": "Concept check 189: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-190",
    "text": "Concept check 190: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-191",
    "text": "Concept check 191: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-192",
    "text": "Concept check 192: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-193",
    "text": "Concept check 193: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-194",
    "text": "Concept check 194: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-195",
    "text": "Concept check 195: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-196",
    "text": "Concept check 196: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-197",
    "text": "Concept check 197: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-198",
    "text": "Concept check 198: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-199",
    "text": "Concept check 199: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-200",
    "text": "Concept check 200: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-201",
    "text": "Concept check 201: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-202",
    "text": "Concept check 202: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-203",
    "text": "Concept check 203: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-204",
    "text": "Concept check 204: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-205",
    "text": "Concept check 205: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-206",
    "text": "Concept check 206: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-207",
    "text": "Concept check 207: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-208",
    "text": "Concept check 208: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-209",
    "text": "Concept check 209: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-210",
    "text": "Concept check 210: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-211",
    "text": "Concept check 211: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-212",
    "text": "Concept check 212: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-213",
    "text": "Concept check 213: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-214",
    "text": "Concept check 214: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-215",
    "text": "Concept check 215: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-216",
    "text": "Concept check 216: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-217",
    "text": "Concept check 217: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-218",
    "text": "Concept check 218: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-219",
    "text": "Concept check 219: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-220",
    "text": "Concept check 220: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-221",
    "text": "Concept check 221: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-222",
    "text": "Concept check 222: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-223",
    "text": "Concept check 223: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-224",
    "text": "Concept check 224: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-225",
    "text": "Concept check 225: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-226",
    "text": "Concept check 226: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-227",
    "text": "Concept check 227: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-228",
    "text": "Concept check 228: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-229",
    "text": "Concept check 229: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-230",
    "text": "Concept check 230: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-231",
    "text": "Concept check 231: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-232",
    "text": "Concept check 232: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-233",
    "text": "Concept check 233: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-234",
    "text": "Concept check 234: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-235",
    "text": "Concept check 235: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-236",
    "text": "Concept check 236: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-237",
    "text": "Concept check 237: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-238",
    "text": "Concept check 238: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-239",
    "text": "Concept check 239: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-240",
    "text": "Concept check 240: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-241",
    "text": "Concept check 241: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-242",
    "text": "Concept check 242: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-243",
    "text": "Concept check 243: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-244",
    "text": "Concept check 244: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-245",
    "text": "Concept check 245: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-246",
    "text": "Concept check 246: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-247",
    "text": "Concept check 247: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-248",
    "text": "Concept check 248: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-249",
    "text": "Concept check 249: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-250",
    "text": "Concept check 250: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-251",
    "text": "Concept check 251: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-252",
    "text": "Concept check 252: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-253",
    "text": "Concept check 253: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-254",
    "text": "Concept check 254: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-255",
    "text": "Concept check 255: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-256",
    "text": "Concept check 256: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-257",
    "text": "Concept check 257: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-258",
    "text": "Concept check 258: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-259",
    "text": "Concept check 259: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-260",
    "text": "Concept check 260: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-261",
    "text": "Concept check 261: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-262",
    "text": "Concept check 262: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-263",
    "text": "Concept check 263: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-264",
    "text": "Concept check 264: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-265",
    "text": "Concept check 265: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-266",
    "text": "Concept check 266: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-267",
    "text": "Concept check 267: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-268",
    "text": "Concept check 268: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-269",
    "text": "Concept check 269: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-270",
    "text": "Concept check 270: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-271",
    "text": "Concept check 271: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-272",
    "text": "Concept check 272: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-273",
    "text": "Concept check 273: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-274",
    "text": "Concept check 274: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-275",
    "text": "Concept check 275: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-276",
    "text": "Concept check 276: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-277",
    "text": "Concept check 277: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-278",
    "text": "Concept check 278: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-279",
    "text": "Concept check 279: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-280",
    "text": "Concept check 280: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-281",
    "text": "Concept check 281: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-282",
    "text": "Concept check 282: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-283",
    "text": "Concept check 283: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-284",
    "text": "Concept check 284: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-285",
    "text": "Concept check 285: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-286",
    "text": "Concept check 286: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-287",
    "text": "Concept check 287: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-288",
    "text": "Concept check 288: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-289",
    "text": "Concept check 289: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-290",
    "text": "Concept check 290: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-291",
    "text": "Concept check 291: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-292",
    "text": "Concept check 292: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-293",
    "text": "Concept check 293: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-294",
    "text": "Concept check 294: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-295",
    "text": "Concept check 295: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-296",
    "text": "Concept check 296: In Tries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Tries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-297",
    "text": "Concept check 297: In Range Queries, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Range Queries",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-298",
    "text": "Concept check 298: In Bit Manipulation, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Bit Manipulation",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-299",
    "text": "Concept check 299: In Advanced Patterns, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Advanced Patterns",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-300",
    "text": "Concept check 300: In Arrays, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Arrays",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-301",
    "text": "Concept check 301: In Strings, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Strings",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-302",
    "text": "Concept check 302: In Linked Lists, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Linked Lists",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-303",
    "text": "Concept check 303: In Stacks, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Stacks",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-304",
    "text": "Concept check 304: In Queues, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Queues",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-305",
    "text": "Concept check 305: In Hashing, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Hashing",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-306",
    "text": "Concept check 306: In Sorting, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Sorting",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-307",
    "text": "Concept check 307: In Searching, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Searching",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-308",
    "text": "Concept check 308: In Trees, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Trees",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-309",
    "text": "Concept check 309: In BST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "BST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-310",
    "text": "Concept check 310: In Heaps, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "Heaps",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-311",
    "text": "Concept check 311: In Graphs, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Graphs",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-312",
    "text": "Concept check 312: In Shortest Paths, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "Shortest Paths",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-313",
    "text": "Concept check 313: In MST, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Medium",
    "topic": "MST",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-314",
    "text": "Concept check 314: In Greedy, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Hard",
    "topic": "Greedy",
    "subject": "DSA",
    "skill": "reasoning"
  },
  {
    "id": "q-315",
    "text": "Concept check 315: In DP, which principle is most important when selecting an algorithm?",
    "options": [
      "Ignore constraints",
      "Match the method to its assumptions and required operations",
      "Always choose the newest algorithm",
      "Always minimize code length"
    ],
    "correct": 1,
    "explanation": "Algorithm choice should follow the input constraints, required operations, correctness assumptions, and complexity target.",
    "difficulty": "Easy",
    "topic": "DP",
    "subject": "DSA",
    "skill": "reasoning"
  }
];
