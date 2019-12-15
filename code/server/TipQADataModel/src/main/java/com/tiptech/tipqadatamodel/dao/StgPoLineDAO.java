// LINT_TAG 9EEC431A9D3EDC264C36AE28B3B5927DBFEAA95E266EFA7D72293DFD3343DCFD
package com.tiptech.tipqadatamodel.dao;
import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.RiPoLineShipment;
import com.tiptech.tipqadatamodel.domain.StgClauseCode;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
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

import java.io.IOException;
import java.sql.SQLException;
import java.util.Date;
import java.util.List;
import java.util.Objects;
import org.hibernate.SQLQuery;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "StgPoLineDAO")
@Transactional
public class StgPoLineDAO {
    final static Logger logger = LogManager.getLogger(StgPoLineItem.class);
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    DateUtils dateUtils;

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

    public Boolean savePoLine(StgPoLineItem poLine, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        Transaction tx = null;

        Session session = sessionFactory.openSession();
        try{
           validatePoLine(poLine,logId, agentInfo, logs);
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Po Line: "
                + poLine.getPoLine() + " Po Number" + poLine.getPoNumber(), logs);

            }
            response = true;
        }
        catch (Exception e) {
            poLine.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved Po Line: "
                    + poLine.getPoLine() + " Po Number" + poLine.getPoNumber(), logs);
            if (tx != null) {
                tx.rollback();
            }
            
            throw e;

        } finally {
            session.close();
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


    public RiPoLineShipment getPoLineShipment(String businessUnit,String poNumber,long poLine,long releaseNum, long shipmentNum ) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiPoLineShipment.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("poNumber", poNumber));
        cr.add(Restrictions.eq("poLine", poLine));
        cr.add(Restrictions.eq("releaseNum", releaseNum));
        cr.add(Restrictions.eq("shipmentNum", shipmentNum));
        RiPoLineShipment poLineShipment = (RiPoLineShipment) cr.uniqueResult();
        return poLineShipment;
    }


    public Boolean saveClauseCode(StgClauseCode stgClauseCode, Boolean isNewRecord, long logId, AgentInfoDTO agentInfo,
                                  List<AgentLogDTO> logs)throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            validationClauseCode(stgClauseCode,logId, agentInfo, logs);
            if (stgClauseCode.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(stgClauseCode);
                } else {
                    session.update(stgClauseCode);
                }
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved StgClauseCode" + stgClauseCode.getClauseCode(), logs);
            }
            response = true;
        }
        catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved StgClauseCode"
                    + stgClauseCode.getClauseCode() + "; Exception: " + e.getMessage(), logs);
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
        finally {
            session.close();
        }
        return  response;
    }

    public Boolean savePoLineItemClasue(StgPoLineItemClause stgPoLineItemClause, Boolean isNewRecord,long logId,
                                        AgentInfoDTO agentInfo, List<AgentLogDTO> logs)throws Exception {
        Boolean response = false;
        Transaction tx = null;
        Session session = sessionFactory.openSession();

        try {
            validatePoLineItemClause(stgPoLineItemClause,logId, agentInfo, logs);
            if (stgPoLineItemClause.getAgentStat().getValue() <= EnumTypes.AGENT_STAT.WARNING.getValue()) {
                tx = session.beginTransaction();
                tx.setTimeout(1000);
                if (isNewRecord) {
                    session.save(stgPoLineItemClause);
                } else {
                    session.update(stgPoLineItemClause);
                }
                tx.commit();
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Stg Po Line Item Clause Code: " + stgPoLineItemClause.getPoLineItemClauseId(),logs);
            }
            response = true;
        }
        catch (Exception e) {
            stgPoLineItemClause.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved Stg Po Line Item Clause Code: "
                    + stgPoLineItemClause.getPoLineItemClauseId() + "; Exception: " + e.getMessage(),logs);
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        }
        finally {
            session.close();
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
        Criteria cr  = session.createCriteria(GClauseCode.class);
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
    public void deletePoLineItemClause(long pk){
        if(pk == 0) {
            return;
        }
        Session session = null;
        Transaction tx = null;
        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            StringBuilder sb = new StringBuilder(200);
            sb.append("DELETE FROM RI_PO_LINE_ITEM_CLAUSE WHERE RI_PO_LINE_ITEM_CLAUSE_PK = :PK");
            SQLQuery query = session.createSQLQuery(sb.toString());
            query.setParameter("PK", pk);
            query.executeUpdate();
            tx.commit();
        } catch(Exception e){
            if(tx != null){
                tx.rollback();
            }
            throw e;
        } finally {
            if(session != null) {
                session.close();
            }
        }
        return;
    }
   
    RiPoLineItemClause getPolineItemClause(String businessUnit, String poNumber, long poLine, String clauseCode ) {
        Session session = null;
        Transaction tx = null;
        try {
        session = sessionFactory.openSession();
        tx = session.beginTransaction();
        tx.setTimeout(1000);
        Criteria cr  = session.createCriteria(RiPoLineItemClause.class);
        cr.add(Restrictions.eq("businessUnit",businessUnit));
        cr.add(Restrictions.eq("clauseCode",clauseCode));
        cr.add(Restrictions.eq("poNumber",poNumber));
        cr.add(Restrictions.eq("poLine", poLine));

        RiPoLineItemClause riPoLineItemClause = (RiPoLineItemClause) cr.uniqueResult();
        if(Objects.isNull(riPoLineItemClause)) {
            riPoLineItemClause = new RiPoLineItemClause();
            // riPoLineItemClause.setR("A");
            riPoLineItemClause.setClauseCode(clauseCode);
            riPoLineItemClause.setBusinessUnit(businessUnit);
            riPoLineItemClause.setPoNumber(poNumber);
            riPoLineItemClause.setPoLine(poLine);
        }
        tx.commit();
        
        return riPoLineItemClause;
        } catch (Exception e) {
            if (tx!=null) {
                tx.rollback();
            }
            throw e;
        } finally {
            if (session != null) {
                session.close();
            }
            
        }
        
    }


    private void validatePoLine(StgPoLineItem poLine, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
            Date currentTime = dateUtils.getCurrentDBDate();
            poLine.setPoNumber(poLine.validate("PO_NUMBER", poLine.getPoNumber(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setBusinessUnit(poLine.validate("BUSINESS_UNIT", poLine.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setPartNumber(poLine.validate("PART_NUMBER", poLine.getPartNumber(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setPartRevision(poLine.validate("PART_REVISION", poLine.getPartRevision(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setSupplier(poLine.validate("SUPPLIER", poLine.getSupplier(), 30, true, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setSiteCode(poLine.validate("SITE_CODE", poLine.getSiteCode(), 15, false, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setSupplierPartNumber(poLine.validate("SUPPLIER_PART_NUMBER", poLine.getSupplierPartNumber(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setPoLineStatus(poLine.validate("PO_LINE_STATUS", poLine.getPoLineStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setInspRequired(poLine.validate("INSP_REQUIRED", poLine.getInspRequired(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setPurchaseType(poLine.validate("PURCHASE_TYPE", poLine.getPurchaseType(), 1, false, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setMfgPartNumber(poLine.validate("MFG_PART_NUMBER", poLine.getMfgPartNumber(), 50, false, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setContractHeader(poLine.validate("CONTRACT_HEADER", poLine.getContractHeader(), 40, false, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setPriorityRating(poLine.validate("PRIORITY_RATING", poLine.getPriorityRating(), 30, false, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setrStatus(poLine.validate("R_STATUS", poLine.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setTransType(poLine.validate("TRANS_TYPE", poLine.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setHostMrpType(poLine.validate("HOST_MRP_TYPE", poLine.getHostMrpType(), 12, false, logId, agentInfo, agentLog, currentTime, logs));
            poLine.setHostOrganization(poLine.validate("HOST_ORGANIZATION", poLine.getHostOrganization(), 10, (!"TIPQA".equals(agentInfo.getMrpType())), logId, agentInfo, agentLog, currentTime, logs));

    }

    private void validationClauseCode(StgClauseCode clauseCode,long logId, AgentInfoDTO agentInfo,
                                      List<AgentLogDTO> logs) throws IOException, SQLException {
        Date currentTime = dateUtils.getCurrentDBDate();
        clauseCode.setBusinessUnit(clauseCode.validate("BUSINESS_UNIT", clauseCode.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        clauseCode.setClauseCode(clauseCode.validate("CLAUSE_CODE", clauseCode.getClauseCode(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        clauseCode.setClauseDesc(clauseCode.validate("CLAUSE_DESC", clauseCode.getClauseDesc(), 100, false, logId, agentInfo, agentLog, currentTime, logs));
        clauseCode.setrStatus(clauseCode.validate("R_STATUS", clauseCode.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        clauseCode.setTransType(clauseCode.validate("TRANS_TYPE", clauseCode.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        clauseCode.setAttachmentFileName(clauseCode.validate("ATTACHMENT_FILE_NAME", clauseCode.getAttachmentFileName(), 100, false, logId, agentInfo, agentLog, currentTime, logs));
        clauseCode.setHostMrpType(clauseCode.validate("HOST_MRP_TYPE", clauseCode.getHostMrpType(), 12, false, logId, agentInfo, agentLog, currentTime, logs));
        clauseCode.setHostOrganization(clauseCode.validate("HOST_ORGANIZATION", clauseCode.getHostOrganization(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
    }

    private void validatePoLineItemClause(StgPoLineItemClause poLineItemClause, long logId, AgentInfoDTO agentInfo,
                                          List<AgentLogDTO> logs) throws IOException, SQLException {
        Date currentTime = dateUtils.getCurrentDBDate();
        poLineItemClause.setBusinessUnit(poLineItemClause.validate("BUSINESS_UNIT", poLineItemClause.getBusinessUnit(), 3, true, logId, agentInfo, agentLog, currentTime, logs));
        poLineItemClause.setPoNumber(poLineItemClause.validate("PO_NUMBER", poLineItemClause.getPoNumber(), 20, true, logId, agentInfo, agentLog, currentTime, logs));
        poLineItemClause.setClauseCode(poLineItemClause.validate("CLAUSE_CODE", poLineItemClause.getClauseCode(), 20, false, logId, agentInfo, agentLog, currentTime, logs));
        poLineItemClause.setClauseDesc(poLineItemClause.validate("CLAUSE_DESC", poLineItemClause.getClauseDesc(), 100, false, logId, agentInfo, agentLog, currentTime, logs));
        poLineItemClause.setrStatus(poLineItemClause.validate("R_STATUS", poLineItemClause.getrStatus(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        poLineItemClause.setTransType(poLineItemClause.validate("TRANS_TYPE", poLineItemClause.getTransType(), 1, true, logId, agentInfo, agentLog, currentTime, logs));
        poLineItemClause.setHostMrpType(poLineItemClause.validate("HOST_MRP_TYPE", poLineItemClause.getHostMrpType(), 12, false, logId, agentInfo, agentLog, currentTime, logs));
        poLineItemClause.setHostOrganization(poLineItemClause.validate("HOST_ORGANIZATION", poLineItemClause.getHostOrganization(), 10, false, logId, agentInfo, agentLog, currentTime, logs));
    }
//
//

}
