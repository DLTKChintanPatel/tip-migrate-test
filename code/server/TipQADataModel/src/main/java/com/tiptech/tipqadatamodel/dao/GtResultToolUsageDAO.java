// LINT_TAG F29FE09CA98CE0F691469360C3F3C023D3E47EFC853F77C7DC2E22D39809C8CE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtResultToolUsage;
import com.tiptech.tipqadatamodel.domain.GtResultToolUsageHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value="GtResultToolUsageDAO")
@Transactional
public class GtResultToolUsageDAO extends BaseDAO{
    
    
    public List<GtResultToolUsage> getGtResultToolUsageList(long gtsn, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtResultToolUsage.class);
        cr.add(Restrictions.eq("gtsn", gtsn));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        List<GtResultToolUsage> resultList = cr.list();
        return resultList;
    }
    
    public GtResultToolUsage saveTool(GtResultToolUsage gtResultToolUsage) throws Exception {
        ZNextId nextId = null;
        GtResultToolUsageHist gtResultToolUsageHist = new GtResultToolUsageHist();
        BeanUtils.copyProperties(gtResultToolUsage, gtResultToolUsageHist);
        
        if (gtResultToolUsage.getUsageSn()== 0) {
            nextId = getNext("GT_RESULT_TOOL_USAGE", gtResultToolUsage.getBusinessUnit(), "USAGE_SN");
            gtResultToolUsage.setUsageSn(nextId.getNextId());
        }
        nextId = getNext("GT_RESULT_TOOL_USAGE_HIST", gtResultToolUsage.getBusinessUnit(), "USAGE_SN");
        gtResultToolUsageHist.setUsageSn(nextId.getNextId());
        
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        try {
            tx.setTimeout(1000);          
            session.saveOrUpdate(gtResultToolUsage);            
            session.save(gtResultToolUsageHist);
            
            tx.commit();
            
            gtResultToolUsage = getGtResultToolUsage(gtResultToolUsage.getUsageSn(), gtResultToolUsage.getBusinessUnit());  //return back record with PK.
            
            session.close();
        } catch (Exception iae) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(iae);
            throw exception;
        }
        return gtResultToolUsage;
    }
    
    public GtResultToolUsage getGtResultToolUsage(long usageSn, String BusinessUnit) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtResultToolUsage.class);
        cr.add(Restrictions.eq("usageSn", usageSn));
        cr.add(Restrictions.eq("businessUnit", BusinessUnit));
        return (GtResultToolUsage) cr.uniqueResult();          
    }
}
