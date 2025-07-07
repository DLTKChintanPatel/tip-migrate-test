package com.tiptech.tipqadatamodel.util;

import java.lang.reflect.Field;
import java.util.Collection;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

/**
 * Temporary utility class for testing and comparing lists and objects
 * Used for debugging pagination and query result consistency
 * 
 * @author System Generated
 */
public class PaginationTestUtil {
    
    // Temporary method to compare two lists for identical values using reflection
    public static boolean areListsIdentical(List<?> list1, List<?> list2) {
        System.out.println("=== LIST COMPARISON ANALYSIS ===");
        
        if (list1 == null && list2 == null) {
            System.out.println("Both lists are null - IDENTICAL");
            return true;
        }
        if (list1 == null || list2 == null) {
            System.out.println("One list is null, other is not - NOT IDENTICAL");
            System.out.println("List1: " + (list1 == null ? "null" : "size " + list1.size()));
            System.out.println("List2: " + (list2 == null ? "null" : "size " + list2.size()));
            return false;
        }
        
        System.out.println("List1 size: " + list1.size());
        System.out.println("List2 size: " + list2.size());
        
        if (list1.size() != list2.size()) {
            System.out.println("Lists have different sizes - NOT IDENTICAL");
            return false;
        }
        
        if (list1.isEmpty()) {
            System.out.println("Both lists are empty - IDENTICAL");
            return true;
        }
        
        // Analyze object structure
        Object sample1 = list1.get(0);
        Object sample2 = list2.get(0);
        analyzeObjectStructure(sample1, sample2);
        
        // Sort both lists before comparison to handle ordering differences
        List<?> sortedList1 = getSortedList(list1);
        List<?> sortedList2 = getSortedList(list2);
        
        System.out.println("Comparing " + sortedList1.size() + " objects...");
        
        for (int i = 0; i < sortedList1.size(); i++) {
            Object obj1 = sortedList1.get(i);
            Object obj2 = sortedList2.get(i);
            if (!areObjectsEqual(obj1, obj2)) {
                System.out.println("Objects at index " + i + " are different - NOT IDENTICAL");
                showObjectDifferences(obj1, obj2, i);
                return false;
            }
        }
        
        System.out.println("All objects are identical - LISTS ARE IDENTICAL");
        return true;
    }
    
    // Helper method to sort a list based on object hash codes (for consistent ordering)
    private static List<?> getSortedList(List<?> originalList) {
        try {
            return originalList.stream()
                    .sorted(Comparator.comparing(obj -> getObjectSignature(obj)))
                    .collect(Collectors.toList());
        } catch (Exception e) {
            // If sorting fails, return original list
            return originalList;
        }
    }
    
    // Create a signature for sorting based on key fields (for GtTransRecordDTO)
    private static String getObjectSignature(Object obj) {
        if (obj == null) return "";
        
        try {
            // For GtTransRecordDTO, use businessUnit + toolNum + primary keys for sorting
            if (obj.getClass().getSimpleName().equals("GtTransRecordDTO")) {
                StringBuilder signature = new StringBuilder();
                
                Field[] fields = obj.getClass().getDeclaredFields();
                for (Field field : fields) {
                    field.setAccessible(true);
                    String fieldName = field.getName();
                    
                    // Use key identifying fields for sorting
                    if (fieldName.equals("businessUnit") || fieldName.equals("toolNum") || 
                        fieldName.equals("gtCustTransPk") || fieldName.equals("gtToolUsePk") || 
                        fieldName.equals("gtVendUsePk") || fieldName.equals("gtTransUsePk")) {
                        Object value = field.get(obj);
                        signature.append(fieldName).append(":").append(value).append("|");
                    }
                }
                return signature.toString();
            }
        } catch (Exception e) {
            // Fallback to object hash if reflection fails
        }
        
        return String.valueOf(obj.hashCode());
    }
    
    // Helper method to compare objects by their field values using reflection
    private static boolean areObjectsEqual(Object obj1, Object obj2) {
        if (obj1 == obj2) return true;
        if (obj1 == null || obj2 == null) return false;
        if (!obj1.getClass().equals(obj2.getClass())) return false;
        
        try {
            Field[] fields = obj1.getClass().getDeclaredFields();
            for (Field field : fields) {
                field.setAccessible(true);
                Object value1 = field.get(obj1);
                Object value2 = field.get(obj2);
                
                // Special handling for collections (empty list vs null)
                if (isEmptyCollectionEquivalent(value1, value2)) {
                    continue;
                }
                
                if (!Objects.equals(value1, value2)) {
                    return false;
                }
            }
            return true;
        } catch (Exception e) {
            // Fallback to regular equals if reflection fails
            return Objects.equals(obj1, obj2);
        }
    }
    
    // Check if two values are equivalent (null vs empty collection)
    private static boolean isEmptyCollectionEquivalent(Object value1, Object value2) {
        if (value1 == null && value2 instanceof Collection && ((Collection<?>) value2).isEmpty()) {
            return true;
        }
        if (value2 == null && value1 instanceof Collection && ((Collection<?>) value1).isEmpty()) {
            return true;
        }
        return false;
    }
    
    // Analyze and display object structure
    private static void analyzeObjectStructure(Object obj1, Object obj2) {
        System.out.println("\n=== OBJECT STRUCTURE ANALYSIS ===");
        
        if (obj1 == null || obj2 == null) {
            System.out.println("Cannot analyze structure - one object is null");
            return;
        }
        
        System.out.println("Object Type: " + obj1.getClass().getSimpleName());
        
        try {
            Field[] fields1 = obj1.getClass().getDeclaredFields();
            Field[] fields2 = obj2.getClass().getDeclaredFields();
            
            System.out.println("Object 1 field count: " + fields1.length);
            System.out.println("Object 2 field count: " + fields2.length);
            
            if (fields1.length != fields2.length) {
                System.out.println("WARNING: Objects have different field counts!");
            }
            
            System.out.println("\nField Names and Types:");
            for (Field field : fields1) {
                System.out.println("  " + field.getName() + " : " + field.getType().getSimpleName());
            }
            
        } catch (Exception e) {
            System.out.println("Error analyzing structure: " + e.getMessage());
        }
    }
    
    // Show detailed differences between two objects
    private static void showObjectDifferences(Object obj1, Object obj2, int index) {
        System.out.println("\n=== OBJECT DIFFERENCES (Index " + index + ") ===");
        
        if (obj1 == null || obj2 == null) {
            System.out.println("One object is null: obj1=" + obj1 + ", obj2=" + obj2);
            return;
        }
        
        try {
            Field[] fields = obj1.getClass().getDeclaredFields();
            int differenceCount = 0;
            
            for (Field field : fields) {
                field.setAccessible(true);
                Object value1 = field.get(obj1);
                Object value2 = field.get(obj2);
                
                // Special handling for collections (empty list vs null)
                if (isEmptyCollectionEquivalent(value1, value2)) {
                    continue;
                }
                
                if (!Objects.equals(value1, value2)) {
                    differenceCount++;
                    System.out.println("  Field: " + field.getName());
                    System.out.println("    Object1: " + formatValue(value1));
                    System.out.println("    Object2: " + formatValue(value2));
                    System.out.println("    Types: " + getValueType(value1) + " vs " + getValueType(value2));
                }
            }
            
            if (differenceCount == 0) {
                System.out.println("No field differences found (this might be a sorting issue)");
            } else {
                System.out.println("Total differences found: " + differenceCount);
            }
            
        } catch (Exception e) {
            System.out.println("Error comparing objects: " + e.getMessage());
        }
    }
    
    // Format value for display
    private static String formatValue(Object value) {
        if (value == null) return "null";
        if (value instanceof Collection) {
            Collection<?> coll = (Collection<?>) value;
            return coll.getClass().getSimpleName() + "(size=" + coll.size() + "): " + coll;
        }
        return value.toString() + " (" + value.getClass().getSimpleName() + ")";
    }
    
    // Get type information for a value
    private static String getValueType(Object value) {
        if (value == null) return "null";
        if (value instanceof Collection) {
            return value.getClass().getSimpleName() + "(size=" + ((Collection<?>) value).size() + ")";
        }
        return value.getClass().getSimpleName();
    }
}