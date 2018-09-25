// LINT_TAG F4A00F0D57CD48A8A5D796629DC748A9B78814CACC0E8CCEB2393E25876FC2BD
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
        if(!StringHelper.isNullorEmpty(countryCode)){
            if(countryCode.contains("%") || countryCode.contains("_")){
                ca.add(Restrictions.like("countryName", countryName));
            }else{
                ca.add(Restrictions.eq("countryName", countryName));
            }
        }
        List<GCountryCode> resultList = ca.list();
        return resultList;
    }
}
