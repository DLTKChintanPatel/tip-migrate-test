package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtMasterUsage;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageDTO;
import com.tiptech.tipqadatamodel.dto.SFEToolUsageRequestDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "SFEToolUsageDAO")
@Transactional
public class SFEToolUsageDAO extends BaseDAO{
    
        public List<SFEToolUsageDTO> getSFEToolUsage(SFEToolUsageRequestDTO req) throws Exception{
        if (req == null){
            return null;//Malformed input.
        }
        StringBuilder sql = new StringBuilder(2048);
        
        Session session = sessionFactory.getCurrentSession();
        //session.beginTransaction();
        SQLQuery query;
        List<SFEToolUsageDTO> response = new ArrayList();
        
        sql.append("SELECT GTU.TOOL_NUM, GT.TOOL_NUM_DESC \n");
        sql.append("FROM GT_MASTER_USAGE GTU \n");
        sql.append("LEFT OUTER JOIN GT_MASTER GT \n");
        sql.append("  ON GTU.BUSINESS_UNIT = GT.BUSINESS_UNIT \n");  
        sql.append("  AND GTU.TOOL_NUM = GT.TOOL_NUM \n");
        sql.append("WHERE GTU.BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND GTU.OPERATION = :operation \n");
        sql.append("AND GTU.STEP_ORDER = :stepOrder \n");
        sql.append("AND GTU.STEP_ORDER_SUB = :stepOrderSub \n");
        sql.append("ORDER BY GTU.TOOL_NUM" );
           
        query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameter("operation", req.getOperationCode());
        query.setParameter("stepOrder", req.getStepOrder());
        query.setParameter("stepOrderSub", req.getStepOrderSub());
                
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        //Convert query response to return type:
        for (Object[] queryResponse : queryResponseList) {
            SFEToolUsageDTO dto = new SFEToolUsageDTO();
            dto.setToolNum((String)queryResponse[0]);
            dto.setToolNumDesc((String)queryResponse[1]);
            response.add(dto);
        }            
        return response;
    }
        
    public GtMasterUsage saveTool(GtMasterUsage gtMasterUsage) throws Exception {
        ZNextId nextId = null;       
        
        if (gtMasterUsage.getGtUsageSn() == 0) {
            nextId = getNext("GT_MASTER_USAGE", gtMasterUsage.getBusinessUnit(), "GT_USAGE_SN");
            gtMasterUsage.setGtUsageSn(nextId.getNextId());
        }
        
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        try {
            tx.setTimeout(1000);          
            session.saveOrUpdate(gtMasterUsage);
            
            tx.commit();
            
            gtMasterUsage = getGtMasterUsage(gtMasterUsage.getGtUsageSn(), gtMasterUsage.getBusinessUnit());  //return back record with PK.
            
        } catch (Exception iae) {
            tx.rollback();
            session.close();
            Exception exception = new Exception(iae);
            throw exception;
        }finally {
            session.close(); 
        }
        return gtMasterUsage;
    }
    
    public GtMasterUsage getGtMasterUsage(long usageSn, String BusinessUnit) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtMasterUsage.class);
        cr.add(Restrictions.eq("gtUsageSn", usageSn));
        cr.add(Restrictions.eq("businessUnit", BusinessUnit));
        return (GtMasterUsage) cr.uniqueResult();          
    }
    
    public List<GtMasterUsage> getGtMasterUsageData(SFEToolUsageDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtMasterUsage.class);
        cr.add(Restrictions.eq("toolNum", req.getToolNum()));
        cr.add(Restrictions.eq("businessUnit", req.getBusinessUnit()));
        cr.add(Restrictions.eq("stepOrder", req.getStepOrder()));
        cr.add(Restrictions.eq("stepOrderSub", req.getStepOrderSub()));
        cr.add(Restrictions.eq("operation", req.getOperation()));
        List<GtMasterUsage> gtMasterUsages = (List<GtMasterUsage>) cr.list();
        return gtMasterUsages;
    }
    
    public void deleteTool(List<GtMasterUsage> gtMasterUsages) throws Exception {
        if (gtMasterUsages != null) {         
            Session session = sessionFactory.openSession();
            Transaction tx = session.beginTransaction();
            try {
                tx.setTimeout(1000);
                if (gtMasterUsages.size() > 0) {
                    for(int i=0; i<gtMasterUsages.size(); i++) {
                        session.delete(gtMasterUsages.get(i));
                    }
                }                
                tx.commit();
            } catch (IllegalArgumentException iae) {
                tx.rollback();
                session.close();
                Exception exception = new Exception(iae);
                throw exception;
            }finally{
                session.close();
            }
        }        
    }
    
}
