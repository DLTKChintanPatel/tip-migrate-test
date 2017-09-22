/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import static java.util.Objects.isNull;
/**
 *
 * @author Anand
 */
public class DebugUtility {
    
        public static String objToString(Object obj, Class objClass) {
        StringBuilder strBuilder = new StringBuilder(100);
        strBuilder.append(objClass.getCanonicalName());
        strBuilder.append(" STARTS \n");   
        if (isNull(obj)){ //Handles is a null object is passed to function.
            return " null object " + objClass.getCanonicalName() + " \n ENDS"; 
        }
        
        Object fieldValueObject;
        List<Field> allFields = getAllFields(new ArrayList(), obj.getClass());
        for (Field field : allFields){
            try {
                field.setAccessible(true);
                strBuilder.append(field.getName());
                strBuilder.append(" : ");
                fieldValueObject = field.get(obj);
                if (fieldValueObject != null) {
                   strBuilder.append(fieldValueObject.toString());
                } else {
                    strBuilder.append("null");
                }
                field.setAccessible(false);
                strBuilder.append("\n");  
            } catch (IllegalArgumentException | IllegalAccessException e) {
                e.printStackTrace();
            //do nothing since this method is only for logging
            }
        }
        for(Field f:allFields) {
            f.setAccessible(false);
        }
        strBuilder.append(objClass.getCanonicalName());
        strBuilder.append(" ENDS \n");
        return strBuilder.toString();   
    }
   
    private static List<Field> getAllFields(List<Field> fields, Class<?> type) {
        fields.addAll(Arrays.asList(type.getDeclaredFields()));
 
        if (type.getSuperclass() != null) {
            fields = getAllFields(fields, type.getSuperclass());
        }
        return fields;
    }
    
}
