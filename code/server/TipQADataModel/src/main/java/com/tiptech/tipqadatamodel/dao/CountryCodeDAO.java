// LINT_TAG 26D23636850A9535D1C84F56F7942EB1A104A99EDEA912318B9A9E41B3D86B4C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */

@Repository(value = "CountryCodeDAO")
@Transactional
public class CountryCodeDAO {
    
    final static Logger logger = LogManager.getLogger(CountryCodeDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GCountryCode> getCountryCodeList(String countryCode, String countryName) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GCountryCode.class);
        if(!StringHelper.isNullorEmpty(countryCode)){
            if(countryCode.contains("%") || countryCode.contains("_")){
                ca.add(Restrictions.like("countryCode", countryCode));
            }else{
                ca.add(Restrictions.eq("countryCode", countryCode));
            }
        }
        if(!StringHelper.isNullorEmpty(countryName)){
            if(countryName.contains("%") || countryName.contains("_")){
                ca.add(Restrictions.like("countryName", countryName));
            }else{
                ca.add(Restrictions.eq("countryName", countryName));
            }
        }
        ca.add(Restrictions.eq("RStatus", "A"));
        ca.addOrder(Order.asc("countryCode"));
        List<GCountryCode> resultList = ca.list();
        return resultList;
    }
    
    public GCountryCode getCountryCode(String countryCodeName) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GCountryCode.class);
        cr.add(Restrictions.eq("countryCode", countryCodeName));
        GCountryCode countryCode = (GCountryCode) cr.uniqueResult();
        return countryCode;
    }
    
    public List<GCountryCode> getCountryCodeList(String countryCode, String countryName, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(GCountryCode.class);
        if(!StringHelper.isNullorEmpty(countryCode)){
            if(countryCode.contains("%") || countryCode.contains("_")){
                ca.add(Restrictions.like("countryCode", countryCode));
            }else{
                ca.add(Restrictions.eq("countryCode", countryCode));
            }
        }
        if(!StringHelper.isNullorEmpty(countryName)){
            if(countryName.contains("%") || countryName.contains("_")){
                ca.add(Restrictions.like("countryName", countryName));
            }else{
                ca.add(Restrictions.eq("countryName", countryName));
            }
        }
        if(!StringHelper.isNullorEmpty(rStatus)) {
            if(rStatus.contains("%") || rStatus.contains("_")) {
                ca.add(Restrictions.like("RStatus", rStatus));
            } else {
                ca.add(Restrictions.eq("RStatus", rStatus));
            }
        }
        List<GCountryCode> resultList = ca.list();
        return resultList;
    }
    
    public boolean saveOrUpdateCountryCode(GCountryCode gCountryCode, boolean isNew) {
        Transaction transaction = null;
        Session session = sessionFactory.openSession();
        boolean isSuccess = false;
        try{
            transaction = session.beginTransaction();
            transaction.setTimeout(1000);
            if(isNew) {
                session.save(gCountryCode);
            } else {
                session.update(gCountryCode);
            }
            
            transaction.commit();
            session.close();
            isSuccess = true;
        } catch(Exception e) {
            if(transaction != null) {
                transaction.rollback();
            }
            session.close();
            isSuccess = false;
            throw e;
        }
        
        return isSuccess;
    }
}
