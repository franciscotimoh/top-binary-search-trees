import createTree from "./BinarySearchTree.js";

const prettyPrint = (node, prefix = "", isLeft = true) => {
    if (node === null || node === undefined) {
        return;
    }

    prettyPrint(node.getRight(), `${prefix}${isLeft ? "│   " : "    "}`, false);
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.getData()}`);
    prettyPrint(node.getLeft(), `${prefix}${isLeft ? "    " : "│   "}`, true);
};

const tree = createTree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
prettyPrint(tree.getRoot());
console.log("=========================");

tree.insert(12);
tree.insert(7000);
tree.insert(0);
tree.insert(4);
tree.insert(5);

tree.deleteItem(324);

prettyPrint(tree.getRoot());
