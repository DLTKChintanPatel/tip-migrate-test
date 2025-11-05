package com.tiptech.tipqadatamodel.dao;

import java.util.HashMap;
import java.util.Map;
import java.util.Set;

public class DynamicColumnManager {
    private static final Map<String, Map<String, String>> dynamicColumns = new HashMap<>();

    public static void addDynamicColumn(String displayName, Map<String, String> properties) {
        dynamicColumns.put(displayName, properties);
    }

    public static Map<String, String> getDynamicColumnProperties(String displayName) {
        return dynamicColumns.get(displayName);
    }

    public static Set<String> getDynamicColumnNames() {
        return dynamicColumns.keySet();
    }

    /**
     * Clears all dynamic columns
     */
    public static void clear() {
        dynamicColumns.clear();
    }
}

