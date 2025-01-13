package com.tiptech.tipqadatamodel.interceptors;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Interceptor;


import java.lang.reflect.Field;

public class HibernateInterceptor implements Interceptor {

    final static Logger log = LogManager.getLogger(HibernateInterceptor.class);

    @Override
    public boolean onFlushDirty(Object entity, Object id, Object[] currentState,
                                Object[] previousState, String[] propertyNames, org.hibernate.type.Type[] types) {
        return trimProperties(currentState, propertyNames, entity, "FLUSH");
    }

    @Override
    public boolean onSave(Object entity, Object id, Object[] state,
                          String[] propertyNames, org.hibernate.type.Type[] types) {
        return trimProperties(state, propertyNames, entity, "SAVE");
    }

    private boolean trimProperties(Object[] state, String[] propertyNames,
                                   Object entity, String operation) {
        boolean modified = false;

        if (state == null || propertyNames == null) {
//            log.warn("Null state or propertyNames array in {} operation for entity: {}",
//                    operation, entity.getClass().getName());
            return false;
        }

        for (int i = 0; i < propertyNames.length; i++) {
            if (state[i] instanceof String) {
                String currentValue = (String) state[i];
                if (currentValue != null && !currentValue.isBlank()) {
                    String trimmedValue = currentValue.trim();
                    if (!currentValue.equals(trimmedValue)) {
//                        log.debug("{} operation - Trimming field '{}' from '{}' to '{}'",
//                                operation, propertyNames[i], currentValue, trimmedValue);

                        // Update state array
                        state[i] = trimmedValue;

                        // Update entity field
                        updateEntityField(entity, propertyNames[i], trimmedValue);

                        modified = true;
                    }
                }
            }
        }

        return modified;
    }

    private void updateEntityField(Object entity, String propertyName, String value) {
        try {
            // Try current class first
            try {
                Field field = entity.getClass().getDeclaredField(propertyName);
                field.setAccessible(true);
                Object currentValue = field.get(entity);
                // Only update if the value is different
                if (currentValue == null || !currentValue.equals(value)) {
                    field.set(entity, value);
//                    log.debug("Updated field {} in entity {}", propertyName,
//                            entity.getClass().getSimpleName());
                }
                return;
            } catch (NoSuchFieldException e) {
                // Field not found, try superclass
            }

            // Search through superclass hierarchy
            Class<?> currentClass = entity.getClass().getSuperclass();
            while (currentClass != null) {
                try {
                    Field field = currentClass.getDeclaredField(propertyName);
                    field.setAccessible(true);
                    Object currentValue = field.get(entity);
                    // Only update if the value is different
                    if (currentValue == null || !currentValue.equals(value)) {
                        field.set(entity, value);
//                        log.debug("Updated field {} in superclass {}", propertyName,
//                                currentClass.getSimpleName());
                    }
                    return;
                } catch (NoSuchFieldException e) {
                    currentClass = currentClass.getSuperclass();
                }
            }

//            log.warn("Field {} not found in entity {} or its superclasses",
//                    propertyName, entity.getClass().getName());
        } catch (Exception e) {
            log.error("Failed to update entity field: " + propertyName, e);
            throw new RuntimeException("Failed to update entity field: " + propertyName, e);
        }
    }
}
