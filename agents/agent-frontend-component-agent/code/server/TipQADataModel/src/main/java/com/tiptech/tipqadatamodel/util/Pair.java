// LINT_TAG F47330A98F7D31C2F3A0F1C55474EAFB79FBB05A5AD2A63D561CBF328D427CB9
package com.tiptech.tipqadatamodel.util;

public class Pair<L, R> {
    private L left;
    private R right;

    public Pair() {

    }

    public Pair(L a, R b) {
        left = a;
        right = b;
    }

    public L getLeft() {
        return left;
    }

    public R getRight() {
        return right;
    }
}
