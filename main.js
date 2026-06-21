import createTree from "./BinarySearchTree.js";

const prettyPrint = (node, prefix = "", isLeft = true) => {
    if (node === null || node === undefined) {
        return;
    }

    prettyPrint(node.getRight(), `${prefix}${isLeft ? "│   " : "    "}`, false);
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.getData()}`);
    prettyPrint(node.getLeft(), `${prefix}${isLeft ? "    " : "│   "}`, true);
};

const uniqueArray = [];

while (uniqueArray.length < 7) {
    const num = Math.floor(Math.random() * 100) + 1;
    if (!uniqueArray.includes(num)) {
        uniqueArray.push(num);
    }
}

const tree = createTree(uniqueArray);
console.log(`isBalanced check (should be true): ${tree.isBalanced()}`);
prettyPrint(tree.getRoot());

console.log("LEVEL ORDER:");
tree.levelOrderForEach(console.log);
console.log("PRE ORDER");
tree.preOrderForEach(console.log);
console.log("POST ORDER");
tree.postOrderForEach(console.log);
console.log("IN ORDER");
tree.inOrderForEach(console.log);

tree.insert(101);
tree.insert(102);
tree.insert(103);
tree.insert(104);
tree.insert(105);
tree.insert(106);
tree.insert(107);
tree.insert(108);

prettyPrint(tree.getRoot());
console.log(`isBalanced check (should be false): ${tree.isBalanced()}`);
tree.rebalance();
prettyPrint(tree.getRoot());
console.log(`isBalanced check (should be true): ${tree.isBalanced()}`);

console.log("LEVEL ORDER:");
tree.levelOrderForEach(console.log);
console.log("PRE ORDER");
tree.preOrderForEach(console.log);
console.log("POST ORDER");
tree.postOrderForEach(console.log);
console.log("IN ORDER");
tree.inOrderForEach(console.log);
