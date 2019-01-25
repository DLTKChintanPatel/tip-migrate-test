/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.aspect;

import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.service.UserInfo;
import java.lang.reflect.Field;
import java.sql.Clob;
import java.util.Date;
import net.sf.saxon.functions.CurrentDateTime;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 *
 * @author SriHarsha
 */
@Component
public class AspectUtils {
    @Autowired
    DateUtils dateUtils;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private SessionFactory sessionFactory;
        
    private AspectUtils() {
    }
    
    public void getFieldNamesAndValues(BaseDTO req, BaseDTO res) throws IllegalArgumentException, IllegalAccessException, NoSuchFieldException {
        
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        
        Class<? extends BaseDTO> cls = req.getClass();
        Field[] fields = cls.getDeclaredFields();
        
        Class<? extends BaseDTO> rls = res.getClass();
        Field[] resfields = rls.getDeclaredFields();
        
        //String cls = req.getClass().getName();
        System.out.println("class is"+cls);
        GTransactLog gTransactLog = new GTransactLog();
        Field bu = cls.getField("businessUnit");
        gTransactLog.setBusinessUnit(String.valueOf(bu));
        gTransactLog.setRequest(req.toString());
        gTransactLog.setResponse(res.toString());
        Date dt = dateUtils.getDateTime();
        gTransactLog.setTransactDate(dt);
        //Clob c = null;
        gTransactLog.setTransactId(12);
        //String loginid = request.getLoginId();
        String whoModified = userInfo.getLoginId();
        gTransactLog.setLoginId(whoModified);
        
        gTransactLog.setOperation("save");
        gTransactLog.setSourceKey("df");
        gTransactLog.setUserType("Test");
        //Map<String, Object> map = new HashMap<String, Object>();
        System.out.println(req.toString());
        
         try {
            tx = session.beginTransaction();
                session.save(gTransactLog);            
            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }

//        Field[] fields = cls.getDeclaredFields();
        for (int i = 0; i < fields.length; i++) {
            String name = fields[i].getName();
            fields[i].setAccessible(true);
           
            System.out.println("Filed name========" + name);
            if(name.equals("getBusinessUnit()"))
            {
               Object value = fields[i].get(req);  
            }
            //if (publicOnly) {
            //if(Modifier.isPublic(fields[i].getModifiers())) {
            Object value = fields[i].get(req);
            System.out.println("Values========" + value);
            //map.put(name, value);
            // }
        }
        // else {
        // fields[i].setAccessible(true);
        //Object value = fields[i].get(req);
        // map.put(name, value);
        //}
        // }
        //return map;

    }
}
