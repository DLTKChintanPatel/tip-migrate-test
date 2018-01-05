/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import java.util.ArrayList;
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
 * @author Dhaivat
 */
@Repository(value = "FracasIdentifierDAO")
@Transactional
public class FracasIdentifierDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    public List<GFracasIdentifier> getAcitveOrDeactiveFracasIdentifier(String businessUnit, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        GBusinessUnit record = businessUnitDAO.getGBusinessUnit(businessUnit);
        List<String> businessUnitList = new ArrayList();
        businessUnitList.add(businessUnit);
        businessUnitList.add(record.getParentBu());
        Criteria cr = session.createCriteria(GFracasIdentifier.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", rStatus));
        List<GFracasIdentifier> fracasIdentifierList = cr.list();
        return fracasIdentifierList;     
    }
}
