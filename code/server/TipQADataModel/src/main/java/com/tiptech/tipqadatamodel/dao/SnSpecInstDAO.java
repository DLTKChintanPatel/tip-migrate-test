// LINT_TAG 31D1B2334D890852BA88871FBAD3AB9AB161544755280048DE57E0C335A85D19
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GManufacturingChangeRecord;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructionsExt;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Order;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository( value = "SnSpecInstDAO" )
@Transactional
public class SnSpecInstDAO extends BaseDAO{
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO;
    
    public List<SnSpecInstructions> getSpecInstructions(String workOrder, String substWorkOrder, String partNumber, String substPartNumber, String operationCode, String partRev, String substPartRev, Long stepOrder, Long subStepOrder, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnSpecInstructions.class);
        cr.add(Restrictions.eq("operationCode", operationCode));
        cr.add(Restrictions.in("partNumber", new String[]{partNumber, substPartNumber}));
        cr.add(Restrictions.in("workOrder", new String[]{workOrder, substWorkOrder}));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.in("partRevision", new String[]{partRev, substPartRev}));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.or(
                Restrictions.isNull("stepOrder"),
                Restrictions.eq("stepOrder", stepOrder)
            ));
        cr.add(Restrictions.or(
                Restrictions.isNull("stepOrderSub"),
                Restrictions.eq("stepOrderSub", subStepOrder)
            ));
        cr.addOrder(Order.asc("specInstOrder"));
        return cr.list();
    }
    
    public List<SnSpecInstructions> getSnSpecInstructionsForSnTransHist(long snsn, String businessUnit, long revision){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("  SELECT SI.*\n" +
                    "    FROM SN_TRANS_SPEC_INST_REL SREL\n" +
                    "         LEFT JOIN SN_SPEC_INSTRUCTIONS SI\n" +
                    "             ON (    SI.SPEC_INST_SN = SREL.SPEC_INST_SN\n" +
                    "                 AND SI.SPEC_INST_REV = SREL.SPEC_INST_REV\n" +
                    "                 AND SI.BUSINESS_UNIT = SREL.BUSINESS_UNIT)\n" +
                    "   WHERE SREL.SNSN = :snsn AND SREL.REVISION = :revision AND SREL.BUSINESS_UNIT = :businessUnit \n" +
                    "ORDER BY SI.SPEC_INST_ORDER ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addEntity(SnSpecInstructions.class);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("revision", revision);
        query.setParameter("snsn", snsn);
        List<SnSpecInstructions> qlist = query.list();
        return qlist;
    }
    
    public SnSpecInstructionsExt getSpecificInstructionExt(long specInstSn, long specInstRev, String businessUnit, Session session) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "specInstSn", specInstSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "specInstRev", specInstRev));
        return querySingle(SnSpecInstructionsExt.class, conditions, session);
    }
    public SnSpecInstructions getSpecificInstructionDetails(long specInstSn, String businessUnit, Session session) {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "specInstSn", specInstSn));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        SnSpecInstructions response = querySingle(SnSpecInstructions.class, conditions, session);
        if(response != null) {
            SnSpecInstructionsExt ext = getSpecificInstructionExt(response.getSpecInstSn(), response.getSpecInstRev(), response.getBusinessUnit(), session);
            if(ext != null) {
                BeanUtils.copyProperties(ext, response);
            }
        }
        return response;
    }
    
    public Boolean saveOrUpdateSnSpecInstruction(SnSpecInstructions oldInstructionRecord, SnSpecInstructions newInstructionRecord){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try{
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.update(oldInstructionRecord);
            
            SnSpecInstructionsExt extensionProperties = new SnSpecInstructionsExt();
            BeanUtils.copyProperties(newInstructionRecord, extensionProperties);
            
            
            session.save(newInstructionRecord);
            
            SnSpecInstructions instruction = getSpecificInstructionDetails(
                    newInstructionRecord.getSpecInstSn(),
                    newInstructionRecord.getBusinessUnit(),
                    session
            );
            extensionProperties.setSnSpecInstructionsPk(instruction.getSnSpecInstructionsPk());
            session.save(extensionProperties);
            
            GManufacturingChangeRecord changeEvent = manufacturingPlanDAO.getUpdatedChangedEvent(session, extensionProperties.getPlanNumber(), extensionProperties.getPlanRevision(),
                    "S", extensionProperties.getPlanApprovalStatus(), newInstructionRecord.getWhoModified(), newInstructionRecord.getDateModified());
            
            if(changeEvent != null) {
                session.saveOrUpdate(changeEvent);
            }
            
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
}
