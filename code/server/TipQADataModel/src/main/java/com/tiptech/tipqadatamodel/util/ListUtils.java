// LINT_TAG 581F6BE2C04CD7FAF040B78E6E6260D0D2B113CC6C413C848F0747C7BC1141A4
package com.tiptech.tipqadatamodel.util;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.function.Function;
import java.util.function.Predicate;

public class ListUtils {
    /**
     * Utility method to get distinct item from a list of objects based on property
     */
    public static <T> Predicate<T> distinctByKey(Function<? super T, ?> keyExtractor) {
        Map<Object, Boolean> seen = new ConcurrentHashMap<>();
        return t -> seen.putIfAbsent(keyExtractor.apply(t), Boolean.TRUE) == null;
    }
}
