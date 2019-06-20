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

import java.io.IOException;
import java.sql.SQLException;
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
           validatePoLine(poLine,logId, agentInfo);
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

//    public List<StgPoLineShipment> getPoLineShipments(String businessUnit) {
//        Session session = sessionFactory.getCurrentSession();
//        Criteria cr = session.createCriteria(StgPoLineShipment.class);
//        cr.add(Restrictions.eq("businessUnit", businessUnit));
//        cr.add(Restrictions.eq("rStatus", "A"));
//        String transType[] = {"A", "U", "D"};
//        cr.add(Restrictions.in("transType", transType));
//        List<StgPoLineShipment> response = (List<StgPoLineShipment>) cr.list();
//        return  response;
//    }

//    public Boolean savePoLineShipment(StgPoLineShipment poLineShipment, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo) throws Exception{
//        Boolean response = false;
//        Transaction tx = null;
//        Session session = sessionFactory.openSession();
//
//        try {
//            validatePoLineShipment(poLineShipment, logId, agentInfo);
//            if (poLineShipment.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
//                tx = session.beginTransaction();
//                tx.setTimeout(1000);
//
//                if (isNewRecord) {
//                    session.save(poLineShipment);
//                }
//                else{
//                    session.update(poLineShipment);
//                }
//
//                tx.commit();
//                session.close();
//                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
//                        "Saved Po Line Shipment: " + poLineShipment.getPoNumber());
//            }
//            response = true;
//        }
//        catch (Exception e) {
//            poLineShipment.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
//            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                    "Saved Po Line Shipment: " + poLineShipment.getPoNumber() + "; Exception: " + e.getMessage());
//            if (tx != null) {
//                tx.rollback();
//            }
//            session.close();
//            throw e;
//
//        }
//        return response;
//    }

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
            validationClauseCode(stgClauseCode,logId, agentInfo);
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
            validatePoLineItemClause(stgPoLineItemClause,logId, agentInfo);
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


    private void validatePoLine(StgPoLineItem poLine, long logId, AgentInfoDTO agentInfo) throws SQLException, IOException {
            poLine.setPoNumber(poLine.validate("PO_NUMBER", poLine.getPoNumber(), 20, true, logId, agentInfo, agentLog));
            poLine.setBusinessUnit(poLine.validate("BUSINESS_UNIT", poLine.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
            poLine.setPartNumber(poLine.validate("PART_NUMBER", poLine.getPartNumber(), 8, false, logId, agentInfo, agentLog));
            poLine.setPartRevision(poLine.validate("PART_REVISION", poLine.getPartRevision(), 8, false, logId, agentInfo, agentLog));
            poLine.setSupplier(poLine.validate("SUPPLIER", poLine.getSupplier(), 8, false, logId, agentInfo, agentLog));
            poLine.setSiteCode(poLine.validate("SITE_CODE", poLine.getSiteCode(), 50, false, logId, agentInfo, agentLog));
            poLine.setSupplierPartNumber(poLine.validate("SUPPLIER_PART_NUMBER", poLine.getSupplierPartNumber(), 10, false, logId, agentInfo, agentLog));
            poLine.setPoLineStatus(poLine.validate("PO_LINE_STATUS", poLine.getPoLineStatus(), 30, true, logId, agentInfo, agentLog));
            poLine.setInspRequired(poLine.validate("INSP_REQUIRED", poLine.getInspRequired(), 15, false, logId, agentInfo, agentLog));
            poLine.setPurchaseType(poLine.validate("PURCHASE_TYPE", poLine.getPurchaseType(), 50, false, logId, agentInfo, agentLog));
            poLine.setMfgPartNumber(poLine.validate("MFG_PART_NUMBER", poLine.getMfgPartNumber(), 1, true, logId, agentInfo, agentLog));
            poLine.setContractHeader(poLine.validate("CONTRACT_HEADER", poLine.getContractHeader(), 1, false, logId, agentInfo, agentLog));
            poLine.setPriorityRating(poLine.validate("PRIORITY_RATING", poLine.getPriorityRating(), 1, false, logId, agentInfo, agentLog));
            poLine.setrStatus(poLine.validate("R_STATUS", poLine.getrStatus(), 50, false, logId, agentInfo, agentLog));
            poLine.setTransType(poLine.validate("TRANS_TYPE", poLine.getTransType(), 40, false, logId, agentInfo, agentLog));
            poLine.setHostMrpType(poLine.validate("HOST_MRP_TYPE", poLine.getHostMrpType(), 30, false, logId, agentInfo, agentLog));
            poLine.setHostOrganization(poLine.validate("HOST_ORGANIZATION", poLine.getHostOrganization(), 1, true, logId, agentInfo, agentLog));

    }

    private void validationClauseCode(StgClauseCode clauseCode,long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        clauseCode.setBusinessUnit(clauseCode.validate("BUSINESS_UNIT", clauseCode.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        clauseCode.setClauseCode(clauseCode.validate("CLAUSE_CODE", clauseCode.getClauseCode(), 20, true, logId, agentInfo, agentLog));
        clauseCode.setClauseDesc(clauseCode.validate("CLAUSE_DESC", clauseCode.getClauseDesc(), 100, false, logId, agentInfo, agentLog));
        clauseCode.setrStatus(clauseCode.validate("R_STATUS", clauseCode.getrStatus(), 1, true, logId, agentInfo, agentLog));
        clauseCode.setTransType(clauseCode.validate("TRANS_TYPE", clauseCode.getTransType(), 1, true, logId, agentInfo, agentLog));
        clauseCode.setAttachmentFileName(clauseCode.validate("ATTACHMENT_FILE_NAME", clauseCode.getAttachmentFileName(), 100, false, logId, agentInfo, agentLog));
        clauseCode.setHostMrpType(clauseCode.validate("HOST_MRP_TYPE", clauseCode.getHostMrpType(), 12, false, logId, agentInfo, agentLog));
        clauseCode.setHostOrganization(clauseCode.validate("HOST_ORGANIZATION", clauseCode.getHostOrganization(), 10, false, logId, agentInfo, agentLog));
    }

    private void validatePoLineItemClause(StgPoLineItemClause poLineItemClause, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        poLineItemClause.setBusinessUnit(poLineItemClause.validate("BUSINESS_UNIT", poLineItemClause.getBusinessUnit(), 3, true, logId, agentInfo, agentLog));
        poLineItemClause.setPoNumber(poLineItemClause.validate("PO_NUMBER", poLineItemClause.getPoNumber(), 20, true, logId, agentInfo, agentLog));
        poLineItemClause.setClauseCode(poLineItemClause.validate("CLAUSE_CODE", poLineItemClause.getClauseCode(), 20, false, logId, agentInfo, agentLog));
        poLineItemClause.setClauseDesc(poLineItemClause.validate("CLAUSE_DESC", poLineItemClause.getClauseDesc(), 100, false, logId, agentInfo, agentLog));
        poLineItemClause.setrStatus(poLineItemClause.validate("R_STATUS", poLineItemClause.getrStatus(), 1, true, logId, agentInfo, agentLog));
        poLineItemClause.setTransType(poLineItemClause.validate("TRANS_TYPE", poLineItemClause.getTransType(), 1, true, logId, agentInfo, agentLog));
        poLineItemClause.setHostMrpType(poLineItemClause.validate("HOST_MRP_TYPE", poLineItemClause.getHostMrpType(), 12, false, logId, agentInfo, agentLog));
        poLineItemClause.setHostOrganization(poLineItemClause.validate("HOST_ORGANIZATION", poLineItemClause.getHostOrganization(), 10, false, logId, agentInfo, agentLog));
    }
//
//

}
