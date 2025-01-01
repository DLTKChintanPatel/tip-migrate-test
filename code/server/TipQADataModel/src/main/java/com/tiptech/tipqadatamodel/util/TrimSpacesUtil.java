package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.aspect.TrimSpaces;

import java.lang.reflect.Field;

public class TrimSpacesUtil {

    public static void trimAnnotatedFields(Object entity) {
        if (entity == null) {
            return;
        }

        for (Field field : entity.getClass().getDeclaredFields()) {
            if (field.isAnnotationPresent(TrimSpaces.class) && field.getType() == String.class) {
                field.setAccessible(true);
                try {
                    String value = (String) field.get(entity);
                    if (value != null) {
                        field.set(entity, value.trim()); // Trim leading and trailing spaces
                    }
                } catch (IllegalAccessException e) {
                    throw new RuntimeException("Failed to trim spaces for field: " + field.getName(), e);
                }
            }
        }
    }
}

