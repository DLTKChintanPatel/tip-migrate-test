// LINT_TAG 914142DDD316A19854151FBC4A4CEB1D5916FB16ADC7480F5ABACCD1FF43328E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GRouteOperationSteps;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GRouteOperationStepsDAO")
@Transactional
public class GRouteOperationStepsDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public Boolean saveOrUpdateGRouteOperationSteps(GRouteOperationSteps gRouteOperationCode, boolean isNew) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            saveOrUpdateGRouteOperationStepsCommon(session, gRouteOperationCode, isNew);
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
    
    public Boolean saveOrUpdateGRouteOperationStepsInCurrentTransaction(GRouteOperationSteps gRouteOperationCode, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        Boolean isSuccess = false;
        try {
            saveOrUpdateGRouteOperationStepsCommon(session, gRouteOperationCode, isNew);
            isSuccess = true;
        } catch (Exception e) {
            throw e;
        }
        return isSuccess;
    }

    public Boolean saveOrUpdateGRouteOperationStepsList(List<GRouteOperationSteps> gRouteOperationStepsList, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        Boolean isSuccess = false;
        try {
            for (GRouteOperationSteps gRouteOperationCode : gRouteOperationStepsList) {
                saveOrUpdateGRouteOperationStepsCommon(session, gRouteOperationCode, isNew);
            }
            isSuccess = true;
        } catch (Exception e) {
            throw e;
        }
        return isSuccess;
    }

    public void saveOrUpdateGRouteOperationStepsCommon(Session session, GRouteOperationSteps gRouteOperationCode, boolean isNew) {
        if (isNew) {
            session.save(gRouteOperationCode);
        } else{
            session.update(gRouteOperationCode);
        }
    }

    public Boolean deleteGRouteOperationSteps(long pk) {
        Session session = sessionFactory.getCurrentSession();
        
        Boolean result = false;
        
        String sql = "DELETE FROM G_ROUTE_OPERATION_STEPS WHERE G_ROUTE_OPERATION_STEPS_PK = :pk";
        
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("pk", pk);
        
        int cnt = query.executeUpdate();
        
        if (cnt > 0) {
            result = true;
        }
        
        return result;
    }
}
