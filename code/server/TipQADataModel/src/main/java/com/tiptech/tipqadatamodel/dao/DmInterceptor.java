// LINT_TAG C00753F69C3076DF2214600B2516A659928FCEC74F774C50702F7AF344CA2224
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GTaskCode;
import java.io.Serializable;
import java.lang.reflect.Field;
import java.util.Iterator;

import org.hibernate.EmptyInterceptor;
import org.hibernate.type.Type;

public class DmInterceptor extends EmptyInterceptor {

	
	private static final long serialVersionUID = 1L;
	
   

   public void onDelete(Object entity,
                     Serializable id,
                     Object[] state,
                     String[] propertyNames,
                     Type[] types) {
	   
       // log delete events
	   System.out.println("Delete event");
   }

   // called when a Student gets updated.
   public boolean onFlushDirty(Object entity,
                     Serializable id,
                     Object[] currentState,
                     Object[] previousState,
                     String[] propertyNames,
                     Type[] types) {
       processEntity(entity);
       return super.onFlushDirty(entity, id, currentState, previousState, propertyNames, types);
   }
//   public Object instantiate(String entityName, EntityMode entityMode, Serializable id) {
//        System.out.println("****************************** instantiated ***************************");
//        return null;
//    }
   
   // called on load events
   public boolean onLoad(Object entity,
                    Serializable id,
                    Object[] state,
                    String[] propertyNames,
                    Type[] types) {
	   
       // log loading events
	   System.out.println("Load Operation");
       return true;
   }
   
   // This method is called when Employee object gets created.
   public boolean onSave(Object entity,
                    Serializable id,
                    Object[] state,
                    String[] propertyNames,
                    Type[] types) {
       processEntity(entity);
       return super.onSave(entity, id, state, propertyNames, types);
   }
   
   //called before commit into database
   public void preFlush(Iterator iterator) {
      System.out.println("Before commiting");
   }
   
   //called after committed into database
   public void postFlush(Iterator iterator) {
      System.out.println("After commiting");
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