// LINT_TAG E9F5F6D65CF44CDA29E240706F38EDB370F1F04A5CD8B3D46974E66F7DBEE0CA
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.RiPoLineShipment;
import com.tiptech.tipqadatamodel.domain.StgClauseCode;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.StgPoLineShipment;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;

@Repository(value = "StgPoLineDAO")
@Transactional
public class StgPoLineDAO {
    final static Logger logger = LogManager.getLogger(StgPoLineItem.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    public List<StgPoLineItem> getPoLines(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgPoLineItem.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgPoLineItem> response = (List<StgPoLineItem>) cr.list();
        return response;
    }

    public Boolean savePoLine(StgPoLineItem poLine, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
        Boolean response = false;
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try{
           //@TODO implement validatePoLine(poLine,logId, agentInfo)
            if(poLine.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(poLine);
                }
                else{
                    session.update(poLine);
                }
                tx.commit();
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Po Line: " + poLine.getPoNumber());

            }
            response = true;
        }
        catch (Exception e) {
            poLine.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved commodity: " + poLine.getPoNumber() + "; Exception: " + e.getMessage());

            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;

        }
        return response;
    }

    public RiPoLineItem getPoLine(String businessUnit, String poNumber, long releaseNum, long poLine) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr  = session.createCriteria(RiPoLineItem.class);
        cr.add(Restrictions.eq("businessUnit",businessUnit));
        cr.add(Restrictions.eq("releaseNum",releaseNum));
        cr.add(Restrictions.eq("poNumber",poNumber));
        cr.add(Restrictions.eq("poLine",poLine));

        RiPoLineItem poLineItem = (RiPoLineItem) cr.uniqueResult();
        if(Objects.isNull(poLineItem)) {
            poLineItem = new RiPoLineItem();
            poLineItem.setBusinessUnit(businessUnit);
            poLineItem.setRStatus("A");
            poLineItem.setReleaseNum(releaseNum);
            poLineItem.setPoLine(poLine);
            poLineItem.setPoNumber(poNumber);

        }
        return poLineItem;
    }

    //Po line shipments

    public List<StgPoLineShipment> getPoLineShipments(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgPoLineShipment.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgPoLineShipment> response = (List<StgPoLineShipment>) cr.list();
        return  response;
    }

    public Boolean savePoLineShipment(StgPoLineShipment poLineShipment, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();

        try {
           // validatePoLineShipment(poLineShipment, logId, agentInfo);
            if (poLineShipment.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);

                if (isNewRecord) {
                    session.save(poLineShipment);
                }
                else{
                    session.update(poLineShipment);
                }

                tx.commit();
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Po Line Shipment: " + poLineShipment.getPoNumber());
            }
            response = true;
        }
        catch (Exception e) {
            poLineShipment.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved Po Line Shipment: " + poLineShipment.getPoNumber() + "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;

        }
        return response;
    }

    public RiPoLineShipment getPoLineShipment(String businessUnit,String poNumber,long poLine,long releaseNum) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoLineShipment.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("poNumber", poNumber));
        cr.add(Restrictions.eq("poLine", poLine));
        cr.add(Restrictions.eq("releaseNum", releaseNum));
        RiPoLineShipment poLineShipment = (RiPoLineShipment) cr.uniqueResult();

        if(Objects.isNull(poLineShipment)) {
            poLineShipment = new RiPoLineShipment();

            poLineShipment.setBusinessUnit(businessUnit);
            poLineShipment.setPoLine(poLine);
            poLineShipment.setPoNumber(poNumber);
            poLineShipment.setReleaseNum(releaseNum);
        }
        return poLineShipment;
    }


    public Boolean saveClauseCode(StgClauseCode stgClauseCode, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo)throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            //@TODO impplement validationClauseCode(stgClauseCode,logId, agentInfo)
            if (stgClauseCode.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(stgClauseCode);
                } else {
                    session.save(stgClauseCode);
                }
                tx.commit();
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Stg Clause Code: " + stgClauseCode.getClauseCode());
            }
            response = true;
        }
        catch (Exception e) {
            stgClauseCode.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved STG Clause Code: " + stgClauseCode.getClauseCode() + "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return  response;
    }

    public Boolean savePoLineItemClasue(StgPoLineItemClause stgPoLineItemClause, Boolean isNewRecord,long logId, AgentInfoDTO agentInfo)throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();

        try {
            //@TODO impplement validationClauseCode(stgClauseCode,logId, agentInfo)
            if (stgPoLineItemClause.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(stgPoLineItemClause);
                } else {
                    session.save(stgPoLineItemClause);
                }
                tx.commit();
                session.close();
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Stg Po Line Item Clause Code: " + stgPoLineItemClause.getClauseCode());
            }
            response = true;
        }
        catch (Exception e) {
            stgPoLineItemClause.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Saved STG Po Line Item Clause : " + stgPoLineItemClause.getClauseCode() + "; Exception: " + e.getMessage());
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        return  response;
    }

    public List<StgClauseCode> getClauseCodes(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgClauseCode.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgClauseCode> response = (List<StgClauseCode>) cr.list();
        return response;
    }

    public GClauseCode getClauseCode(String businessUnit, String clauseCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr  = session.createCriteria(GCauseCodes.class);
        cr.add(Restrictions.eq("businessUnit",businessUnit));
        cr.add(Restrictions.eq("clauseCode",clauseCode));

        GClauseCode gClauseCode = (GClauseCode) cr.uniqueResult();
        if(Objects.isNull(gClauseCode)) {
            gClauseCode = new GClauseCode();
            gClauseCode.setRStatus("A");
            gClauseCode.setClauseCode(clauseCode);
            gClauseCode.setBusinessUnit(businessUnit);
        }
        return gClauseCode;
    }


    public List<StgPoLineItemClause> getPolineItemClauses(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(StgPoLineItemClause.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("rStatus", "A"));
        String transType[] = {"A", "U", "D"};
        cr.add(Restrictions.in("transType", transType));
        List<StgPoLineItemClause> response = (List<StgPoLineItemClause>) cr.list();
        return response;
    }

    RiPoLineItemClause getPolineItemClause(String businessUnit, String poNumber, String clauseCode ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr  = session.createCriteria(GCauseCodes.class);
        cr.add(Restrictions.eq("businessUnit",businessUnit));
        cr.add(Restrictions.eq("clauseCode",clauseCode));
        cr.add(Restrictions.eq("poNumber",poNumber));

        RiPoLineItemClause riPoLineItemClause = (RiPoLineItemClause) cr.uniqueResult();
        if(Objects.isNull(riPoLineItemClause)) {
            riPoLineItemClause = new RiPoLineItemClause();
           // riPoLineItemClause.setR("A");
            riPoLineItemClause.setClauseCode(clauseCode);
            riPoLineItemClause.setBusinessUnit(businessUnit);
            riPoLineItemClause.setPoNumber(poNumber);
        }
        return riPoLineItemClause;
    }




//    private void validatePoLine(StgPoLineItem poLine, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {
//        //@TODO implement validate logic
//    }
//
//
//    private void validatePoLineShipment(StgPoLineShipment poLineShipment, long logId,AgentInfoDTO agentInfo) throws SQLException, IOException {
//        //@TODO implement validate logic
//    }
}
