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
        boolean modified = false;

        for (int i = 0; i < propertyNames.length; i++) {
            if (currentState[i] instanceof String) {
                String currentValue = (String) currentState[i];
                if (currentValue != null) {
                    String trimmedValue = currentValue.trim();
                    if (!currentValue.equals(trimmedValue)) {
                        // Update both the state array and the entity field
                        currentState[i] = trimmedValue;
                        updateEntityField(entity, propertyNames[i], trimmedValue);
//                        log.debug("Trimmed field '{}' from '{}' to '{}' during flush",
//                                propertyNames[i], currentValue, trimmedValue);
                        modified = true;
                    }
                }
            }
        }

        return modified; // Must return true to indicate state was modified
    }

    @Override
    public boolean onSave(Object entity, Object id, Object[] state,
                          String[] propertyNames, org.hibernate.type.Type[] types) {
        boolean modified = false;

        for (int i = 0; i < propertyNames.length; i++) {
            if (state[i] instanceof String) {
                String currentValue = (String) state[i];
                if (currentValue != null) {
                    String trimmedValue = currentValue.trim();
                    if (!currentValue.equals(trimmedValue)) {
                        // Update both the state array and the entity field
                        state[i] = trimmedValue;
                        updateEntityField(entity, propertyNames[i], trimmedValue);
//                        log.debug("Trimmed field '{}' from '{}' to '{}' during save",
//                                propertyNames[i], currentValue, trimmedValue);
                        modified = true;
                    }
                }
            }
        }

        return modified;
    }

    private void updateEntityField(Object entity, String propertyName, String value) {
        try {
            // First try the direct field
            try {
                Field field = entity.getClass().getDeclaredField(propertyName);
                field.setAccessible(true);
                field.set(entity, value);
                return;
            } catch (NoSuchFieldException e) {
                // Field might be in superclass
            }

            // Search through superclass hierarchy
            Class<?> currentClass = entity.getClass().getSuperclass();
            while (currentClass != null) {
                try {
                    Field field = currentClass.getDeclaredField(propertyName);
                    field.setAccessible(true);
                    field.set(entity, value);
                    return;
                } catch (NoSuchFieldException e) {
                    currentClass = currentClass.getSuperclass();
                }
            }
        } catch (Exception e) {
            log.error("Failed to update entity field: " + propertyName, e);
            throw new RuntimeException("Failed to update entity field: " + propertyName, e);
        }
    }
}
