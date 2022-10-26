// LINT_TAG 1DA7785E6DE3CAE014ADF68A17CBD1D65BC213D70013255D2AECE00C41D7621C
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
import com.tiptech.tipqadatamodel.dto.ClassValidationDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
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

    @Autowired
    DateUtils dateUtils;

    public List<StgPoLineItem> getPoLines(String businessUnit) {
        List<StgPoLineItem> response = new ArrayList<>();
        Session session = null;
        try {
            session = sessionFactory.openSession();
            Criteria cr = session.createCriteria(StgPoLineItem.class);
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            cr.add(Restrictions.eq("rStatus", "A"));
            String transType[] = {"A", "U", "D"};
            cr.add(Restrictions.in("transType", transType));
            response = (List<StgPoLineItem>) cr.list();
        } catch (Exception e) {
            logger.error("StgPoLineDAO.getPoLines Exception : ", e);
            throw e;
        } finally {
            if(session != null) {
                session.close();
            }
        }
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Saved Record Detail: "
                        + poLine, logs);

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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail" + stgClauseCode, logs);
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
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Saved Record Detail: " + stgPoLineItemClause,logs);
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
        Session session = null;
        List<StgClauseCode> response = new ArrayList<>();
        try {
            session = sessionFactory.openSession();
            Criteria cr = session.createCriteria(StgClauseCode.class);
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            cr.add(Restrictions.eq("rStatus", "A"));
            String transType[] = {"A", "U", "D"};
            cr.add(Restrictions.in("transType", transType));
            response = (List<StgClauseCode>) cr.list();
        } catch (Exception e) {
            logger.error("StgPoLineDAO.getClauseCodes Exception", e);
            throw e;
        } finally {
            if(session != null) {
                session.close();
            }
        }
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
   
    public RiPoLineItemClause getPolineItemClause(String businessUnit, String poNumber, long poLine, String clauseCode, long releaseNum, long shipmentNum ) {
        Session session = null;
        try {
            session = sessionFactory.getCurrentSession();
            Criteria cr  = session.createCriteria(RiPoLineItemClause.class);
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            cr.add(Restrictions.eq("clauseCode", clauseCode));
            cr.add(Restrictions.eq("poNumber", poNumber));
            cr.add(Restrictions.eq("poLine", poLine));
            cr.add(Restrictions.eq("releaseNum", releaseNum));
            cr.add(Restrictions.eq("shipmentNum", shipmentNum));

            List<RiPoLineItemClause> riPoLineItemClauseList = (List<RiPoLineItemClause>) cr.list();
            RiPoLineItemClause riPoLineItemClause = null;
            if (riPoLineItemClauseList.size() > 0) {
                riPoLineItemClause = riPoLineItemClauseList.get(0);
            }
            if(Objects.isNull(riPoLineItemClause)) {
                riPoLineItemClause = new RiPoLineItemClause();
                // riPoLineItemClause.setR("A");
                riPoLineItemClause.setClauseCode(clauseCode);
                riPoLineItemClause.setBusinessUnit(businessUnit);
                riPoLineItemClause.setPoNumber(poNumber);
                riPoLineItemClause.setPoLine(poLine);
            }
            return riPoLineItemClause;
        } catch (Exception e) {
            throw e;
        } 
    }

    private List<String> addNotNullColumn(AgentInfoDTO agentInfo) {
        List<String> notNullColumn = null;
        if(!"TIPQA".equals(agentInfo.getMrpType())) {
            notNullColumn = new ArrayList<>();
            notNullColumn.add("hostOrganization");
        }
        return notNullColumn;
    }

    private void validatePoLine(StgPoLineItem poLine, long logId, AgentInfoDTO agentInfo, List<AgentLogDTO> logs)
            throws SQLException, IOException {
            Date currentTime = dateUtils.getCurrentUTCDate();
            ClassValidationDTO validationDto = new ClassValidationDTO(poLine, logId, agentInfo, currentTime, logs, null, addNotNullColumn(agentInfo));
            poLine.validateAllStringColumns(validationDto);
    }

    private void validationClauseCode(StgClauseCode clauseCode,long logId, AgentInfoDTO agentInfo,
                                      List<AgentLogDTO> logs) throws IOException, SQLException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(clauseCode, logId, agentInfo, currentTime, logs);
        clauseCode.validateAllStringColumns(validationDto);
    }

    private void validatePoLineItemClause(StgPoLineItemClause poLineItemClause, long logId, AgentInfoDTO agentInfo,
                                          List<AgentLogDTO> logs) throws IOException, SQLException {
        Date currentTime = dateUtils.getCurrentUTCDate();
        ClassValidationDTO validationDto = new ClassValidationDTO(poLineItemClause, logId, agentInfo, currentTime, logs);
        poLineItemClause.validateAllStringColumns(validationDto);
    }
//
//

}
