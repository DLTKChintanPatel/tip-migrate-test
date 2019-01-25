package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmTaskCode;
import java.io.Serializable;
import java.util.Iterator;

import org.hibernate.EmptyInterceptor;
import org.hibernate.EntityMode;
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
       if ( entity instanceof DmTaskCode ) {
          System.out.println(" Update Operation");
          return true; 
       }
       return false;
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
       if ( entity instanceof DmTaskCode ) {
          System.out.println(" Create Operation");
          return true; 
       }
       return false;
   }
   
   //called before commit into database
   public void preFlush(Iterator iterator) {
      System.out.println("Before commiting");
   }
   
   //called after committed into database
   public void postFlush(Iterator iterator) {
      System.out.println("After commiting");
   }
}