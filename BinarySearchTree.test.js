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

    test("height of 8 returns 3", () => {
        expect(tree.height(8)).toEqual(3);
    });

    test("height of 6345 returns 0", () => {
        expect(tree.height(6345)).toEqual(0);
    });

    test("height of 69 returns undefined", () => {
        expect(tree.height(69)).toEqual(undefined);
    });

    test("depth of 4 returns 1", () => {
        expect(tree.depth(4)).toEqual(1);
    });

    test("depth of 6345 returns 3", () => {
        expect(tree.depth(6345)).toEqual(3);
    });

    test("depth of 69 returns undefined", () => {
        expect(tree.depth(69)).toEqual(undefined);
    });

    test("is balanced is true", () => {
        expect(tree.isBalanced()).toEqual(true);
    });
});
