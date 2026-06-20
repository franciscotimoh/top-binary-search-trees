import createTree from "./BinarySearchTree";

describe("BST", () => {
    let tree;

    beforeEach(() => {
        tree = createTree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
    });

    test("includes 3 returns true", () => {
        expect(tree.includes(3)).toEqual(true);
    });

    test("includes 2 returns false", () => {
        expect(tree.includes(2)).toEqual(false);
    });
});
