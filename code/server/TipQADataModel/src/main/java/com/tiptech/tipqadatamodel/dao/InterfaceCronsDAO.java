// LINT_TAG 9EA2E81436FC13E5BAA3EE8FB62A791D372283410DA013C19D351A228B75C21C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GCommCodeToClauseRel;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GPartGroupToClauseRel;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiPoLineItem;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.GPnToOperationForCronDTO;
import com.tiptech.tipqadatamodel.dto.SnTransHistForCronDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.*;
import static java.util.Objects.isNull;


@Repository(value = "InterfaceCronsDAO")
@Transactional
public class InterfaceCronsDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceCronsDAO.class);

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private PoLineItemDAO poLineItemDAO;

    @Autowired
    private AutoSamplingDAO autoSamplingDAO;

    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private GPartGroupDAO gPartGroupDAO;

    @Autowired
    private GCommCodeDAO gCommCodeDAO;

    public void addInitializationLog(String agentName, long logId, AgentInfoDTO agentInfo) throws Exception {
        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started " + agentName);
    }

    public void pushExceptionLog(AgentInfoDTO agentInfo, List<AgentLogDTO> logs, long logId, String agentName, Exception e) {
        String stackTrace =  AgentUtil.getStackTraceMessage(e);
        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "InterfaceCronsDAO.processAgent" + agentName + " Exception: " + e.getMessage(), logs, stackTrace);
    }

    public Boolean processAgentRiRoutings(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String agentName) throws Exception {

        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

        String tableName = agentInfo.getAgentOptions().riRoutingsOptions.tableName;
        Session sessionForInterface = null;

        if ("F".equals(businessUnit.getActivateOutboundPoRouting())) {
            agentLog.addNextAgentLog(agentInfo,logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Create Outbound Purchase Detail Routing Records not enabled in AC\\Admin\\Product Setup\\Business Unit", logs);
            return false;
        }
        try{
            sessionForInterface = getSessionForInterface(agentInfo, logId, logs);

            evaluatePoDetailsForRoutingCron(agentInfo, businessUnit, tableName, logId, logs, sessionForInterface);
            evaluateItemMasterForRoutingCron(agentInfo, businessUnit, tableName, logId, logs, sessionForInterface);
            evaluateClauseCodesForRoutingCron(agentInfo, businessUnit, tableName, logId, logs, sessionForInterface);
            evaluatePartGroupsForRoutingCron(agentInfo, businessUnit, tableName, logId, logs, sessionForInterface);
            evaluateCommodityCodesForRoutingCron(agentInfo, businessUnit, tableName, logId, logs, sessionForInterface);
        } finally {
            sessionForInterface.close();
        }
        return true;
    }

    private Session getSessionForInterface(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs)throws Exception{
        Session sessionForInterface = null;
        try{
            String dbType = agentInfo.getAgentOptions().riRoutingsOptions.interfaceDbType;
            String connUrl = agentInfo.getAgentOptions().riRoutingsOptions.dbConnUrl;
            String userName = agentInfo.getAgentOptions().riRoutingsOptions.schemaName;
            String password = agentInfo.getAgentOptions().riRoutingsOptions.decryptPassword(agentInfo.getAgentOptions().riRoutingsOptions.password);
            SessionFactory interfaceSessionFactory = HostConnectionUtils.getSessionFactoryForConfiguration(dbType, connUrl, userName, password);
            sessionForInterface = interfaceSessionFactory.openSession();
        }catch(Exception e){
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo,logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Could not create connection. Please Check Connection profile Information", logs, stackTrace);
            throw e;
        }
        return sessionForInterface;
    }

    private void evaluateCommodityCodesForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, String tableName, long logId, List<AgentLogDTO> logs, Session sessionForInterface) throws Exception {
        int commodityCodesProcessCount = 0;
        try {
            Session session = sessionFactory.getCurrentSession();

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
                Long transId = ((BigDecimal) element[35]).longValue();
                String partGroup = (String) element[37];


                Boolean response = addRowsInTable(agentInfo, tableName, businessUnitName, poNumber, poLine, poLineStatus, routeCodeSn,
                        partNumber, partRevision, partGroup, insRequired, sessionForInterface, logId, logs);

                if (response) {
                    commodityCodesProcessCount++;
                }

                updateRiRoutingsTransTmp(transId, businessUnitName, session);

            }

        } catch (Exception e) {
            throw e;
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Processing " + commodityCodesProcessCount +" Purchase Detail records", logs);
        }

    }

    private List<Object[]> getCommodityCodesForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, Session session) throws Exception {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" select ");
        sql.append(" rp.BUSINESS_UNIT, rp.PO_NUMBER, rp.PO_LINE, rp.PART_NUMBER, ");
        sql.append(" rp.PART_REVISION, rp.SUPPLIER, rp.SCHEDULE_DATE, rp.DATE_ORG_PROMISED, ");
        sql.append(" rp.PO_LINE_STATUS, rp.INSP_REQUIRED, rp.PROCESS_DATE, rp.R_STATUS, ");
        sql.append(" rp.ROUTE_CODE_SN, rp.PURCH_NOTES_MTSN, rp.ATTACHMENT_GRP, rp.PURCHASE_TYPE, ");
        sql.append(" rp.CONTRACT_HEADER, rp.CONTRACT_LINE_ITEM, rp.RIROUTING_LAST_RUN_DATE, rp.PLANNING_STATUS, ");
        sql.append(" rp.PRIORITY_RATING, rp.PURCH_HEADER_NOTES_MTSN, rp.REVISION, rp.DATE_MODIFIED, ");
        sql.append(" rp.WHO_MODIFIED, rp.SITE_CODE, rp.TRANSTAT, rp.HOST_MRP_TYPE, ");
        sql.append(" rp.HOST_ORGANIZATION, rp.HOST_LAST_IMPORT_DATE, rp.ALT_MAT_NUM, rp.MFG_PART_NUMBER, ");
        sql.append(" rp.SUPPLIER_PART_NUMBER, rp.RI_PO_LINE_ITEM_PK, rp.RELEASE_NUM,  ");
        sql.append(" rr.trans_id, gi.COMM_REF_NUM, gi.PART_GROUP ");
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


    private void evaluatePartGroupsForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, String tableName, long logId, List<AgentLogDTO> logs, Session sessionForInterface) throws Exception {
        int partGroupsProcessCount = 0;

        try {
            Session session = sessionFactory.getCurrentSession();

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


                Boolean response = addRowsInTable(agentInfo, tableName, businessUnitName, poNumber, poLine, poLineStatus, routeCodeSn,
                        partNumber, partRevision, partGroup, insRequired, sessionForInterface, logId, logs);

                if (response) {
                    partGroupsProcessCount++;
                }

                updateRiRoutingsTransTmp(transId, businessUnitName, session);

            }

        } catch (Exception e) {
            throw e;
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Processing " + partGroupsProcessCount +" Purchase Detail records", logs);
        }

    }

    private List<Object[]> getPartGroupsForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, Session session) throws Exception {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" select ");
        sql.append(" rp.BUSINESS_UNIT, rp.PO_NUMBER, rp.PO_LINE, rp.PART_NUMBER, ");
        sql.append(" rp.PART_REVISION, rp.SUPPLIER, rp.SCHEDULE_DATE, rp.DATE_ORG_PROMISED, ");
        sql.append(" rp.PO_LINE_STATUS, rp.INSP_REQUIRED, rp.PROCESS_DATE, rp.R_STATUS, ");
        sql.append(" rp.ROUTE_CODE_SN, rp.PURCH_NOTES_MTSN, rp.ATTACHMENT_GRP, rp.PURCHASE_TYPE, ");
        sql.append(" rp.CONTRACT_HEADER, rp.CONTRACT_LINE_ITEM, rp.RIROUTING_LAST_RUN_DATE, rp.PLANNING_STATUS, ");
        sql.append(" rp.PRIORITY_RATING, rp.PURCH_HEADER_NOTES_MTSN, rp.REVISION, rp.DATE_MODIFIED, ");
        sql.append(" rp.WHO_MODIFIED, rp.SITE_CODE, rp.TRANSTAT, rp.HOST_MRP_TYPE, ");
        sql.append(" rp.HOST_ORGANIZATION, rp.HOST_LAST_IMPORT_DATE, rp.ALT_MAT_NUM, rp.MFG_PART_NUMBER, ");
        sql.append(" rp.SUPPLIER_PART_NUMBER, rp.RI_PO_LINE_ITEM_PK, rp.RELEASE_NUM,  ");
        sql.append(" rr.trans_id, gi.COMM_REF_NUM, gi.PART_GROUP ");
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

    private void evaluateClauseCodesForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, String tableName, long logId, List<AgentLogDTO> logs, Session sessionForInterface) throws Exception {
        int clauseCodesProcessCount = 0;

        try {
            Session session = sessionFactory.getCurrentSession();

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


                Boolean response = addRowsInTable(agentInfo, tableName, businessUnitName, poNumber, poLine, poLineStatus, routeCodeSn,
                        partNumber, partRevision, partGroup, insRequired, sessionForInterface, logId, logs);

                if (response) {
                    clauseCodesProcessCount++;
                }

                updateRiRoutingsTransTmp(transId, businessUnitName, session);

            }
        } catch (Exception e) {
            throw e;
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Processing " + clauseCodesProcessCount +" Purchase Detail records", logs);
        }

    }

    private List<Object[]> getClauseCodesForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, Session session) throws Exception {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" select ");
        sql.append(" rp.BUSINESS_UNIT, rp.PO_NUMBER, rp.PO_LINE, rp.PART_NUMBER, ");
        sql.append(" rp.PART_REVISION, rp.SUPPLIER, rp.SCHEDULE_DATE, rp.DATE_ORG_PROMISED, ");
        sql.append(" rp.PO_LINE_STATUS, rp.INSP_REQUIRED, rp.PROCESS_DATE, rp.R_STATUS, ");
        sql.append(" rp.ROUTE_CODE_SN, rp.PURCH_NOTES_MTSN, rp.ATTACHMENT_GRP, rp.PURCHASE_TYPE, ");
        sql.append(" rp.CONTRACT_HEADER, rp.CONTRACT_LINE_ITEM, rp.RIROUTING_LAST_RUN_DATE, rp.PLANNING_STATUS, ");
        sql.append(" rp.PRIORITY_RATING, rp.PURCH_HEADER_NOTES_MTSN, rp.REVISION, rp.DATE_MODIFIED, ");
        sql.append(" rp.WHO_MODIFIED, rp.SITE_CODE, rp.TRANSTAT, rp.HOST_MRP_TYPE, ");
        sql.append(" rp.HOST_ORGANIZATION, rp.HOST_LAST_IMPORT_DATE, rp.ALT_MAT_NUM, rp.MFG_PART_NUMBER, ");
        sql.append(" rp.SUPPLIER_PART_NUMBER, rp.RI_PO_LINE_ITEM_PK, rp.RELEASE_NUM,  ");
        sql.append(" rr.trans_id, gi.COMM_REF_NUM, gi.PART_GROUP ");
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

    private void evaluateItemMasterForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, String tableName, long logId, List<AgentLogDTO> logs, Session sessionForInterface) throws Exception {
        int itemMasterProcessCount = 0;

        try {
            Session session = sessionFactory.getCurrentSession();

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


                Boolean response = addRowsInTable(agentInfo, tableName, businessUnitName, poNumber, poLine, poLineStatus, routeCodeSn,
                        partNumber, partRevision, partGroup, insRequired, sessionForInterface, logId, logs);

                if (response) {
                    itemMasterProcessCount++;
                }

                updateRiRoutingsTransTmp(transId, businessUnitName, session);

            }

        } catch (Exception e) {
            throw e;
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Processing " + itemMasterProcessCount +" Purchase Detail records", logs);
        }
    }
    private List<Object[]> getItemMasterForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, Session session) throws Exception {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" select ");
        sql.append(" rp.BUSINESS_UNIT, rp.PO_NUMBER, rp.PO_LINE, rp.PART_NUMBER, ");
        sql.append(" rp.PART_REVISION, rp.SUPPLIER, rp.SCHEDULE_DATE, rp.DATE_ORG_PROMISED, ");
        sql.append(" rp.PO_LINE_STATUS, rp.INSP_REQUIRED, rp.PROCESS_DATE, rp.R_STATUS, ");
        sql.append(" rp.ROUTE_CODE_SN, rp.PURCH_NOTES_MTSN, rp.ATTACHMENT_GRP, rp.PURCHASE_TYPE, ");
        sql.append(" rp.CONTRACT_HEADER, rp.CONTRACT_LINE_ITEM, rp.RIROUTING_LAST_RUN_DATE, rp.PLANNING_STATUS, ");
        sql.append(" rp.PRIORITY_RATING, rp.PURCH_HEADER_NOTES_MTSN, rp.REVISION, rp.DATE_MODIFIED, ");
        sql.append(" rp.WHO_MODIFIED, rp.SITE_CODE, rp.TRANSTAT, rp.HOST_MRP_TYPE, ");
        sql.append(" rp.HOST_ORGANIZATION, rp.HOST_LAST_IMPORT_DATE, rp.ALT_MAT_NUM, rp.MFG_PART_NUMBER, ");
        sql.append(" rp.SUPPLIER_PART_NUMBER, rp.RI_PO_LINE_ITEM_PK, rp.RELEASE_NUM,  ");
        sql.append(" rr.trans_id, gi.COMM_REF_NUM, gi.PART_GROUP ");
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
        query.setParameter("RUN_DATE", agentInfo.getLastRunTime());

        List<Object[]> itemMasterList = query.list();
        return itemMasterList;
    }

    private void evaluatePoDetailsForRoutingCron(AgentInfoDTO agentInfo, GBusinessUnit businessUnit, String tableName, long logId, List<AgentLogDTO> logs, Session sessionForInterface) throws Exception {
        int poDetailProcessCount = 0;

        try {
            Session session = sessionFactory.getCurrentSession();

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


                Boolean response = addRowsInTable(agentInfo, tableName, businessUnitName, poNumber, poLine, poLineStatus, routeCodeSn,
                        partNumber, partRevision, partGroup, insRequired, sessionForInterface, logId, logs);

                if (response) {
                    poDetailProcessCount++;
                }

                updateRiRoutingsTransTmp(transId, businessUnitName, session);

            }

        } catch (Exception e) {
            throw e;
        } finally {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Processing " + poDetailProcessCount +" Purchase Detail records", logs);
        }

    }

    private List<Object[]> getPoDetailsForRoutingCron(GBusinessUnit businessUnit, Session session) throws Exception {

        StringBuilder sql = new StringBuilder(2048);
        sql.append(" select ");
        sql.append(" rp.BUSINESS_UNIT, rp.PO_NUMBER, rp.PO_LINE, rp.PART_NUMBER, ");
        sql.append(" rp.PART_REVISION, rp.SUPPLIER, rp.SCHEDULE_DATE, rp.DATE_ORG_PROMISED, ");
        sql.append(" rp.PO_LINE_STATUS, rp.INSP_REQUIRED, rp.PROCESS_DATE, rp.R_STATUS, ");
        sql.append(" rp.ROUTE_CODE_SN, rp.PURCH_NOTES_MTSN, rp.ATTACHMENT_GRP, rp.PURCHASE_TYPE, ");
        sql.append(" rp.CONTRACT_HEADER, rp.CONTRACT_LINE_ITEM, rp.RIROUTING_LAST_RUN_DATE, rp.PLANNING_STATUS, ");
        sql.append(" rp.PRIORITY_RATING, rp.PURCH_HEADER_NOTES_MTSN, rp.REVISION, rp.DATE_MODIFIED, ");
        sql.append(" rp.WHO_MODIFIED, rp.SITE_CODE, rp.TRANSTAT, rp.HOST_MRP_TYPE, ");
        sql.append(" rp.HOST_ORGANIZATION, rp.HOST_LAST_IMPORT_DATE, rp.ALT_MAT_NUM, rp.MFG_PART_NUMBER, ");
        sql.append(" rp.SUPPLIER_PART_NUMBER, rp.RI_PO_LINE_ITEM_PK, rp.RELEASE_NUM,  ");
        sql.append(" rr.trans_id, gi.COMM_REF_NUM, gi.PART_GROUP ");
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

    private Boolean addRowsInTable(AgentInfoDTO agentInfo, String tableName, String businessUnit, String poNumber, Long poLine, String poLineStatus, String routeCodeSn,
                                   String partNumber, String partRevision, String partGroup, String insRequired, Session sessionForInterface,
                                   long logId, List<AgentLogDTO> logs) throws Exception {

        try {
            StringBuilder sb = new StringBuilder(2000);
            sb.append(" INSERT INTO " + tableName + " ( \n" +
                    "   BUSINESS_UNIT, PO_NUMBER, PO_LINE, PO_LINE_STATUS, ROUTE_CODE_SN, PART_NUMBER, PART_REVISION, PART_GROUP, INSP_REQUIRED  \n" +
                    "      ) values (  \n" +
                    "   :BUSINESS_UNIT, :PO_NUMBER, :PO_LINE, :PO_LINE_STATUS, :ROUTE_CODE_SN, :PART_NUMBER, :PART_REVISION, :PART_GROUP, :INSP_REQUIRED  ) ");


            NativeQuery query = sessionForInterface.createNativeQuery(sb.toString());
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
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, "Saved PO detail: " + poNumber + "; Exception: " + e.getMessage(), logs, stackTrace);
            return false;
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

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("TRANS_ID", transId);
        query.setParameter("R_STATUS", "D");
        query.executeUpdate();
    }

    public Boolean processAgentPODetail(AgentInfoDTO agentInfo,
            long logId, List<AgentLogDTO> logs, String agentName)
            throws Exception {
        try {
            GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(
                    agentInfo.getBusinessUnit());
            List<String> businessUnitListWithMBU = new ArrayList<>();
            businessUnitListWithMBU.add(businessUnit.getBusinessUnit());
            if (businessUnit.getParentBu() != null) {
                businessUnitListWithMBU.add(businessUnit.getParentBu());
            }

            List<RiPoLineItem> poLineItemList = poLineItemDAO
                    .getRiPoLineItemRecordsToProcess(
                            agentInfo.getBusinessUnit(),
                            "R");
            for (RiPoLineItem poLineItem : poLineItemList) {
                try {

                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            String.format("PO Line Details: PO Number = %s,"
                                    + " PO Line = %d,"
                                    + " Host Organization = %s,"
                                    + " Part Number = %s,"
                                    + " Part revision = %s,"
                                    + " Supplier = %s,"
                                    + " Site Code = %s ",
                                    poLineItem.getPoNumber(),
                                    poLineItem.getPoLine(),
                                    poLineItem.getHostOrganization(),
                                    poLineItem.getPartNumber(),
                                    poLineItem.getPartRevision(),
                                    poLineItem.getSupplier(),
                                    poLineItem.getSiteCode()
                            ),
                            logs);

                    List<RiCriteria> criteriaList = poLineItemDAO
                            .getRiCriteriaForPoLineItem(
                                    businessUnitListWithMBU, poLineItem);

                    GItemMaster itemMaster = null;
                    if (poLineItem.getPartNumber() != null
                            && !poLineItem.getPartNumber().isEmpty()) {
                        itemMaster = itemDAO.getItemMaster(
                                poLineItem.getPartNumber(),
                                businessUnitListWithMBU);
                    }

                    boolean updatePoLine = false;

                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            String.format("Number of matched criteria: %d",
                                    criteriaList.size()
                            ),
                            logs);

                    if (!criteriaList.isEmpty()) {
                        updatePoLine = true;
                    }

                    if (!updatePoLine
                            && itemMaster != null
                            && itemMaster.getPartGroup() != null) {

                        List<GPartGroupToClauseRel> relationList = gPartGroupDAO
                                .getGPartGroupToClauseRelList(
                                        itemMaster.getPartGroup(),
                                        itemMaster.getBusinessUnit());
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                String.format("Part Group for Part number(%s) is %s",
                                        itemMaster.getPartNumber(),
                                        itemMaster.getPartGroup()
                                ),
                                logs);
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                String.format("Number of matched Part group to clause code relation: %d",
                                        relationList.size()
                                ),
                                logs);
                        if (!relationList.isEmpty()) {
                            updatePoLine = true;
                        }
                    }

                    if (!updatePoLine
                            && itemMaster != null
                            && itemMaster.getCommRefNum() != null) {

                        List<GCommCodeToClauseRel> relationList = gCommCodeDAO
                                .getGCommCodeToClauseRelList(
                                        itemMaster.getCommRefNum(),
                                        businessUnitListWithMBU);
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                String.format("Commodity code for Part number(%s) is %s",
                                        itemMaster.getPartNumber(),
                                        itemMaster.getCommRefNum()
                                ),
                                logs);
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                String.format("Number of matched Commodity to clause code relation: %d",
                                        relationList.size()
                                ),
                                logs);
                        if (!relationList.isEmpty()) {
                            updatePoLine = true;
                        }
                    }

                    if (updatePoLine) {
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                String.format("Updating Po Line Item"),
                                logs);
                        poLineItem.setInspRequired("T");
                        poLineItem.setTranstat("C");
                        poLineItem.setRStatus("A");
                        Boolean reprocessRouteCode = agentInfo
                                .getAgentOptions().poDetailOptions.reprocessRouteCode;
                        if (reprocessRouteCode == null) {
                            reprocessRouteCode = false;
                        }

                        reprocessRouteCode = reprocessRouteCode
                                && itemMaster != null
                                && itemMaster.getRouteCodeSn() != null
                                && !itemMaster.getRouteCodeSn().isEmpty();

                        if (reprocessRouteCode) {
                            agentLog.addNextAgentLog(agentInfo, logId,
                                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    String.format("Updating Po Line Item's Route Code"),
                                    logs);
                            poLineItem.setRouteCodeSn(itemMaster.getRouteCodeSn());
                        }
                        poLineItemDAO.saveOrUpdateRiPoLineItem(poLineItem, "system");
                        agentLog.addNextAgentLog(agentInfo, logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                String.format("Po Line Item has been updated with revision = %d", poLineItem.getRevision()),
                                logs);
                    }
                } catch (Exception ex) {
                    String stackTrace =  AgentUtil.getStackTraceMessage(ex);
                    agentLog.addNextAgentLog(agentInfo, logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "InterfaceCronsDAO.processAgentPODetail Exception evaluating PO Line: "
                            + ex.getMessage(),
                            logs, stackTrace);
                }
            }
            return true;
        } catch (Exception ex) {
            String stackTrace =  AgentUtil.getStackTraceMessage(ex);
            agentLog.addNextAgentLog(agentInfo, logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceCronsDAO.processAgentPODetail Exception: "
                    + ex.getMessage(),
                    logs, stackTrace);
            return false;
        }
    }

    public Boolean processAgentDpmResult(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String agentName) throws Exception {

        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        List<GPnToOperationForCronDTO> gPnToOperationRecords = getGPnToOperationRecords(businessUnit.getBusinessUnit());

        for (GPnToOperationForCronDTO gPnToOperation : gPnToOperationRecords) {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Processing Part Number: " + gPnToOperation.getPartNumber() +", Operation Code: " + gPnToOperation.getOperationCode(), logs);
            List<SnTransHistForCronDTO> snTransHistRecords = getSnTransHistRecords(businessUnit.getBusinessUnit(), gPnToOperation.getPartNumber(), gPnToOperation.getOperationCode());
            long currentSum = 0;
            List<SnTransHistForCronDTO> toBeProcessedList = new ArrayList<>();
            for (SnTransHistForCronDTO snTransHist : snTransHistRecords) {
                try {
                    currentSum += snTransHist.getDefectQty();
                    toBeProcessedList.add(snTransHist);
                    if (currentSum >= gPnToOperation.getGroupSize()) {
                        long opportunityQty = gPnToOperation.getOpportunityCount()*currentSum;
                        long dpm1 = (long)(currentSum*1000000) / gPnToOperation.getOpportunityCount();
                        long dpm3 = (long)(currentSum*1000000)  / gPnToOperation.getOpportunityCount();
                        String appliesTo = "S";
                        if (!isNull(gPnToOperation.getIpRecordPk()) && gPnToOperation.getIpRecordPk() > 0) {
                            appliesTo = "I";
                        }
                        logger.error("Inserting DPM result: with part number: " + gPnToOperation.getPartNumber() + " operation code " + gPnToOperation.getOperationCode());
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Inserting DPM result: with part number: " + gPnToOperation.getPartNumber() + " operation code " + gPnToOperation.getOperationCode(), logs);
                        long dpmSn = insertIntoDpmResult(gPnToOperation.getPartNumber(), gPnToOperation.getOperationCode(), opportunityQty, currentSum, dpm1, dpm3, appliesTo, businessUnit.getBusinessUnit() );
                        logger.error("DPM record inserted successfully with dpmSn: " + dpmSn);
                        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "DPM record inserted successfully with dpmSn: " + dpmSn, logs);
                        if (!isNull(gPnToOperation.getIpRecordPk())) {
                            updateIpRecord(gPnToOperation.getIpRecordPk(), dpmSn);
                            logger.error("Ip record Updated with Pk: " + gPnToOperation.getIpRecordPk());
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Ip record Updated with Pk: " + gPnToOperation.getIpRecordPk(), logs);
                        }
                        for (SnTransHistForCronDTO toBeProcessedRecord : toBeProcessedList) {
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Processing Transaction History record with PK: " + toBeProcessedRecord.getSnTransHistPk(), logs);
                            updateSnTransHistRecord(toBeProcessedRecord.getSnTransHistPk());
                            logger.error("SN Trans Hist record Updated with Pk: " + toBeProcessedRecord.getSnTransHistPk());
                            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "SN Trans Hist record Updated with Pk: " + toBeProcessedRecord.getSnTransHistPk(), logs);
                        }
                        toBeProcessedList.clear();
                        currentSum = 0;
                    }
                } catch (Exception e) {
                    logger.error("TWJ-10825 " + e.getMessage());
                    pushExceptionLog(agentInfo, logs, logId, agentName, e);
                    // Temporary Code change for debugging purpose
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Error occured while running DPM agent : " + e.getMessage(), logs);
                    toBeProcessedList.clear();
                    currentSum = 0;
                }
            }
        }
        return true;
    }

    private List<GPnToOperationForCronDTO> getGPnToOperationRecords(String businessUnit) {
        StringBuilder sql = new StringBuilder(2056);
        sql.append("SELECT G_PN_TO_OPERATION.PART_NUMBER, ");
        sql.append("       G_PN_TO_OPERATION.OPERATION_CODE, ");
        sql.append("       G_PN_TO_OPERATION.GROUP_SIZE, ");
        sql.append("       G_PN_TO_OPERATION.OPPORTUNITY_COUNT, ");
        sql.append("       IP_RECORD.IP_RECORD_PK ");
        sql.append("       FROM   G_PN_TO_OPERATION G_PN_TO_OPERATION");
        sql.append("       LEFT JOIN IP_RECORD IP_RECORD ");
        sql.append("       ON ( G_PN_TO_OPERATION.PART_NUMBER = IP_RECORD.PART_NUMBER ");
        sql.append("       AND G_PN_TO_OPERATION.BUSINESS_UNIT =  IP_RECORD.BUSINESS_UNIT ");
        sql.append("       AND G_PN_TO_OPERATION.OPERATION_CODE =  IP_RECORD.OPERATION_CODE ");
        sql.append("       AND IP_RECORD.DATE_COMPLETED IS NOT NULL ");
        sql.append("       AND IP_RECORD.R_STATUS = \'A\' ");
        sql.append("       AND IP_RECORD.DPM_SN IS NULL )");
        sql.append("       WHERE G_PN_TO_OPERATION.APPLY_TO_DPM = \'T\' AND G_PN_TO_OPERATION.BUSINESS_UNIT = :businessUnit");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        List<Object[]> queryResponse = query.list();
        List<GPnToOperationForCronDTO> response = new ArrayList<>();

        for(Object[] element: queryResponse){
            GPnToOperationForCronDTO newRecord = new GPnToOperationForCronDTO(element);
            response.add(newRecord);
        }
        return response;
     }

    private List<SnTransHistForCronDTO> getSnTransHistRecords(String businessUnit, String partNumber, String operationCode) {
        StringBuilder sql = new StringBuilder(2056);
        sql.append("SELECT SN_TRANS_HIST.PART_NUMBER, ");
        sql.append("       SN_TRANS_HIST.OPERATION, ");
        sql.append("       SN_TRANS_HIST.DEFECT_QTY, ");
        sql.append("       SN_TRANS_HIST.LINE_QTY, ");
        sql.append("       SN_TRANS_HIST.SN_TRANS_HIST_PK ");
        sql.append("       FROM   SN_TRANS_HIST SN_TRANS_HIST");
        sql.append("       LEFT JOIN G_DEFECT_CODES G_DEFECT_CODES ");
        sql.append("       ON ( SN_TRANS_HIST.DEFECTNUM = G_DEFECT_CODES.DEFECT_CODE ");
        sql.append("       AND SN_TRANS_HIST.BUSINESS_UNIT =  G_DEFECT_CODES.BUSINESS_UNIT )");
        sql.append("       WHERE SN_TRANS_HIST.BUSINESS_UNIT = :businessUnit");
        sql.append("       AND SN_TRANS_HIST.PART_NUMBER = :partNumber ");
        sql.append("       AND SN_TRANS_HIST.OPERATION = :operationCode ");
        sql.append("       AND SN_TRANS_HIST.RETEST_INSP = \'F\' ");
        sql.append("       AND (SN_TRANS_HIST.DPM_COUNTED != \'T\' OR SN_TRANS_HIST.DPM_COUNTED IS NULL)");
        sql.append("       AND SN_TRANS_HIST.DEFECTNUM != \'0\' ");
        sql.append("       AND SN_TRANS_HIST.DEFECTNUM IS NOT NULL ");
        sql.append("       AND G_DEFECT_CODES.EXCLUDE_FROM_DPM = \'F\' ");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("businessUnit", businessUnit);
        query.setParameter("partNumber", partNumber);
        query.setParameter("operationCode", operationCode);
        List<Object[]> queryResponse = query.list();
        List<SnTransHistForCronDTO> response = new ArrayList<>();

        for(Object[] element: queryResponse){
            SnTransHistForCronDTO newRecord = new SnTransHistForCronDTO(element);
            response.add(newRecord);
        }
        return response;
     }

    private long insertIntoDpmResult(String partNumber, String OperationCode, long opportunityQty, long defectQty, long dpm1, long dpm3, String appliesTo, String businessUnit) throws SQLException {
        ZNextId zNextId = getNext("G_DPM_RESULTS", businessUnit, "DPM_SN");
        StringBuilder sb = new StringBuilder(2000);
        sb.append(" INSERT INTO G_DPM_RESULTS ( \n" +
                "   DPM_SN, PART_NUMBER, OPERATION_CODE, CALC_DATE, OPPORTUNITY_QTY, DEFECT_QTY, DPM_1, DPM_3, APPLIES_TO, BUSINESS_UNIT  \n" +
                "      ) values (  \n" +
                "   :dpmSn, :partNumber, :operationCode, :calcDate, :opportunityQty, :defectQty, :dpm1, :dpm3, :appliesTo, :businessUnit  ) ");

        Session session = sessionFactory.getCurrentSession();
        long dpmSn = zNextId.getNextId();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("dpmSn", dpmSn);
        query.setParameter("partNumber", partNumber);
        query.setParameter("operationCode", OperationCode);
        query.setParameter("calcDate", dateUtils.getCurrentUTCDate());
        query.setParameter("opportunityQty", BigDecimal.valueOf(opportunityQty));
        query.setParameter("defectQty", BigDecimal.valueOf(defectQty));
        query.setParameter("dpm1", BigDecimal.valueOf(dpm1));
        query.setParameter("dpm3", BigDecimal.valueOf(dpm3));
        query.setParameter("appliesTo", appliesTo);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return dpmSn;
    }

    private void updateIpRecord(long ipRecordsPk, long dpmSn) throws SQLException {
        StringBuilder sb = new StringBuilder(2000);
        sb.append(" UPDATE IP_RECORD \n" +
                "   SET DPM_SN = :dpmSn  \n" +
                "   WHERE IP_RECORD_PK = :ipRecordPk");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("dpmSn", dpmSn);
        query.setParameter("ipRecordPk", ipRecordsPk);
        query.executeUpdate();
    }

    private void updateSnTransHistRecord(long snTransHistPk) throws Exception {
        StringBuilder sb = new StringBuilder(2000);
        sb.append(" UPDATE SN_TRANS_HIST \n" +
                "   SET DPM_COUNTED = \'T\'  \n" +
                "   WHERE SN_TRANS_HIST_PK = :snTransHistPk");

        Session session = sessionFactory.getCurrentSession();

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("snTransHistPk", snTransHistPk);
        query.executeUpdate();
    }

    public Boolean processAgentAutoSamp(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, String agentName) throws Exception {
        autoSamplingDAO.processAutoSampling(agentInfo, logId, logs);
        return true;
    }
}
