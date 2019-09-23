// LINT_TAG 5E000B80C186E762821797F9B3352A80CBD1E8AC66902F780117C205A8AB4C13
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
