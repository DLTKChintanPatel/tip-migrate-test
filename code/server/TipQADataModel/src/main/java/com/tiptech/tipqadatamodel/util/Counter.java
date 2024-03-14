// LINT_TAG 68FAF5CCC3C8B436C17605CC971B861231F51F03EBEBB4164AC0F27B4A109984
package com.tiptech.tipqadatamodel.util;

public class Counter {
    private int count;

    public Counter() {
        count = 0;
    }

    public int getCount() {
        return count;
    }

    public void increment() {
        count = count + 1;
    }
}
