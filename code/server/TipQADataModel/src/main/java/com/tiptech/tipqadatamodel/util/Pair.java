// LINT_TAG F47330A98F7D31C2F3A0F1C55474EAFB79FBB05A5AD2A63D561CBF328D427CB9
package com.tiptech.tipqadatamodel.util;

import java.util.Objects;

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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Pair<?, ?>)) return false;
        Pair<?, ?> pair = (Pair<?, ?>) o;
        return Objects.equals(left, pair.left) &&
                Objects.equals(right, pair.right);
    }

    @Override
    public int hashCode() {
        return Objects.hash(left, right);
    }
}
