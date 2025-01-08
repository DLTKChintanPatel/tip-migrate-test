package com.tiptech.tipqadatamodel.interceptors;

import org.hibernate.Interceptor;
import org.hibernate.type.Type;

import java.io.Serializable;
import java.lang.reflect.Field;

public class HibernateInterceptor implements Interceptor {

    public String onPrepareStatement(String sql) {
        return sql.replaceAll("([\\w.]+)\\s*=\\s*\\?", "RTRIM($1) = RTRIM(?)");
    }
    public boolean onFlushDirty(Object entity,
                                Serializable id,
                                Object[] currentState,
                                Object[] previousState,
                                String[] propertyNames,
                                Type[] types) {
        processEntity(entity);
        return false;
    }
    public boolean onSave(Object entity,
                          Serializable id,
                          Object[] state,
                          String[] propertyNames,
                          Type[] types) {
        processEntity(entity);
        return false;
    }
    private void processEntity(Object entity) {
        for (Field field : entity.getClass().getDeclaredFields()) {
            field.setAccessible(true);
            if (field.getType() == String.class) {
                try {
                    String value = (String) field.get(entity);
                    if (value != null) {
                        field.set(entity, value.trim());
                    }
                } catch (IllegalAccessException e) {
                    throw new RuntimeException("Failed to process field: " + field.getName(), e);
                }
            }
        }
    }
}
