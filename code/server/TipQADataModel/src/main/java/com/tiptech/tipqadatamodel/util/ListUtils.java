// LINT_TAG BBC40241D713077AD760F100B40E31A2511F115552C83F5D96A242D23A83159F
package com.tiptech.tipqadatamodel.util;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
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

    /**
     * will add value into a list where the list is the value of a map
     */
    public static <K, V extends Object> void addIntoListInsideMap(Map<K, List<V>> map, K key, V value) {
        if(!map.containsKey(key)) {
            map.put(key, new ArrayList<>());
        }
        map.get(key).add(value);
    }

    public static <K extends Object, V extends Object> Map<K, List<V>> groupList(List<V> list, Function<V, K> getKey) {
        Map<K,List<V>> map = new HashMap<>();
        for(V record: list) {
            K key = getKey.apply(record);
            addIntoListInsideMap(map, key, record);
        }
        return map;
    }

    public static <K extends Object, V extends Object> Map<K, V> listToMap(List<V> list, Function<V, K> getKey) {
        Map<K,V> map = new HashMap<>();
        for(V record: list) {
            K key = getKey.apply(record);
            map.put(key, record);
        }
        return map;
    }

    public static <V> boolean isListNullOrEmpty(List<V> list) {
        return list == null || list.isEmpty();
    }
}
