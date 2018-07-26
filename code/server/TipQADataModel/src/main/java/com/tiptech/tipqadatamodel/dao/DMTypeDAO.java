// LINT_TAG 47F3DB7C362A78896C7F27BBDF1CE3BE199A2FDF712B3E473D7BBA672855484B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.DmType;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "DMTypeDAO")
@Transactional
public class DMTypeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public DmType getDmType(List<String> businessUnitList, String type ){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(DmType.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        ca.add(Restrictions.eq("dmTypeCode", type));
        DmType dmTypes = (DmType) ca.uniqueResult();   
        return dmTypes;
    }
    
    public List<DmType> getDmTypeList(String businessUnit , List<String> allowedTypes){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(DmType.class);
        ca.add(Restrictions.eq("businessUnit", businessUnit));
        ca.add(Restrictions.in("dmTypeCode", allowedTypes));
        List<DmType> dmTypeList = (List<DmType>) ca.list();
        return dmTypeList;
    } 
    
}
