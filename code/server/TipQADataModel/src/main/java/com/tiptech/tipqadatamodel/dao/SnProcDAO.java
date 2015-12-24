/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.SnProcRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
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
    
    public SnTransCurr getSnTransCurr(SnProcRequestDTO aRequest, String dfltReAsgnOpcde) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnTransCurr.class);

        if (!StringHelper.isNullorEmpty(aRequest.getSerialnum())) {
            cr.add(Restrictions.eq("serialnum", aRequest.getSerialnum()));
            if (Objects.equals(dfltReAsgnOpcde, aRequest.getOperationCode())) {
                cr.add(Restrictions.eq("partNumber", aRequest.getComponentPart()));            
            } else {
                cr.add(Restrictions.eq("partNumber", aRequest.getPartNumber()));
            }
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
            cr.add(Restrictions.eq("partNumber", aRequest.getPartNumber()));            
        }        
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
//        BeanUtils.copyProperties(snTransHist, snTransCurr);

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

    public List<GWorkOrderOperationSteps> getNextOperations(SnProcRequestDTO aRequest, String overrideWorkOrder) {
        String workOrder;
        
        if (StringHelper.isNullorEmpty(overrideWorkOrder)) {
            workOrder = aRequest.getWorkOrder();
        } else {
            workOrder = overrideWorkOrder;
        }

        StringBuilder sb = new StringBuilder(300);
        sb.append("select * from G_WORK_ORDER_OPERATION_STEPS ");
        sb.append(" where STEP_SN in (");
        sb.append("   select MAX(STEP_SN) from G_WORK_ORDER_OPERATION_STEPS gwos ");
        sb.append("     where (WORK_ORDER = :WORK_ORDER1) ");
        sb.append("     and ((ALT_OPERATION IS NULL) or (ALT_OPERATION in ('N', ''))) ");
        sb.append("	and (BUSINESS_UNIT = :BUSINESS_UNIT1') ");
        sb.append("	and (ROUTE_REV <= (select ROUTE_REV from G_WORK_ORDERS "); 
        sb.append("	  where (WORK_ORDER = gwos.WORK_ORDER and BUSINESS_UNIT = gwos.BUSINESS_UNIT))) ");
        sb.append("     group by GROUP_ID) ");
        sb.append("and (BUSINESS_UNIT = :BUSINESS_UNIT2') and (R_STATUS = 'A')");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(GWorkOrderOperationSteps.class);
        
        query.setParameter("WORK_ORDER1", workOrder);
        query.setParameter("BUSINESS_UNIT1", aRequest.getBusinessUnit());
        query.setParameter("BUSINESS_UNIT2", aRequest.getBusinessUnit());
        List<GWorkOrderOperationSteps> operationSteps = query.list();
        return operationSteps;           
    }
    
}
