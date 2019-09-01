// LINT_TAG 4C5334FE6F2B9900137D2C1D2F6FEE94F50D509FE926C7F119C464917F77DE93
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
//import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;


@Repository(value = "InterfaceCronsDAO")
@Transactional
public class InterfaceCronsDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceCronsDAO.class);

    @Autowired
    private BusinessUnitDAO businessUnitDAO;


    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private AgentLog agentLog;

    public void addInitializationLog(String agentName, long logId, AgentInfoDTO agentInfo) throws Exception {
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started " + agentName);
    }

    public void pushExceptionLog(List<AgentLogDTO> logs, long logId, String agentName, Exception e) {
        agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceCronsDAO.processAgent" + agentName + " Exception: " + e.getMessage(), logs);
    }

    public Boolean processAgentRiRoutings(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String agentName) throws Exception {

        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

        String tableName = agentInfo.getAgentOptions().riRoutingsOptions.tableName;

        if ("F".equals(businessUnit.getActivateOutboundPoRouting())) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Create Outbound Purchase Detail Routing Records not enabled in AC\\Admin\\Product Setup\\Business Unit", logs);
            return false;
        }
        
        //sessionFactior  .. get factory
        //Session sessionForInterface = SessionFactory.openSession();

        evaluatePoDetailsForRoutingCron(businessUnit, tableName, logId, logs);
        evaluateItemMasterForRoutingCron(agentInfo, businessUnit, tableName, logId, logs);
        evaluateClauseCodesForRoutingCron(agentInfo, businessUnit, tableName, logId, logs);
        evaluatePartGroupsForRoutingCron(agentInfo, businessUnit, tableName, logId, logs);
        evaluateCommodityCodesForRoutingCron(agentInfo, businessUnit, tableName, logId, logs);

        
        //close sessionForInterface in finally 
        return true;
    }
    
    private void evaluateCommodityCodesForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, String tableName, long logId, List<AgentLogDTO> logs) throws Exception {
        Transaction tx = null;
        Session session = null;
        int commodityCodesProcessCount = 0;

        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            List<Object[]> commodityCodesList = getCommodityCodesForRoutingCron(agentInfo, businessUnit, session);

            for (Object[] element : commodityCodesList) {
                String businessUnitName = (String) element[0];
                String poNumber = (String) element[1];
                Long poLine = ((BigDecimal) element[2]).longValue();
                String partNumber = (String) element[3];
                String partRevision = (String) element[4];
                String poLineStatus = (String) element[8];
                String insRequired = (String) element[9];
                String routeCodeSn = (String) element[12];
                Long transId = ((BigDecimal) element[35]).longValue();;
                String partGroup = (String) element[37];


                Boolean response = addRowsInTable(tableName, businessUnitName, poNumber, poLine, poLineStatus, routeCodeSn,
                        partNumber, partRevision, partGroup, insRequired, session, logId, logs);

                if (response) {
                    commodityCodesProcessCount++;
                }

                updateRiRoutingsTransTmp(transId, businessUnitName, session);

            }

            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Processing " + commodityCodesProcessCount +" Purchase Detail records", logs);
            session.close();
        }

    }

    private List<Object[]> getCommodityCodesForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, Session session) throws Exception {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" select rp.*, rr.trans_id, gi.COMM_REF_NUM, gi.PART_GROUP ");
        sql.append(" from ri_routings_trans_tmp rr left outer join G_ITEM_MASTER GI ");
        sql.append(" on gi.part_group = rr.part_group and gi.business_Unit in (:BU, :MBU) ");
        sql.append(" left outer join ri_po_line_item rp  ");
        sql.append(" on COALESCE(rp.ALT_MAT_NUM,rp.PART_NUMBER) = gi.part_number ");
        sql.append(" and rp.business_unit = :BU ");
        sql.append(" and ((RIROUTING_LAST_RUN_DATE < :RUN_DATE) or (RIROUTING_LAST_RUN_DATE is null)) ");
        sql.append(" where rr.TRANS_TYPE = :TRANS_TYPE and rr.r_status = 'P' ");
        sql.append(" and rr.BUSINESS_UNIT = :BU ");
        sql.append(" and rp.R_STATUS = 'A' ");
        sql.append(" order by rp.PO_NUMBER, rp.PO_LINE; ");

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MBU", businessUnit.getParentBu());
        query.setParameter("RUN_DATE",agentInfo.getLastRunTime());
        query.setParameter("TRANS_TYPE", "P");

        List<Object[]> commodityCodesList = query.list();
        return commodityCodesList;
    }
    
    
    private void evaluatePartGroupsForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, String tableName, long logId, List<AgentLogDTO> logs) throws Exception {
        Transaction tx = null;
        Session session = null;
        int partGroupsProcessCount = 0;

        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            List<Object[]> partGroupsList = getPartGroupsForRoutingCron(agentInfo, businessUnit, session);

            for (Object[] element : partGroupsList) {
                String businessUnitName = (String) element[0];
                String poNumber = (String) element[1];
                Long poLine = ((BigDecimal) element[2]).longValue();
                String partNumber = (String) element[3];
                String partRevision = (String) element[4];
                String poLineStatus = (String) element[8];
                String insRequired = (String) element[9];
                String routeCodeSn = (String) element[12];
                Long transId = ((BigDecimal) element[35]).longValue();;
                String partGroup = (String) element[37];


                Boolean response = addRowsInTable(tableName, businessUnitName, poNumber, poLine, poLineStatus, routeCodeSn,
                        partNumber, partRevision, partGroup, insRequired, session, logId, logs);

                if (response) {
                    partGroupsProcessCount++;
                }

                updateRiRoutingsTransTmp(transId, businessUnitName, session);

            }

            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Processing " + partGroupsProcessCount +" Purchase Detail records", logs);
            session.close();
        }

    }

    private List<Object[]> getPartGroupsForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, Session session) throws Exception {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" select rp.*, rr.trans_id, gi.COMM_REF_NUM, gi.PART_GROUP ");
        sql.append(" from ri_routings_trans_tmp rr left outer join G_ITEM_MASTER GI ");
        sql.append(" on  gi.comm_ref_num = rr.comm_ref_num and gi.business_Unit in (:BU, :MBU) ");
        sql.append(" left outer join ri_po_line_item rp ");
        sql.append(" on COALESCE(rp.ALT_MAT_NUM,rp.PART_NUMBER) = gi.part_number ");
        sql.append(" and rp.business_unit = :BU ");
        sql.append(" and ((RIROUTING_LAST_RUN_DATE < :RUN_DATE) or (RIROUTING_LAST_RUN_DATE is null)) ");
        sql.append(" where rr.TRANS_TYPE = :TRANS_TYPE and rr.r_status = 'P' ");
        sql.append(" and rr.BUSINESS_UNIT = :BU ");
        sql.append(" and rp.R_STATUS = 'A' ");
        sql.append(" order by rp.PO_NUMBER, rp.PO_LINE; ");

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MBU", businessUnit.getParentBu());
        query.setParameter("RUN_DATE",agentInfo.getLastRunTime() );
        query.setParameter("TRANS_TYPE","P" );

        List<Object[]> partGroupsList = query.list();
        return partGroupsList;
    }
    
    private void evaluateClauseCodesForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, String tableName, long logId, List<AgentLogDTO> logs) throws Exception {
        Transaction tx = null;
        Session session = null;
        int clauseCodesProcessCount = 0;

        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            List<Object[]> clauseCodesList = getClauseCodesForRoutingCron(agentInfo, businessUnit, session);

            for (Object[] element : clauseCodesList) {
                String businessUnitName = (String) element[0];
                String poNumber = (String) element[1];
                Long poLine = ((BigDecimal) element[2]).longValue();
                String partNumber = (String) element[3];
                String partRevision = (String) element[4];
                String poLineStatus = (String) element[8];
                String insRequired = (String) element[9];
                String routeCodeSn = (String) element[12];
                Long transId = ((BigDecimal) element[35]).longValue();;
                String partGroup = (String) element[37];


                Boolean response = addRowsInTable(tableName, businessUnitName, poNumber, poLine, poLineStatus, routeCodeSn,
                        partNumber, partRevision, partGroup, insRequired, session, logId, logs);

                if (response) {
                    clauseCodesProcessCount++;
                }

                updateRiRoutingsTransTmp(transId, businessUnitName, session);

            }

            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Processing " + clauseCodesProcessCount +" Purchase Detail records", logs);
            session.close();
        }

    }

    private List<Object[]> getClauseCodesForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, Session session) throws Exception {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" select rp.*, rr.trans_id, gi.COMM_REF_NUM, gi.PART_GROUP ");
        sql.append(" from ri_routings_trans_tmp rr left join RI_PO_LINE_ITEM_CLAUSE RC ");
        sql.append(" on rr.CLAUSE_CODE = rc.CLAUSE_CODE and rr.BUSINESS_UNIT = rc.BUSINESS_UNIT  ");
        sql.append(" left outer join ri_po_line_item rp on rc.business_unit = rp.business_unit ");
        sql.append(" and rc.PO_NUMBER = rp.PO_NUMBER  ");
        sql.append(" and rc.PO_LINE = rp.PO_LINE ");
        sql.append(" left outer join G_ITEM_MASTER gi ");
        sql.append(" on COALESCE(rp.ALT_MAT_NUM,rp.PART_NUMBER) = gi.part_number ");
        sql.append(" and gi.business_Unit in (:BU, :MBU) ");
        sql.append(" where rr.TRANS_TYPE = :TRANS_TYPE and rr.r_status = 'P' ");
        sql.append(" and rr.BUSINESS_UNIT = :BU ");
        sql.append(" and rp.R_STATUS = 'A' ");
        sql.append(" and ((RIROUTING_LAST_RUN_DATE < :RUN_DATE) or (RIROUTING_LAST_RUN_DATE is null)) ");
        sql.append(" order by rp.PO_NUMBER, rp.PO_LINE; ");

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MBU", businessUnit.getParentBu());
        query.setParameter("RUN_DATE",agentInfo.getLastRunTime());
        query.setParameter("TRANS_TYPE", "P");

        List<Object[]> clauseCodesList = query.list();
        return clauseCodesList;
    }
    
    private void evaluateItemMasterForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, String tableName, long logId, List<AgentLogDTO> logs) throws Exception {
        Transaction tx = null;
        Session session = null;
        int itemMasterProcessCount = 0;

        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            List<Object[]> itemMasterList = getItemMasterForRoutingCron(agentInfo, businessUnit, session);

            for (Object[] element : itemMasterList) {
                String businessUnitName = (String) element[0];
                String poNumber = (String) element[1];
                Long poLine = ((BigDecimal) element[2]).longValue();
                String partNumber = (String) element[3];
                String partRevision = (String) element[4];
                String poLineStatus = (String) element[8];
                String insRequired = (String) element[9];
                String routeCodeSn = (String) element[12];
                Long transId = ((BigDecimal) element[35]).longValue();;
                String partGroup = (String) element[37];


                Boolean response = addRowsInTable(tableName, businessUnitName, poNumber, poLine, poLineStatus, routeCodeSn,
                        partNumber, partRevision, partGroup, insRequired, session, logId, logs);

                if (response) {
                    itemMasterProcessCount++;
                }

                updateRiRoutingsTransTmp(transId, businessUnitName, session);

            }

            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Processing " + itemMasterProcessCount +" Purchase Detail records", logs);
            session.close();
        }
    }
    private List<Object[]> getItemMasterForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, Session session) throws Exception {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" select rp.*, rr.trans_id, gi.COMM_REF_NUM, gi.PART_GROUP ");
        sql.append(" from ri_routings_trans_tmp rr left outer join ri_po_line_item rp ");
        sql.append(" on rr.part_number = COALESCE(rp.ALT_MAT_NUM,rp.PART_NUMBER) and rr.business_unit = rp.business_unit ");
        sql.append(" and ((RIROUTING_LAST_RUN_DATE < :RUN_DATE) or (RIROUTING_LAST_RUN_DATE is null)) ");
        sql.append(" left outer join G_ITEM_MASTER gi  ");
        sql.append(" on COALESCE(rp.ALT_MAT_NUM,rp.PART_NUMBER) = gi.part_number ");
        sql.append(" and gi.business_Unit in (:BU, :MBU) ");
        sql.append(" where rr.TRANS_TYPE = 'I' ");
        sql.append(" and rr.r_status = 'P' ");
        sql.append(" and rr.BUSINESS_UNIT = :BU ");
        sql.append(" and rp.R_STATUS = 'A' ");
        sql.append(" order by rp.PO_NUMBER, rp.PO_LINE ");

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MBU", businessUnit.getParentBu());
        query.setParameter("RUN_DATE",agentInfo.getLastRunTime());

        List<Object[]> itemMasterList = query.list();
        return itemMasterList;
    }

    private void evaluatePoDetailsForRoutingCron(GBusinessUnit businessUnit, String tableName, long logId, List<AgentLogDTO> logs) throws Exception {
        Transaction tx = null;
        Session session = null;
        int poDetailProcessCount = 0;

        try {
            session = sessionFactory.openSession();
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            List<Object[]> poDetailList = getPoDetailsForRoutingCron(businessUnit, session);

            for (Object[] element : poDetailList) {
                String businessUnitName = (String) element[0];
                String poNumber = (String) element[1];
                Long poLine = ((BigDecimal) element[2]).longValue();
                String partNumber = (String) element[3];
                String partRevision = (String) element[4];
                String poLineStatus = (String) element[8];
                String insRequired = (String) element[9];
                String routeCodeSn = (String) element[12];
                Long transId = ((BigDecimal) element[35]).longValue();;
                String partGroup = (String) element[37];


                Boolean response = addRowsInTable(tableName, businessUnitName, poNumber, poLine, poLineStatus, routeCodeSn,
                        partNumber, partRevision, partGroup, insRequired, session, logId, logs);

                if (response) {
                    poDetailProcessCount++;
                }

                updateRiRoutingsTransTmp(transId, businessUnitName, session);

            }

            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Processing " + poDetailProcessCount +" Purchase Detail records", logs);
            session.close();
        }

    }

    private List<Object[]> getPoDetailsForRoutingCron(GBusinessUnit businessUnit, Session session) throws Exception {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT rp.*,  rr.trans_id, gi.COMM_REF_NUM, gi.PART_GROUP ");
        sql.append(" from ri_po_line_item rp, ri_routings_trans_tmp rr, G_ITEM_MASTER gi ");
        sql.append(" where rr.TRANS_TYPE = 'P' ");
        sql.append(" and rr.r_status = 'P' ");
        sql.append(" and rp.R_STATUS = 'A' ");
        sql.append(" and rr.BUSINESS_UNIT = :BU ");
        sql.append(" and gi.part_number = COALESCE(rp.ALT_MAT_NUM,rp.PART_NUMBER) ");
        sql.append(" and gi.business_Unit in (:BU, :MBU) ");
        sql.append(" and rp.po_number = rr.po_number ");
        sql.append(" and rp.RELEASE_NUM = rr.RELEASE_NUM ");
        sql.append(" and rp.po_line = rr.po_line ");
        sql.append(" and rp.business_unit = rr.business_unit ");
        sql.append(" and rp.R_STATUS = 'A'; ");

        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BU", businessUnit.getBusinessUnit());
        query.setParameter("MBU", businessUnit.getParentBu());

        List<Object[]> poDetailList = query.list();
        return poDetailList;
    }

    private Boolean addRowsInTable(String tableName, String businessUnit, String poNumber, Long poLine, String poLineStatus, String routeCodeSn,
                                   String partNumber, String partRevision, String partGroup, String insRequired, Session session,
                                   long logId, List<AgentLogDTO> logs) throws Exception {

        if (session == null) {
            //SessionFactory interfaceSessionFactory = HostConnectionUtils.getSessionFactoryForConfiguration("dbType", "connectionUrl", "username", "password");
            //todo use interfaceSessionFactory instead of sessionFactory
            session = sessionFactory.openSession();
        }

        try {
            StringBuilder sb = new StringBuilder(2000);
            sb.append(" INSERT INTO " + tableName + " ( \n" +
                    "   BUSINESS_UNIT, PO_NUMBER, PO_LINE, PO_LINE_STATUS, ROUTE_CODE_SN, PART_NUMBER, PART_REVISION, PART_GROUP, INSP_REQUIRED  \n" +
                    "      ) values (  \n" +
                    "   :BUSINESS_UNIT, :PO_NUMBER, :PO_LINE, :PO_LINE_STATUS, :ROUTE_CODE_SN, :PART_NUMBER, :PART_REVISION, :PART_GROUP, :INSP_REQUIRED  ) ");


            SQLQuery query = session.createSQLQuery(sb.toString());
            query.setParameter("BUSINESS_UNIT", businessUnit);
            query.setParameter("PO_NUMBER", poNumber);
            query.setParameter("PO_LINE", poLine);
            query.setParameter("PO_LINE_STATUS", poLineStatus);
            query.setParameter("ROUTE_CODE_SN", routeCodeSn);
            query.setParameter("PART_NUMBER", partNumber);
            query.setParameter("PART_REVISION", partRevision);
            query.setParameter("PART_GROUP", partGroup);
            query.setParameter("INSP_REQUIRED", insRequired);
            query.executeUpdate();

        } catch (Exception e) {
            agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved PO detail: " + poNumber + "; Exception: " + e.getMessage(), logs);
            return false;
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    private void updateRiRoutingsTransTmp(Long transId, String businessUnit, Session session) {

        StringBuilder sb = new StringBuilder(2000);
        sb.append(" UPDATE RI_ROUTINGS_TRANS_TMP \n" +
                "   SET R_STATUS = :R_STATUS  \n" +
                "   WHERE TRANS_ID = :TRANS_ID AND BUSINESS_UNIT = :BUSINESS_UNIT ");

        if (session == null) {
            session = sessionFactory.getCurrentSession();
        }

        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("TRANS_ID", transId);
        query.setParameter("R_STATUS", "D");
        query.executeUpdate();
    }
}
