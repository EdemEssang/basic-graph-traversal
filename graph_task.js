class Graph {
    constructor(directed = false) {
        this.directed = directed;
        this.adjacencyList = new Map();
    }

    // Add a vertex to the graph
    addVertex(vertex) {
        if (!this.adjacencyList.has(vertex)) {
            this.adjacencyList.set(vertex, []);
        }
    }

    // Add an edge between two vertices
    addEdge(vertex1, vertex2) {
        // Add vertices if they don't exist
        this.addVertex(vertex1);
        this.addVertex(vertex2);
        
        // Add edge from vertex1 to vertex2
        this.adjacencyList.get(vertex1).push(vertex2);
        
        // If undirected, add edge from vertex2 to vertex1
        if (!this.directed) {
            this.adjacencyList.get(vertex2).push(vertex1);
        }
    }

    // Remove an edge between two vertices
    removeEdge(vertex1, vertex2) {
        // Remove edge from vertex1 to vertex2
        if (this.adjacencyList.has(vertex1)) {
            const index1 = this.adjacencyList.get(vertex1).indexOf(vertex2);
            if (index1 !== -1) {
                this.adjacencyList.get(vertex1).splice(index1, 1);
            }
        }
        
        // If undirected, remove edge from vertex2 to vertex1
        if (!this.directed && this.adjacencyList.has(vertex2)) {
            const index2 = this.adjacencyList.get(vertex2).indexOf(vertex1);
            if (index2 !== -1) {
                this.adjacencyList.get(vertex2).splice(index2, 1);
            }
        }
    }

    // Check if an edge exists between two vertices
    hasEdge(vertex1, vertex2) {
        if (!this.adjacencyList.has(vertex1)) return false;
        return this.adjacencyList.get(vertex1).includes(vertex2);
    }

    // Remove a vertex and all its edges
    removeVertex(vertex) {
        if (!this.adjacencyList.has(vertex)) return;
        
        // Remove all edges pointing to this vertex
        for (let [key, neighbors] of this.adjacencyList) {
            const index = neighbors.indexOf(vertex);
            if (index !== -1) {
                neighbors.splice(index, 1);
            }
        }
        
        // Delete the vertex itself
        this.adjacencyList.delete(vertex);
    }

    // Get all neighbors of a vertex
    getNeighbors(vertex) {
        return this.adjacencyList.has(vertex) ? this.adjacencyList.get(vertex) : [];
    }

    // Get all vertices in the graph
    getVertices() {
        return Array.from(this.adjacencyList.keys());
    }

    // Get the degree of a vertex
    getDegree(vertex) {
        return this.adjacencyList.has(vertex) ? this.adjacencyList.get(vertex).length : 0;
    }

    // Depth-First Search (DFS) - Recursive
    dfs(startVertex) {
        if (!this.adjacencyList.has(startVertex)) {
            console.log(`Vertex ${startVertex} not found!`);
            return [];
        }
        
        const visited = new Set();
        const result = [];
        
        const dfsHelper = (vertex) => {
            visited.add(vertex);
            result.push(vertex);
            
            const neighbors = this.adjacencyList.get(vertex);
            for (const neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    dfsHelper(neighbor);
                }
            }
        };
        
        dfsHelper(startVertex);
        return result;
    }

    // Depth-First Search (DFS) - Iterative using Stack
    dfsIterative(startVertex) {
        if (!this.adjacencyList.has(startVertex)) {
            console.log(`Vertex ${startVertex} not found!`);
            return [];
        }
        
        const visited = new Set();
        const stack = [startVertex];
        const result = [];
        
        while (stack.length > 0) {
            const vertex = stack.pop();
            
            if (!visited.has(vertex)) {
                visited.add(vertex);
                result.push(vertex);
                
                const neighbors = this.adjacencyList.get(vertex);
                // Add neighbors to stack in reverse order for consistent output
                for (let i = neighbors.length - 1; i >= 0; i--) {
                    if (!visited.has(neighbors[i])) {
                        stack.push(neighbors[i]);
                    }
                }
            }
        }
        
        return result;
    }

    // Breadth-First Search (BFS) - using Queue
    bfs(startVertex) {
        if (!this.adjacencyList.has(startVertex)) {
            console.log(`Vertex ${startVertex} not found!`);
            return [];
        }
        
        const visited = new Set();
        const queue = [startVertex];
        const result = [];
        
        visited.add(startVertex);
        
        while (queue.length > 0) {
            const vertex = queue.shift();
            result.push(vertex);
            
            const neighbors = this.adjacencyList.get(vertex);
            for (const neighbor of neighbors) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }
        
        return result;
    }

    // Check if there's a path between two vertices using BFS
    hasPath(startVertex, endVertex) {
        if (startVertex === endVertex) return true;
        
        const visited = new Set();
        const queue = [startVertex];
        visited.add(startVertex);
        
        while (queue.length > 0) {
            const vertex = queue.shift();
            const neighbors = this.adjacencyList.get(vertex);
            
            for (const neighbor of neighbors) {
                if (neighbor === endVertex) return true;
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }
        
        return false;
    }

    // Print the graph in a readable format
    printGraph() {
        console.log("\n" + "=".repeat(50));
        console.log(`GRAPH (${this.directed ? 'Directed' : 'Undirected'}):`);
        console.log("=".repeat(50));
        
        if (this.adjacencyList.size === 0) {
            console.log("Graph is empty");
            return;
        }
        
        for (let [vertex, neighbors] of this.adjacencyList) {
            console.log(`${vertex} → [${neighbors.join(', ')}]`);
        }
        console.log("=".repeat(50));
    }

    // Helper method to print traversal results
    printTraversal(algorithmName, result) {
        console.log(`\n${algorithmName}: ${result.join(' → ')}`);
    }
}

// ==================== TESTING ====================

console.log("=".repeat(60));
console.log("GRAPH IMPLEMENTATION TESTING");
console.log("=".repeat(60));

// TEST 1: Undirected Graph
console.log("\n📊 TEST 1: Undirected Graph");
console.log("-".repeat(40));

const undirectedGraph = new Graph(false);

// Adding edges (automatically creates vertices)
undirectedGraph.addEdge('A', 'B');
undirectedGraph.addEdge('A', 'C');
undirectedGraph.addEdge('B', 'D');
undirectedGraph.addEdge('C', 'D');
undirectedGraph.addEdge('C', 'E');
undirectedGraph.addEdge('D', 'E');

undirectedGraph.printGraph();

// Test hasEdge method
console.log("\nEdge Checks:");
console.log(`Edge A-B exists: ${undirectedGraph.hasEdge('A', 'B')}`); // true
console.log(`Edge A-D exists: ${undirectedGraph.hasEdge('A', 'D')}`); // false
console.log(`Edge D-E exists: ${undirectedGraph.hasEdge('D', 'E')}`); // true

// Test getDegree method
console.log(`\nDegree of vertex 'C': ${undirectedGraph.getDegree('C')}`); // 3

// Test getNeighbors method
console.log(`Neighbors of 'A': [${undirectedGraph.getNeighbors('A').join(', ')}]`); // B, C

// DFS and BFS Traversals from 'A'
console.log("\n🔍 Traversals starting from 'A':");
const dfsResult = undirectedGraph.dfs('A');
undirectedGraph.printTraversal("DFS (Recursive)", dfsResult);

const dfsIterResult = undirectedGraph.dfsIterative('A');
undirectedGraph.printTraversal("DFS (Iterative)", dfsIterResult);

const bfsResult = undirectedGraph.bfs('A');
undirectedGraph.printTraversal("BFS", bfsResult);

// TEST 2: Directed Graph
console.log("\n\n📊 TEST 2: Directed Graph");
console.log("-".repeat(40));

const directedGraph = new Graph(true);

directedGraph.addEdge('A', 'B');
directedGraph.addEdge('A', 'C');
directedGraph.addEdge('B', 'D');
directedGraph.addEdge('C', 'D');
directedGraph.addEdge('D', 'A');  // Creates a cycle
directedGraph.addEdge('E', 'C');

directedGraph.printGraph();

console.log("\nEdge Checks:");
console.log(`Edge A→B exists: ${directedGraph.hasEdge('A', 'B')}`); // true
console.log(`Edge B→A exists: ${directedGraph.hasEdge('B', 'A')}`); // false
console.log(`Edge D→A exists: ${directedGraph.hasEdge('D', 'A')}`); // true

console.log(`\nOut-degree of 'D': ${directedGraph.getDegree('D')}`); // 1

console.log("\n🔍 Traversals starting from 'A':");
const dfsResultDir = directedGraph.dfs('A');
directedGraph.printTraversal("DFS", dfsResultDir);

const bfsResultDir = directedGraph.bfs('A');
directedGraph.printTraversal("BFS", bfsResultDir);

console.log("\n🔍 Traversals starting from 'E':");
const dfsResultE = directedGraph.dfs('E');
directedGraph.printTraversal("DFS from E", dfsResultE);

// TEST 3: Remove Operations
console.log("\n\n📊 TEST 3: Remove Operations");
console.log("-".repeat(40));

const testGraph = new Graph(false);
testGraph.addEdge('X', 'Y');
testGraph.addEdge('Y', 'Z');
testGraph.addEdge('X', 'Z');
testGraph.addEdge('Z', 'W');

console.log("Original Graph:");
testGraph.printGraph();

console.log("\nAfter removing edge X-Y:");
testGraph.removeEdge('X', 'Y');
testGraph.printGraph();

console.log("\nAfter removing vertex Z:");
testGraph.removeVertex('Z');
testGraph.printGraph();

// TEST 4: Disconnected Graph
console.log("\n\n📊 TEST 4: Disconnected Graph");
console.log("-".repeat(40));

const disconnectedGraph = new Graph(false);
disconnectedGraph.addEdge('A', 'B');
disconnectedGraph.addEdge('A', 'C');
disconnectedGraph.addEdge('D', 'E');  // Separate component
disconnectedGraph.addEdge('E', 'F');  // Separate component

disconnectedGraph.printGraph();

console.log("\n🔍 Traversals starting from 'A' (Component 1):");
const dfsDisc = disconnectedGraph.dfs('A');
disconnectedGraph.printTraversal("DFS", dfsDisc);
const bfsDisc = disconnectedGraph.bfs('A');
disconnectedGraph.printTraversal("BFS", bfsDisc);

console.log("\n🔍 Traversals starting from 'D' (Component 2):");
const dfsDiscD = disconnectedGraph.dfs('D');
disconnectedGraph.printTraversal("DFS", dfsDiscD);

// TEST 5: Path Finding
console.log("\n\n📊 TEST 5: Path Finding");
console.log("-".repeat(40));

const pathGraph = new Graph(false);
pathGraph.addEdge('A', 'B');
pathGraph.addEdge('B', 'C');
pathGraph.addEdge('C', 'D');
pathGraph.addEdge('E', 'F');

pathGraph.printGraph();

console.log("\nPath Checks:");
console.log(`Path between A and D: ${pathGraph.hasPath('A', 'D')}`); // true
console.log(`Path between A and E: ${pathGraph.hasPath('A', 'E')}`); // false
console.log(`Path between E and F: ${pathGraph.hasPath('E', 'F')}`); // true

// TEST 6: Large Graph (7 vertices)
console.log("\n\n📊 TEST 6: Larger Graph (7 vertices)");
console.log("-".repeat(40));

const largeGraph = new Graph(false);
largeGraph.addEdge(1, 2);
largeGraph.addEdge(1, 3);
largeGraph.addEdge(2, 4);
largeGraph.addEdge(2, 5);
largeGraph.addEdge(3, 6);
largeGraph.addEdge(3, 7);
largeGraph.addEdge(4, 5);
largeGraph.addEdge(6, 7);

largeGraph.printGraph();

console.log("\n🔍 Traversals starting from vertex 1:");
const dfsLarge = largeGraph.dfs(1);
largeGraph.printTraversal("DFS", dfsLarge);
const bfsLarge = largeGraph.bfs(1);
largeGraph.printTraversal("BFS", bfsLarge);

// Summary
console.log("\n" + "=".repeat(60));
console.log("✅ ALL TESTS COMPLETED SUCCESSFULLY");
console.log("=".repeat(60));

console.log("\n📝 FEATURES DEMONSTRATED:");
console.log("✓ Graph implementation with adjacency list");
console.log("✓ Support for both directed and undirected graphs");
console.log("✓ Add/remove vertices and edges");
console.log("✓ Edge existence checking (hasEdge)");
console.log("✓ DFS (recursive and iterative) traversal");
console.log("✓ BFS traversal");
console.log("✓ Path finding between vertices");
console.log("✓ Works with disconnected graphs");
console.log("✓ Vertex degree and neighbor queries");