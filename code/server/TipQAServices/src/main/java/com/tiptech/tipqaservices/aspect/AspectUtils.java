// LINT_TAG FBC7B236F27DD34D4CCAD2410141697A167DFFDD885A45E6D9DF424F9C3A7F2D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.aspect;

import com.tiptech.tipqadatamodel.dao.AspectUtilsDAO;
import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.lang.reflect.Field;
import java.sql.Clob;
import java.util.Date;
import net.sf.saxon.functions.CurrentDateTime;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author SriHarsha
 */
@Component(value = "AspectUtils")
//@Scope("singleton")

public class AspectUtils {

    @Autowired
    DateUtils dateUtils;

    @Autowired
    private  AspectUtilsDAO aspectUtilsDAO;
    
//    @Autowired
//    private SessionFactory sessionFactory;

    public AspectUtils() {
    }

    public void getFieldNamesAndValues(BaseDTO req, BaseDTO res, String Operation) throws IllegalArgumentException, IllegalAccessException, NoSuchFieldException, Exception {

        Class<? extends BaseDTO> cls = req.getClass();
        Field[] fields = cls.getDeclaredFields();

        Class<? extends BaseDTO> rls = res.getClass();
        Field[] resfields = rls.getDeclaredFields();

        System.out.println("class is" + cls);
        GTransactLog gTransactLog = new GTransactLog();

        Field bu = cls.getField("businessUnit");
        gTransactLog.setBusinessUnit("ab");
        gTransactLog.setRequest(stringToClob(req.toString()));
        gTransactLog.setResponse(stringToClob(res.toString()));

        gTransactLog.setTransactId(12);
        //String loginid = request.getLoginId();
        //String whoModified = userInfo.getLoginId();
        gTransactLog.setLoginId("sri");
        DateUtils dateUtils = new DateUtils();
        Date dt = dateUtils.getDateTime();
        gTransactLog.setTransactDate(dt);
        System.out.println("Date of Trancation" + dt);
        gTransactLog.setOperation("save");
        gTransactLog.setSourceKey("df");
        gTransactLog.setUserType("Test");
            // Session session = sessionFactory.openSession();
//        AspectUtilsDAO au = new AspectUtilsDAO();
        aspectUtilsDAO.saveOrUpdate(gTransactLog);
        //Map<String, Object> map = new HashMap<String, Object>();
        System.out.println(req.toString());
        //Field[] fields = cls.getDeclaredFields();
        for (int i = 0; i < fields.length; i++) {
            String name = fields[i].getName();
            fields[i].setAccessible(true);

            System.out.println("Filed name========" + name);
            if (name.equals("getBusinessUnit()")) {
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
private java.sql.Clob stringToClob(String source)
{
    try
    {
        return new javax.sql.rowset.serial.SerialClob(source.toCharArray());
    }
    catch (Exception e)
    {
        return null;
    }
}
}
