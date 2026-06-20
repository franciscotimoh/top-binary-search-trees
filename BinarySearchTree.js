function createNode(val) {
    let data = val;
    let left = null;
    let right = null;

    function getData() {
        return data;
    }

    function setData(newVal) {
        data = newVal;
    }

    function getLeft() {
        return left;
    }

    function setLeft(node) {
        left = node;
    }

    function getRight() {
        return right;
    }

    function setRight(node) {
        right = node;
    }

    return { getData, setData, getLeft, setLeft, getRight, setRight };
}

function createTree(arr) {
    let root = buildTree(arr);

    function buildTreeHelper(numbers, start, end) {
        if (start > end) {
            return null;
        }

        const mid = Math.floor((start + end) / 2);
        const rootNode = createNode(numbers[mid]);

        rootNode.setLeft(buildTreeHelper(numbers, start, mid - 1));
        rootNode.setRight(buildTreeHelper(numbers, mid + 1, end));

        return rootNode;
    }

    // only takes in an array of numbers
    function buildTree(numbers) {
        const sortedUnique = [...new Set(numbers)].sort((a, b) => a - b);
        const result = buildTreeHelper(
            sortedUnique,
            0,
            sortedUnique.length - 1,
        );

        return result;
    }

    function getRoot() {
        return root;
    }

    function includesHelper(node, value) {
        if (!node) {
            return false;
        }

        if (value === node.getData()) {
            return true;
        } else if (value < node.getData()) {
            return includesHelper(node.getLeft(), value);
        } else {
            return includesHelper(node.getRight(), value);
        }
    }

    function includes(value) {
        return includesHelper(root, value);
    }

    function insertHelper(node, value) {
        if (value === node.getData()) {
            return;
        } else if (value < node.getData()) {
            if (!node.getLeft()) {
                node.setLeft(createNode(value));
                return;
            }

            insertHelper(node.getLeft(), value);
        } else {
            if (!node.getRight()) {
                node.setRight(createNode(value));
                return;
            }

            insertHelper(node.getRight(), value);
        }
    }

    function insert(value) {
        insertHelper(root, value);
    }

    function getSuccessor(curr) {
        node = curr.getRight();
        while (node !== null && node.getLeft() !== null) {
            node = node.getLeft();
        }

        return node;
    }

    function deleteItemHelper(node, value) {
        if (!node) {
            return node;
        }

        if (value < node.getData()) {
            node.setLeft(deleteItemHelper(node.getLeft(), value));
            return node;
        } else if (value > node.getData()) {
            node.setRight(deleteItemHelper(node.getRight(), value));
            return node;
        } else {
            // case 1 (no children)
            if (!node.getLeft() && !node.getRight()) {
                node = null;
                return node;
            }

            // case 2 (one child)
            if (!node.getLeft()) {
                node = node.getRight();
                return node;
            }

            if (!node.getRight()) {
                node = node.getLeft();
                return node;
            }

            // case 3 (two children)
            const successor = getSuccessor(node);
            node.setData(successor.getData());
            node.setRight(
                deleteItemHelper(node.getRight(), successor.getData()),
            );
        }

        return node;
    }

    function deleteItem(value) {
        deleteItemHelper(root, value);
    }

    return { getRoot, includes, insert, deleteItem };
}

export default createTree;
