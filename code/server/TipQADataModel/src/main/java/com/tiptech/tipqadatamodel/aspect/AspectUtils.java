/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.aspect;

import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.lang.reflect.Field;
import java.sql.Clob;
import java.util.Date;
import net.sf.saxon.functions.CurrentDateTime;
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
    
    
    private AspectUtils() {
     
    }
    
    
    public static void getFieldNamesAndValues(BaseDTO req, BaseDTO res)
            throws IllegalArgumentException, IllegalAccessException {

        Class<? extends BaseDTO> cls = req.getClass();
        Field[] fields = cls.getDeclaredFields();
        //String cls = req.getClass().getName();
        System.out.println("class is"+cls);
        GTransactLog gTransactLog = new GTransactLog();
       
        //Clob c = null;
        gTransactLog.setTransactId(12);
        gTransactLog.setLoginId("756");
        gTransactLog.setOperation("save");
        gTransactLog.setBusinessUnit("ora");
        gTransactLog.setSourceKey("df");
        gTransactLog.setTransactDate("25012018");
        gTransactLog.setUserType("Test");

        gTransactLog.setRequest(req.toString());    //Map<String, Object> map = new HashMap<String, Object>();
        System.out.println(req.toString());

//        Field[] fields = cls.getDeclaredFields();
        for (int i = 0; i < fields.length; i++) {
            String name = fields[i].getName();
            System.out.println("Filed name========" + name);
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
