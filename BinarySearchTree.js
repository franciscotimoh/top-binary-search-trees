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

    function levelOrderForEach(callback) {
        const queue = [root];

        while (queue.length > 0) {
            const node = queue.shift();
            if (node.getLeft() !== null) {
                queue.push(node.getLeft());
            }

            if (node.getRight() !== null) {
                queue.push(node.getRight());
            }

            callback(node.getData());
        }
    }

    function inOrderHelper(node, callback) {
        if (!node) {
            return;
        }

        inOrderHelper(node.getLeft(), callback);
        callback(node.getData());
        inOrderHelper(node.getRight(), callback);
    }

    function inOrderForEach(callback) {
        inOrderHelper(root, callback);
    }

    function preOrderHelper(node, callback) {
        if (!node) {
            return;
        }

        callback(node.getData());
        preOrderHelper(node.getLeft(), callback);
        preOrderHelper(node.getRight(), callback);
    }

    function preOrderForEach(callback) {
        preOrderHelper(root, callback);
    }

    function postOrderHelper(node, callback) {
        if (!node) {
            return;
        }

        postOrderHelper(node.getLeft(), callback);
        postOrderHelper(node.getRight(), callback);
        callback(node.getData());
    }

    function postOrderForEach(callback) {
        postOrderHelper(root, callback);
    }

    function heightHelper(node, height) {
        if (!node) {
            return height - 1;
        }

        const leftSubtreeHeight = heightHelper(node.getLeft(), height + 1);
        const rightSubtreeHeight = heightHelper(node.getRight(), height + 1);

        if (leftSubtreeHeight < rightSubtreeHeight) {
            return rightSubtreeHeight;
        } else {
            return leftSubtreeHeight;
        }
    }

    function heightFindNodeHelper(node, value) {
        if (!node) {
            return undefined;
        }

        if (value === node.getData()) {
            return heightHelper(node, 0);
        } else if (value < node.getData()) {
            return heightFindNodeHelper(node.getLeft(), value);
        } else {
            return heightFindNodeHelper(node.getRight(), value);
        }
    }

    function height(value) {
        return heightFindNodeHelper(root, value);
    }

    function depthHelper(node, depth, value) {
        if (!node) {
            return undefined;
        }

        if (value === node.getData()) {
            return depth;
        } else if (value < node.getData()) {
            return depthHelper(node.getLeft(), depth + 1, value);
        } else {
            return depthHelper(node.getRight(), depth + 1, value);
        }
    }

    function depth(value) {
        return depthHelper(root, 0, value);
    }

    function isBalancedHelper(node) {
        if (!node) {
            return 0;
        }

        const left = isBalancedHelper(node.getLeft());
        if (left === -1) {
            return -1;
        }

        const right = isBalancedHelper(node.getRight());
        if (right === -1) {
            return -1;
        }

        if (Math.abs(left - right) > 1) {
            return -1;
        }

        return 1 + Math.max(left, right);
    }

    function isBalanced() {
        return isBalancedHelper(root) !== -1;
    }

    function rebalance() {
        if (isBalanced()) {
            return;
        }

        const numbers = [];
        function treeToArray(node) {
            if (!node) {
                return;
            }

            treeToArray(node.getLeft());
            numbers.push(node.getData());
            treeToArray(node.getRight());
        }
        treeToArray(root);
        root = buildTree(numbers);
    }

    return {
        getRoot,
        includes,
        insert,
        deleteItem,
        levelOrderForEach,
        inOrderForEach,
        preOrderForEach,
        postOrderForEach,
        height,
        depth,
        isBalanced,
        rebalance,
    };
}

export default createTree;
