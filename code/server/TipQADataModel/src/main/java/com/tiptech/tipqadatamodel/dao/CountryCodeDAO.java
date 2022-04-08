// LINT_TAG 91C68F328AC42DD9F636EB7808B5DAE09FCD56B90665DDAA12D7EA883243607
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCountryCode;
import com.tiptech.tipqadatamodel.util.DataEncryptionAttributeConverter;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Dhaivat
 */

@Repository(value = "CountryCodeDAO")
@Transactional
public class CountryCodeDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(CountryCodeDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private DataEncryptionAttributeConverter dataEncryptionAttributeConverter;
    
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
    
    //Dummy dao to mock native query
    public List<GCountryCode> getCountryCodes(String countryCode) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT * \n");
        sql.append(" FROM G_COUNTRY_CODE\n");
        sql.append(" WHERE 1=1 \n");
        if(countryCode != null) {
            sql.append(" AND COUNTRY_CODE = :countryCode\n");
        }
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        if(countryCode != null) {
            query.setParameter("countryCode", countryCode);
        }
        
        List<Object[]> queryList = query.list();
        
        List<GCountryCode> countryCodeList = new ArrayList<>();
        
        for(Object[] queryObject : queryList) {
            GCountryCode countryCodeObj = new GCountryCode();
            countryCodeObj.setCountryCode((String) queryObject[0]);
            countryCodeObj.setCountryName((String) queryObject[1]);
            countryCodeObj.setDateModified((Date) queryObject[2]);
            countryCodeObj.setWhoModified((String) queryObject[3]);
            countryCodeObj.setRStatus((String) queryObject[4]);
            countryCodeObj.setGCountryCodePk(((BigDecimal) queryObject[5]).longValue());
            countryCodeObj.setColEncTest(dataEncryptionAttributeConverter.convertToEntityAttribute((String) queryObject[6]));
            countryCodeList.add(countryCodeObj);
        }
        
        return countryCodeList;
        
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

    public List<GCountryCode> getGCountryCodeList(List<String> codeList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "countryCode", codeList));
        return queryList(GCountryCode.class, conditions);
    }
}
