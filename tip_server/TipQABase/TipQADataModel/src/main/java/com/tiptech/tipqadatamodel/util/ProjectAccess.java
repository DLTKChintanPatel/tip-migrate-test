/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import org.hibernate.query.NativeQuery;

/**
 *
 * @author Dhaivat
 */
public class ProjectAccess {
    
   public String CreateProjectSQL(String projectField, String projectAccessType, String loginId, String businessUnit, long leftProjectDigits, String includeNullProjects){
    
       
       String projectSelect;
       String projectRelSelect;
       String isNotIn = "";  
       String result ="";
       
       
       if(leftProjectDigits > 0){
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
                projectSelect = "SUBSTR(";
                projectRelSelect = "SUBSTR(";
            }else{
                projectSelect = "SUBSTRING(";
               projectRelSelect = "SUBSTRING(";
            }   
           
           projectSelect = projectSelect + projectField+", 1,"+leftProjectDigits+")";
           projectRelSelect = projectRelSelect + "PROJECT, 1,"+leftProjectDigits+")";
       }
       else{
            projectSelect = projectField;
            projectRelSelect = "PROJECT";
       }
       
       if(!("A".equals(projectAccessType))){
           isNotIn = "not";   
       }
       
       result = "AND ("+ projectSelect+" "+isNotIn+" in (select "+ projectRelSelect + " from G_PROJECT_ID_REL where LOGINID = :loginId and BUSINESS_UNIT = :businessUnit )";
       
       if("T".equals(includeNullProjects)){
           result = result + " OR ("+ projectField + " is null)";
       }
       
       result = result + ")";
       
       return result;
   }
   
   
   public NativeQuery ProjAccessDataBind(NativeQuery query, String loginId, String businessUnit){
   
       query.setParameter("loginId", loginId);
       query.setParameter("businessUnit", businessUnit);

       return query;

   }
 
}
