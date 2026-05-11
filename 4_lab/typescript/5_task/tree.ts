class TreeNode {
    value: number;
    left: TreeNode | null;
    right: TreeNode | null;

    constructor(value: number) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinaryTree {
    root: TreeNode | null = null;

    insert(value: number): void {
        if (this.root === null) {
            this.root = new TreeNode(value);
            return;
        }
        this.insertNode(this.root, value);
    }

    private insertNode(node: TreeNode, value: number): void {
        if (value < node.value) {
            if (node.left === null) {
                node.left = new TreeNode(value);
            } else {
                this.insertNode(node.left, value);
            }
        } else if (value > node.value) {
            if (node.right === null) {
                node.right = new TreeNode(value);
            } else {
                this.insertNode(node.right, value);
            }
        }
    }

    search(value: number): TreeNode | null {
        return this.searchNode(this.root, value);
    }

    private searchNode(node: TreeNode | null, value: number): TreeNode | null {
        if (node === null) return null;
        if (value === node.value) return node;
        if (value < node.value) return this.searchNode(node.left, value);
        return this.searchNode(node.right, value);
    }

    delete(value: number): void {
        this.root = this.deleteNode(this.root, value);
    }

    private deleteNode(node: TreeNode | null, value: number): TreeNode | null {
        if (node === null) return null;
        if (value < node.value) {
            node.left = this.deleteNode(node.left, value);
            return node;
        }
        if (value > node.value) {
            node.right = this.deleteNode(node.right, value);
            return node;
        }
        if (node.left === null) return node.right;
        if (node.right === null) return node.left;
        const minNode = this.findMin(node.right);
        node.value = minNode.value;
        node.right = this.deleteNode(node.right, minNode.value);
        return node;
    }

    private findMin(node: TreeNode): TreeNode {
        if (node.left === null) return node;
        return this.findMin(node.left);
    }

    modify(oldValue: number, newValue: number): void {
        this.delete(oldValue);
        this.insert(newValue);
    }

    height(): number {
        return this.heightNode(this.root);
    }

    private heightNode(node: TreeNode | null): number {
        if (node === null) return 0;
        const leftHeight = this.heightNode(node.left);
        const rightHeight = this.heightNode(node.right);
        return Math.max(leftHeight, rightHeight) + 1;
    }
}

const tree = new BinaryTree();
tree.insert(10);
tree.insert(5);
tree.insert(15);
tree.insert(3);
tree.insert(7);

console.log(tree.search(7));
console.log(tree.height());

tree.modify(5, 6);
console.log(tree.search(5));
console.log(tree.search(6));

tree.delete(15);
console.log(tree.search(15));
