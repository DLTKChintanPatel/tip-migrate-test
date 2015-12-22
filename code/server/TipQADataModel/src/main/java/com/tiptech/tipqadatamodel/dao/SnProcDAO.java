/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.SerialNumberDTO;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Objects;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rjw
 */
@Repository
@Transactional
public class SnProcDAO extends BaseDAO {    

    public SnSetup getSnSetup(String businessUnit) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("SELECT * ");
        sb.append("from SN_SETUP  ");
        sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("and SNSETUP_SN = (select Max(SNSETUP_SN)  ");
        sb.append("        	      from SN_SETUP  ");
        sb.append("		     where BUSINESS_UNIT = :BUSINESS_UNIT) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(SnSetup.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        SnSetup snSetup = (SnSetup) query.uniqueResult();
        return snSetup;
    }
    
    public Boolean getInspectionOperation(SnProcRequestDTO aRequest) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GOperation.class);
        cr.add(Restrictions.eq("operationCode", aRequest.getOperationCode()));
        cr.add(Restrictions.eq("businessUnit", aRequest.getBusinessUnit()));
        cr.add(Restrictions.eq("RStatus", "A"));
        GOperation gOperation = (GOperation) cr.uniqueResult();
        return Objects.equals(gOperation.getOpControlInspection(), "T");        
    }
    
    public SnTransCurr getSnTransCurr(SnProcRequestDTO aRequest, SerialNumberDTO serialNumberDTO) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnTransCurr.class);

        if (!StringHelper.isNullorEmpty(serialNumberDTO.getSerialnum())) {
            cr.add(Restrictions.eq("serialnum", serialNumberDTO.getSerialnum()));
        } else {
            if (!StringHelper.isNullorEmpty(aRequest.getWorkOrder())) {
                cr.add(Restrictions.eq("workOrder", aRequest.getWorkOrder()));
            } else {
                cr.add(Restrictions.or(Restrictions.isNull("workOrder"), Restrictions.eq("workOrder", "")));
                if (!StringHelper.isNullorEmpty(aRequest.getHeatCode())) {
                    cr.add(Restrictions.eq("heatCode", aRequest.getHeatCode()));                
                } else {
                    cr.add(Restrictions.or(Restrictions.isNull("heatCode"), Restrictions.eq("heatCode", "")));                    
                }
                if (!StringHelper.isNullorEmpty(aRequest.getDateCode())) {
                    cr.add(Restrictions.eq("dateCode", aRequest.getHeatCode()));                
                } else {
                    cr.add(Restrictions.or(Restrictions.isNull("dateCode"), Restrictions.eq("dateCode", "")));                    
                }
                if (!StringHelper.isNullorEmpty(aRequest.getLotCode())) {
                    cr.add(Restrictions.eq("lotCode", aRequest.getLotCode()));                
                } else {
                    cr.add(Restrictions.or(Restrictions.isNull("lotCode"), Restrictions.eq("lotCode", "")));                    
                }
                if (!StringHelper.isNullorEmpty(aRequest.getTraceCode())) {
                    cr.add(Restrictions.eq("traceCode", aRequest.getTraceCode()));                
                } else {
                    cr.add(Restrictions.or(Restrictions.isNull("traceCode"), Restrictions.eq("traceCode", "")));                    
                }
            }
            cr.add(Restrictions.or(Restrictions.isNull("serialnum"), Restrictions.eq("serialnum", "")));
            
        }        
        cr.add(Restrictions.eq("partNumber", serialNumberDTO.getPartNumber()));
        cr.add(Restrictions.eq("businessUnit", aRequest.getBusinessUnit()));
        return (SnTransCurr) cr.uniqueResult();        
    }

    public void saveSnTransCurr(SnTransCurr snTransCurr) throws Exception {
        Transaction tx = null;
        ZNextId zNextId = null;
        snTransCurr.setRevision(snTransCurr.getRevision() + 1L);
        snTransCurr.setDateModified(dateUtils.getCurrentDBDate());

        Session session = sessionFactory.openSession();
        if (snTransCurr.getSnsn()== 0) {
            zNextId = getNext("SN_TRANS_CURR", snTransCurr.getBusinessUnit(), "SNSN", session);
            snTransCurr.setSnsn(zNextId.getNextId());
            snTransCurr.setRevision(1);
        } else {
            snTransCurr.setRevision(snTransCurr.getRevision() + 1);
        }
        SnTransHist snTransHist = new SnTransHist();
        BeanUtils.copyProperties(snTransHist, snTransCurr);

        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(snTransCurr);
            session.save(snTransHist);
            if (zNextId != null) {
                saveNext(zNextId, session);
            }
            tx.commit();
            session.close();
        } catch (IllegalArgumentException e) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(e);
            throw exception;
        }
    }
    
}
