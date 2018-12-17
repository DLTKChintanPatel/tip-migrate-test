/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperationStatus;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GOperationStatusDAO")
@Transactional
public class GOperationStatusDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(GOperationStatusDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    //TODO: Convert into Dynamic module list
    public List<String> getOperationStatusCodeListForIp(List<String> businessUnitList, String applyToModule) {
        Session session = sessionFactory.getCurrentSession();
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<String> criteria = builder.createQuery(String.class);
        Root<GOperationStatus> root = criteria.from(GOperationStatus.class);
        criteria.select(root.get("statusCode")).where(
            builder.in(root.get("businessUnit")).value(businessUnitList),
            builder.equal(root.get("appliesToIp"), "T")
        );
        List<String> statusList = session.createQuery(criteria).getResultList();
        
        return statusList;
    }
}
