// LINT_TAG D070D2EF1C0C4C8AD5941BE2768B319170F40FE289C517F402E4BB4EB82BDC99
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GClauseCode;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.GItemMasterExt;
import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.domain.StgSerialAssign;
import com.tiptech.tipqadatamodel.domain.OracleToQAOptions;
import com.tiptech.tipqadatamodel.domain.RiSerial;
import com.tiptech.tipqadatamodel.domain.SNAssignTransTypeList;
import com.tiptech.tipqadatamodel.domain.STGInventoryTransaction;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.StgAsl;
import com.tiptech.tipqadatamodel.domain.StgAslStatus;
import com.tiptech.tipqadatamodel.domain.StgBomLower;
import com.tiptech.tipqadatamodel.domain.StgBomUpper;
import com.tiptech.tipqadatamodel.domain.StgClauseCode;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.domain.StgCustomer;
import com.tiptech.tipqadatamodel.domain.StgCustomerSiteContacts;
import com.tiptech.tipqadatamodel.domain.StgCustomerSites;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgLocationCodes;
import com.tiptech.tipqadatamodel.domain.StgLotTransactions;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.domain.StgPoDistributions;
import com.tiptech.tipqadatamodel.domain.StgPoLineItem;
import com.tiptech.tipqadatamodel.domain.StgPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.StgProject;
import com.tiptech.tipqadatamodel.domain.StgReceiver;
import com.tiptech.tipqadatamodel.domain.StgRepairOrder;
import com.tiptech.tipqadatamodel.domain.StgRouting;
import com.tiptech.tipqadatamodel.domain.StgSerialNum;
import com.tiptech.tipqadatamodel.domain.StgSnTransactions;
import com.tiptech.tipqadatamodel.domain.StgVendor;
import com.tiptech.tipqadatamodel.domain.StgVendorSites;
import com.tiptech.tipqadatamodel.domain.StgWoCustomer;
import com.tiptech.tipqadatamodel.domain.StgWoPickList;
import com.tiptech.tipqadatamodel.domain.StgWorkOrder;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.StgWorkOrderRouteHeader;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentNotificationDTO;
import com.tiptech.tipqadatamodel.dto.ProcessSubAgentDTO;
import com.tiptech.tipqadatamodel.dto.SerialNumberRangeRequestDTO;
import com.tiptech.tipqadatamodel.dto.SerialNumberRangeResponseDTO;
import com.tiptech.tipqadatamodel.dto.TipqaHostSerialNumberDTO;
import com.tiptech.tipqadatamodel.dto.TipqaInternalRcvrTransactDTO;
import com.tiptech.tipqadatamodel.dto.TipqaRcvrTransactDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_TYPE;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.commons.lang3.tuple.ImmutableTriple;
import org.apache.commons.lang3.tuple.Triple;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import java.io.IOException;
import java.math.BigDecimal;
import java.sql.Blob;
import java.sql.Clob;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.StringJoiner;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;


/**
 * @author mob
 */
@Repository(value = "InterfaceOracleToTipQaDAO")

public class InterfaceOracleToTipQaDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceOracleToTipQaDAO.class);

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private StgBomDAO stgBomDAO;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;

    @Autowired
    private StgItemMasterDAO stgItemMasterDAO;

    @Autowired
    private StgProjectDAO stgProjectDAO;
    
    @Autowired
    private StgRepairOrderDAO stgRepairOrderDAO;

//    @Autowired
//    private GProjectTaskDAO gProjectTaskDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private StgWorkOrderDAO stgWorkOrderDAO;

    @Autowired
    private StgAslDAO stgAslDAO;

    @Autowired
    private StgVendorDAO stgVendorDAO;

    @Autowired
    private StgCustomerDAO stgCustomerDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private StgPoLineDAO stgPoLineDAO;
    
    @Autowired
    private StgRoutingDAO stgRoutingDAO;
    
    @Autowired
    private StgOperationDAO stgOperationDAO;
    
    @Autowired
    private StgWoPickListDAO stgWoPickListDAO;
    
    @Autowired
    private StgWoCustomerDAO stgWoCustomerDAO;
    
    @Autowired
    private StgWorkOrderRouteHeaderDAO stgWorkOrderRouteHeaderDAO;
    
    @Autowired
    private StgWorkOrderOperationStepsDAO stgWorkOrderOperationStepsDAO;
    
    @Autowired
    private GSerialAssignDAO serialAssignDAO;
    
    @Autowired
    private ItemDAO itemDAO;

    @Autowired
    private StgAslStatusDAO stgAslStatusDAO;

    @Autowired
    private StgLocationCodesDAO stgLocationCodesDAO;


    @Autowired
    private StgReceiverDAO stgReceiverDAO;

    @Autowired
    private StgSerialNumDAO stgSerialNumDAO;

    @Autowired
    private  StgPoDistributionsDAO stgPoDistributionsDAO;
    
    @Autowired
    private StgSnTransactionsDAO stgSnTransactionsDAO;

    @Autowired
    private StgLotTransactionsDAO stgLotTransactionsDAO;

    @Autowired
    private TraceableConfigurationListDAO traceableConfigurationListDAO;

    @Autowired
    private StgInventoryTransactionsDAO stgInventoryTransactionsDAO;

    @Autowired
    private RiSerialsDAO riSerialsDAO;

    @Autowired
    private GSerialAssignDAO gSerialAssignDAO;

    @Autowired
    private StgSerialAssignDAO stgSerialAssignDAO;

    @PostConstruct
    public void getEBSConnection() throws Exception {
        getEBSConnection(MRP_TYPE.ORACLE);
    }

    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactories();
    }

    public Boolean processAgentBom(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        StgBomUpper lastStgUpperProcessed = new StgBomUpper();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
           
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Bom", logs);
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "BOM", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();


            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = null;
                try {

                    session = sessionFactoryORA.openSession();

                    Boolean isMainViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_MBOM_V", agentInfo);
                    Boolean isDeletionViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_MBOM_DV", agentInfo);

                    Boolean isRedesViewPresent = false;
                    Boolean isRedesDeletionViewPresent = false;

                    if (agentOptions.explodeBOM) {
                        isRedesViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_MBOM_RDES_V", agentInfo);
                        isRedesDeletionViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_MBOM_RDES_DV", agentInfo);
                    }

                    if (!isMainViewPresent || (agentOptions.explodeBOM && !isRedesViewPresent)) {
                        String viewName = !isMainViewPresent ? "TIPQA_MBOM_V" : "TIPQA_MBOM_RDES_V";
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "BOM View: " + viewName + " is missing", logs);
                        return false;
                    }

                    if (!isDeletionViewPresent || (agentOptions.explodeBOM && !isRedesDeletionViewPresent)) {
                        String viewName = isDeletionViewPresent ? "TIPQA_MBOM_DV" : "TIPQA_MBOM_RDES_DV";
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,  "BOM Deletion View: " + viewName + " is missing", logs);
                    }

                    StringBuilder sql = new StringBuilder(1024);
                    sql.append("SELECT * FROM ( ");
                    sql.append(" SELECT ");
                    StringBuilder viewColumns = new StringBuilder(1024);
                    viewColumns.append(" LAST_UPDATE_DATE, ");
                    viewColumns.append(" TRANS_TYPE, ");
                    viewColumns.append(" TYPE_RECORD, ");
                    viewColumns.append(" BOM_CONFIG_ID, ");
                    viewColumns.append(" WORK_ORDER, ");
                    viewColumns.append(" ORGANIZATION_ID, ");
                    viewColumns.append(" ASSEMBLY_ITEM_ID, ");
                    viewColumns.append(" ALTERNATE, ");
                    viewColumns.append(" UL_PART_NUMBER, ");
                    viewColumns.append(" UL_PART_DESC, ");
                    viewColumns.append(" UL_PART_REV, ");
                    viewColumns.append(" COMPONENT_CONFIG_ID, ");
                    viewColumns.append(" COMPONENT_ITEM_ID, ");
                    viewColumns.append(" LL_PART_NUMBER, ");
                    viewColumns.append(" LL_PART_DESC, ");
                    viewColumns.append(" LL_PART_REV, ");
                    viewColumns.append(" LL_COMPONENT_FIND_NUMBER, ");
                    viewColumns.append(" STEP_ORDER, ");
                    viewColumns.append(" LL_QUANTITY, ");
                    viewColumns.append(" LL_COMMENTS, ");
                    viewColumns.append(" LL_COMPONENT_RELEASE_DATE, ");
                    viewColumns.append(" LL_EFFECT_START_DATE, ");
                    viewColumns.append(" LL_EFFECT_END_DATE, ");
                    viewColumns.append(" LL_REF_DESIGNATOR, ");
                    viewColumns.append(" QTY_TYPE, ");
                    viewColumns.append(" LL_SUPPLY_TYPE ");
                    sql.append(viewColumns);
                    sql.append(" from TIPQA_MBOM_V ");
                    sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                    sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");

                    if (isDeletionViewPresent) {
                        sql.append(" UNION SELECT "+ viewColumns +" from TIPQA_MBOM_DV ");
                        sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                        sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");

                    }

                    if (agentOptions.explodeBOM) {
                        sql.append(" UNION SELECT "+ viewColumns +" from TIPQA_MBOM_RDES_V ");
                        sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                        sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");

                        if (isRedesDeletionViewPresent) {
                            sql.append(" UNION SELECT "+ viewColumns +" from TIPQA_MBOM_RDES_DV ");
                            sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                            sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");
                        }
                    }
                    sql.append(" ) ORDER BY UL_PART_NUMBER, UL_PART_REV, WORK_ORDER, BOM_CONFIG_ID, TYPE_RECORD, TRANS_TYPE ");

                    Date hostRecordDate = null;

                    Map<String, String> orgIdCodeMap = getOrganizationIdsWithOrgCodes(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    if(orgIdCodeMap.isEmpty()){
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "BOM filter 'Organization Code' is invalid", logs);
                        return false;
                    }
                    SQLQuery query = session.createSQLQuery(sql.toString());
                    
                    query.setParameterList("orgIds", orgIdCodeMap.keySet());
                    query.setParameter("lastRan", lastRan);


                    currentDate = lastRan;
                    SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());

                    List<Object[]> hostBomList = query.list();
                    for (Object[] queryResult : hostBomList) {

                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }

                        hostRecordDate = (Date) queryResult[0];
                        String transType = queryResult[1] == null ? null: queryResult[1].toString();
                        String typeRecord = queryResult[2].toString();

                        StgBomUpper stgBomUpper = stgBomDAO.getStgBomUpper(queryResult, agentInfo, orgIdCodeMap, snSetup);
                        stgBomUpper.setTransType("BILL".equals(typeRecord) ? transType : "A");
                        stgBomUpper.setHostLastModifiedDate(hostRecordDate);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Bom record: " + stgBomUpper.getUlPartNumber(), logs);

                        Boolean shouldInsertUpper = !("BILL".equals(typeRecord) && "A".equals(transType));

                        Boolean isAlreadyInserted = Objects.equals(stgBomUpper.getUlPartNumber(), lastStgUpperProcessed.getUlPartNumber())
                                && Objects.equals(stgBomUpper.getUlPartRev(), lastStgUpperProcessed.getUlPartRev())
                                && Objects.equals(stgBomUpper.getWorkOrder(), lastStgUpperProcessed.getWorkOrder())
                                && Objects.equals(stgBomUpper.getBomConfigId(), lastStgUpperProcessed.getBomConfigId());


                        if (shouldInsertUpper && !isAlreadyInserted) {
                            // commented out as the process should not contine if any error occurs
//                            try {
                                response = stgBomDAO.saveBomUpper(stgBomUpper, true, logId, agentInfo, logs);
//                            } catch (Exception e) {
//                                response = false;
//                                //errorMessage = e.getMessage();
//                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                    "InterfaceOracleToTipQaDAO.processAgentBom Exception: " + e.getMessage(), logs);
//                                continue;
//                            }
                            lastStgUpperProcessed = stgBomUpper;
                        }


                        StgBomLower stgBomLower = stgBomDAO.getStgBomLower(queryResult, agentInfo);
                        stgBomLower.setBomUpperId(lastStgUpperProcessed.getBomUpperId());
                        stgBomLower.setTransType(transType);

                        Boolean shouldSkipLower = "BILL".equals(typeRecord);

                        if (!shouldSkipLower) {
                            // commented out as the process should not contine if any error occurs
//                            try {
                                response = stgBomDAO.saveBomLower(stgBomLower, true, logId, agentInfo, logs);
//                            } catch (Exception e) {
//                                response = false;
//                                agentLog.addAgentLogDetails(logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
//                                    "InterfaceOracleToTipQaDAO.processAgentBom Exception: " + e.getMessage(), logs);
//                            }
                        }

                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }

                }
            }
           
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentBom", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Bom", interfaceAgentLogDTO);
        }
        return response;
    }

    private List<Object[]> getHostCommodities(Session session, String viewName, Date lastRan, String commCode) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT LAST_UPDATE_DATE, ");
        sql.append(" CATEGORY_ID, ");
        sql.append(" CATEGORY_SET_NAME, ");
        sql.append(" CATEGORY, ");
        sql.append(" CATEGORY_DESC, ");
        sql.append(" USE_PROJ_MRB_APPR, ");
        sql.append(" CONTRACT, ");
        sql.append(" PRIORITY_RATING, ");
        sql.append(" ORGANIZATION_ID FROM ");
        sql.append(viewName);
        sql.append(" where upper(CATEGORY_SET_NAME) = :categorySetName ");
        sql.append("and (LAST_UPDATE_DATE > :lastRan)");

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("categorySetName", commCode);  //eg. "PURCHASING"
        query.setParameter("lastRan", lastRan);

        return query.list();
    }

    public Boolean processAgentCommodity(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Commodity");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            if (agentOptions.commCode == null || agentOptions.commCode.isEmpty()) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Commodity filter 'Commodity Category Set' is empty", logs);
                return false;
            }

            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "COMMODITY", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            String mainViewName = "TIPQA_CATEGORIES_V";

            Date hostRecordDate = null;
            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = null;
                try {
                    session = sessionFactoryORA.openSession();
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Commodity agent Error: " + mainViewName + " not found");
                        return false;
                    }
                    List<Object[]> hostCommodities = getHostCommodities(session, mainViewName, lastRan, agentOptions.commCode);
                    currentDate = lastRan;

                    for (Object[] queryResult : hostCommodities) {

                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        String commRefNum = (String) queryResult[3];
                        hostRecordDate = (Date) queryResult[0];
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Commodity record: " + commRefNum, logs);

                        StgCommCode stgCommodity = new StgCommCode();
                        stgCommodity.setTransType("A");
                        stgCommodity.setrStatus("A");
                        stgCommodity.setCommRefNum(commRefNum);
                        stgCommodity.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgCommodity.setHostLastImportDate(dateUtils.getDateTime());
                        stgCommodity.setHostMrpType(agentInfo.getMrpType());

                        stgCommodity.setHostLastModifiedDate(hostRecordDate);
                        stgCommodity.setCommDesc((String) queryResult[4]);
                        stgCommodity.setHostOrganization((String) queryResult[8]);

                        response = stgCommCodeDAO.saveCommodityCode(stgCommodity, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }

                }
            }

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentCommodity", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Commodity", interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processAgentItemMaster(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        
        GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            String organizationID = agentOptions.organizationID;
            if (organizationID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Item Master agent Error: 'Organization Code' is null ");
                return false;
            }
            
            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ITEM_MASTER", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            

            StringBuilder sql = new StringBuilder(1024);
            String mainViewName = "TIPQA_ITEM_MASTER_V";
            String itemCostViewName = "TIPQA_ITEM_COST_V";

            Date hostRecordDate = null;
            //Date hostRecordDateSets = null;
            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            //List<String> warehouseFilters = getOrganizationIds(sessionFactoryORA, organizationID.split(";"));

            if (!isNull(sessionFactoryORA)) {
                Session session = null;
                try {
                    session = sessionFactoryORA.openSession();
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Item Master agent Error: " + mainViewName + " not found");
                        return false;
                    }
                    boolean itemCostViewPresent = isViewPresent(sessionFactoryORA, itemCostViewName, agentInfo);
                    if(!itemCostViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                "Item Master agent Warning: " + itemCostViewName + " not found");
                    }
                    getItamMasterSql(sql, agentOptions, mainViewName, itemCostViewPresent);
                    SQLQuery query = session.createSQLQuery(sql.toString());

                    if (!agentOptions.organizationID.isEmpty()) {
                        List<String> organizationIDs = Arrays.asList(organizationID.split(";"));
                        organizationIDs = new ArrayList<>(organizationIDs);
                        if(agentOptions.masterItemOrganization != null && !agentOptions.masterItemOrganization.isEmpty()) {
                            organizationIDs.add(agentOptions.masterItemOrganization);
                        }
                        query.setParameterList("warehouseFilters", organizationID.split(";"));
                    }

                    query.setParameter("lastRan", lastRan);

                    currentDate = lastRan;

                    List<Object[]> hostItemMasters = query.list();
                    for (Object[] queryResult : hostItemMasters) {

                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }

                        String partNumber = (String) queryResult[4];
                        String warehouse = (String) queryResult[1];
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "ItemMaster record: " + partNumber + "; Warehouse: " + warehouse, logs);

                        StgItemMaster stgItemMaster = new StgItemMaster();
                        stgItemMaster.setHostOrganization((String) queryResult[1]);
                        stgItemMaster.setWarehouse((String) queryResult[1]);
                        stgItemMaster.setPartNumber(partNumber);

                        hostRecordDate = (Date) queryResult[3];

                        int fieldNo = 5;
                        stgItemMaster.setPartPlanner((String) queryResult[fieldNo++]);
                        stgItemMaster.setClassCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setPartRevision((String) queryResult[fieldNo++]);
                        stgItemMaster.setPartDesc((String) queryResult[fieldNo++]);
                        if (queryResult[fieldNo] != null) {
                            stgItemMaster.setPartBuyer((queryResult[fieldNo]).toString());
                        }
                        fieldNo++;

                        stgItemMaster.setPartGroup((String) queryResult[fieldNo++]);

                        stgItemMaster.setCommRefNum( (String) queryResult[28]);
                        fieldNo++;
                        
                        
                        stgItemMaster.setInvCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setFactoryCode((String) queryResult[fieldNo++]);

                        if (queryResult[fieldNo] != null) {
                            BigDecimal selfLife = (BigDecimal) queryResult[fieldNo];
                            stgItemMaster.setShelfLife(selfLife.longValue());
                        }

                        fieldNo = 16;
                        stgItemMaster.setTraceBySerialNumber(queryResult[fieldNo++].toString());
                        stgItemMaster.setTraceByLotCode((String) queryResult[fieldNo++]);
                        stgItemMaster.setTraceByDateCode((String) queryResult[fieldNo++].toString());
                        stgItemMaster.setTraceByShelfLife((String) queryResult[fieldNo++]);
                        stgItemMaster.setTraceByReceiverNumber((String) queryResult[fieldNo++].toString());
                        stgItemMaster.setUnitOfMeasure((String) queryResult[fieldNo++]);
                        stgItemMaster.setModelNumber((String) queryResult[fieldNo++]);
                        stgItemMaster.setItemMake((String) queryResult[fieldNo++]);
                        stgItemMaster.setItemBuy((String) queryResult[fieldNo++]);
                        stgItemMaster.setInspRequired(queryResult[fieldNo++].toString());
                        stgItemMaster.setRiPlanningRequired(queryResult[fieldNo++].toString());
                        fieldNo = 29;
                        stgItemMaster.setPartStdCost((BigDecimal) queryResult[fieldNo++]);

                        stgItemMaster.setTransType("A");
                        stgItemMaster.setrStatus("A");
                        stgItemMaster.setTraceByHeatCode("F");
                        stgItemMaster.setTraceByTraceCode("F");
                        stgItemMaster.setAutoGenSerialNumber("O");
                        stgItemMaster.setItemCfeGfe("F");
                        stgItemMaster.setProprietary("F");
                        stgItemMaster.setTraceByUid("F");
                        stgItemMaster.setTraceByWorkOrder("F");
                        stgItemMaster.setConfigurationRequired("F");
                        if(!isNull(businessUnit) && "T".equals(businessUnit.getUsePrvntWoDfltInInt())) {
                            stgItemMaster.setPrvntWoCloseOpenIp(businessUnit.getPrvntWoCloseOpenIp());
                            stgItemMaster.setPrvntWoCloseOpenNc(businessUnit.getPrvntWoCloseOpenNc());
                            stgItemMaster.setPrvntWoCloseMissingConfig(businessUnit.getPrvntWoCloseMissingConfig());
                            stgItemMaster.setPrvntWoCloseIncompConfig(businessUnit.getPrvntWoCloseIncompConfig());
                            stgItemMaster.setPrvntWoCloseDeviceConfig(businessUnit.getPrvntWoCloseDeviceConfig());
                            stgItemMaster.setPrvntWoCloseRoutedQty(businessUnit.getPrvntWoCloseRoutedQty());
                        } else {
                            stgItemMaster.setPrvntWoCloseOpenIp("F");
                            stgItemMaster.setPrvntWoCloseOpenNc("F");
                            stgItemMaster.setPrvntWoCloseMissingConfig("F");
                            stgItemMaster.setPrvntWoCloseIncompConfig("F");
                            stgItemMaster.setPrvntWoCloseDeviceConfig("F");
                            stgItemMaster.setPrvntWoCloseRoutedQty("F");
                        }
                        
                        stgItemMaster.setTimeControlledItem("F");
                        stgItemMaster.setSoftwareRequired("F");
                        stgItemMaster.setHazmatControlled("F");
                        stgItemMaster.setItemType("E");
                        stgItemMaster.setSoftwareType("N");
                        stgItemMaster.setLineReplaceableUnit("N");
                        stgItemMaster.setMslLevel("1");
                        stgItemMaster.setCotsItem("F");
                        stgItemMaster.setExternallyManaged("F");
                        stgItemMaster.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgItemMaster.setHostLastImportDate(dateUtils.getDateTime());
                        stgItemMaster.setHostMrpType(agentInfo.getMrpType());

                        stgItemMaster.setHostLastModifiedDate(hostRecordDate);

                        response = stgItemMasterDAO.saveItemMaster(stgItemMaster, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }

                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentItemMaster", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Item Master", interfaceAgentLogDTO);
        }
        return response;
    }

    void joinItemCost(StringBuilder sql) {
        sql.append(" LEFT JOIN TIPQA_ITEM_COST_V  ");
        sql.append(" ON (TIPQA_ITEM_COST_V.INVENTORY_ITEM_ID = IM.INVENTORY_ITEM_ID) ");
        sql.append(" AND (TIPQA_ITEM_COST_V.ORGANIZATION_ID = IM.ORGANIZATION_ID) ");
    }

    void getItamMasterSql(StringBuilder sql, OracleToQAOptions agentOptions, String mainViewName,boolean itemCostViewPresent) {
        sql.append("SELECT IM.ORGANIZATION_ID, ");
        sql.append(" IM.WAREHOUSE, ");
        sql.append(" IM.INVENTORY_ITEM_ID, ");
        sql.append(" IM.LAST_UPDATE_DATE, ");
        sql.append(" IM.PART_NUMBER, ");
        sql.append(" IM.PART_PLANNER, ");
        sql.append(" IM.CLASS_CODE, ");
        sql.append(" IM.PART_REVISION, ");
        sql.append(" IM.PART_DESC, ");
        sql.append(" IM.PART_BUYER, ");
        sql.append(" IM.PROD_GROUP, ");
        sql.append(" IM.COMM_REF_NUM, ");
        sql.append(" IM.INV_CODE, ");
        sql.append(" IM.FACTORY_CODE, ");
        sql.append(" IM.SHELF_LIFE, ");
        sql.append(" IM.SERIAL_NUMBER_CONTROL_CODE, ");
        sql.append(" IM.TRACE_BY_SERIAL_NUMBER, ");
        sql.append(" IM.TRACE_BY_LOT_CODE, ");
        sql.append(" IM.TRACE_BY_DATE_CODE, ");
        sql.append(" IM.TRACE_BY_SHELF_LIFE, ");
        sql.append(" IM.TRACE_BY_RECEIVER_NUMBER, ");
        sql.append(" IM.UNIT_OF_MEASURE, ");
        sql.append(" IM.MODEL_NUMBER, ");
        sql.append(" IM.ITEM_MAKE, ");
        sql.append(" IM.ITEM_BUY, ");
        sql.append(" IM.INSP_REQUIRED, ");
        sql.append(" IM.RI_PLANNING_REQUIRED, ");
        sql.append(" IM.TRANS_TYPE, ");
        sql.append(" ( SELECT DISTINCT  A.CATEGORY  FROM TIPQA_CATEGORIES_V A " +
                " LEFT JOIN TIPQA_ITEM_CATEGORY_V B ON A.CATEGORY_ID = B.CATEGORY_ID " +
                " WHERE IM.INVENTORY_ITEM_ID = B.INVENTORY_ITEM_ID " +
                " AND IM.ORGANIZATION_ID = B.ORGANIZATION_ID " +
                " AND ROWNUM <= 1 "+
                ") AS CATEGORY ");
        if(itemCostViewPresent) {
            sql.append(", TIPQA_ITEM_COST_V.PART_STD_COST ");
        } else {
            sql.append(", NULL ");
        }
        sql.append(" FROM ");
        sql.append(mainViewName + " IM ");
        if(itemCostViewPresent) {
            joinItemCost(sql);
        }
        sql.append(" WHERE 1=1 ");

        if (!agentOptions.organizationID.isEmpty()) {
            sql.append(" AND IM.WAREHOUSE IN :warehouseFilters ");
        }

        sql.append("AND ( IM.LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan

    }

    public Boolean processAgentWorkOrder(InterfaceAgentLogDTO interfaceAgentLogDTO, String subAgentWorkOrder)      // subAgentWorkOrder is not null if its run from its subagent
            throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        List<String> processedWorkOrder = new ArrayList<>();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order");

            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            String orgCode = agentOptions.organizationID;
            String[] orgCodes = orgCode.split(";");
            List<String> orgIds = getOrganizationIds(sessionFactoryORA, orgCodes);
            if (orgIds.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Work Order agent Error: 'Organization Code' is invalid ");
                return false;
            }

            String assignWoAsLotCode = traceableConfigurationListDAO.checkWOasLotCode(agentInfo.getBusinessUnit());
            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            String mainViewName = "TIPQA_WORK_ORDER_V";
            sql.append("select  LAST_UPDATE_DATE, \n" // index 0
                    + " ORGANIZATION_ID, \n"
                    + " WIP_ENTITY_ID, \n"
                    + " WORK_ORDER, \n"
                    + " PRIMARY_ITEM_ID, \n"
                    + " ORDER_QTY, \n" // index 5
                    + " JOB_DATE, \n"
                    + " SCH_COMPLETE_DATE, \n"
                    + " DATE_RELEASED, \n"
                    + " PROJECT_ID, \n"
                    + " TASK_ID, \n" // index 10
                    + " PART_NUMBER, \n"
                    + " PLANNER, \n"
                    + " PART_REVISION, \n"
                    + " WORK_ORDER_TYPE, \n"
                    + " WO_STATUS, \n" // index 15
                    + " ACCT_CLASS_CODE, \n"
                    + " WAREHOUSE, \n"
                    + " PLANNING_GROUP, \n"
                    + " COMPLETION_SUBINVENTORY, \n"
                    + " ROUTING_REVISION, \n"
                    + " ALTERNATE_ROUTING_DESIGNATOR,"
                    + " LOT_NUMBER, " +
                    " WO_PRIORITY from TIPQA_WORK_ORDER_V ");
            sql.append("WHERE 1=1 ");

            if (!isNull(subAgentWorkOrder)) {
                sql.append("AND WORK_ORDER = :subAgentWorkOrder ");
            }

            if (!agentOptions.organizationID.isEmpty()) {
                sql.append("AND ORGANIZATION_ID IN (:orgIds) ");
            }

            if (isNull(subAgentWorkOrder)) {
                sql.append("AND (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan
            }

            Date hostRecordDate = null;
            Date currentDate = null;

            String contractViewName = "TIPQA_CONTRACT_V";

//            StringBuilder contractSql = new StringBuilder(1024);
//            contractSql.append("select CONTRACT from G_PROJECT ");
//            contractSql.append("where PROJECT = :project and (BUSINESS_UNIT in (:businessUnit)) ");
            if (!isNull(sessionFactoryORA)) {
                Session session = null;
                try {
                    session = sessionFactoryORA.openSession();
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Work Order agent Error: " + mainViewName + " not found");
                        return false;
                    }
                    boolean contractViewPresent = isViewPresent(sessionFactoryORA, contractViewName, agentInfo);
                    if (!contractViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Work Order agent Error: " + contractViewName + " not found");
                        return false;
                    }

                    SQLQuery query = session.createSQLQuery(sql.toString());
//                    SQLQuery contractQuery = session.createSQLQuery(contractSql.toString());

                    if (!isNull(subAgentWorkOrder)) {
                        query.setParameter("subAgentWorkOrder", subAgentWorkOrder);
                    }

                    if (!agentOptions.organizationID.isEmpty()) {
                        query.setParameterList("orgIds", orgIds);
                    }

                    if (isNull(subAgentWorkOrder)) {
                        query.setParameter("lastRan", lastRan);
                    }

                    currentDate = lastRan;

                    String project = null;
                    String contract = null;

                    SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());

                    List<Object[]> hostWorkOrders = query.list();
                    for (Object[] queryResult : hostWorkOrders) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        hostRecordDate = (Date) queryResult[0];
                        Long projectId = (queryResult[9] != null) ? ((BigDecimal) queryResult[9]).longValue() : null;
                        Long taskId = (queryResult[10] != null) ? ((BigDecimal) queryResult[10]).longValue() : null;
                        SQLQuery projectQuery = getProjectQuery(agentOptions, session, taskId, contractViewName);
                        if (projectId != null) {
                            projectQuery.setParameter("projectId", projectId);
                            projectQuery.setParameter("orgIds", orgIds);
                            if(!isNull(taskId)){
                                projectQuery.setParameter("taskId", taskId);
                            }
                            List<String> projectQueryResult = projectQuery.list();
                            if (projectQueryResult.size() == 0) {
                                project = null;
                            } else {
                                project = (String) projectQueryResult.get(0);
                            }
                        } else {
                            project = null;
                        }

                        if (project != null) {
                            List<String> busList = new ArrayList();
                            busList = businessUnitDAO.getBusinessUnitList(agentInfo.getBusinessUnit());
                            contract = stgWorkOrderDAO.getContractFromGontract(project, busList);
                        } else {
                            contract = null;
                        }

                        StgWorkOrder stgWorkOrder = new StgWorkOrder();

                        stgWorkOrder.setHostLastImportDate(dateUtils.getDateTime());
                        stgWorkOrder.setHostOrganization(queryResult[1].toString());
                        stgWorkOrder.setHostLastModifiedDate(hostRecordDate);
                        stgWorkOrder.setHostMrpType(agentInfo.getMrpType());
                        stgWorkOrder.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgWorkOrder.setrStatus("A");
                        stgWorkOrder.setTransType("A");

                        stgWorkOrder.setWorkOrder(queryResult[3] != null ? String.valueOf(queryResult[3]) : "");
                        stgWorkOrder.setOrderQty((BigDecimal) queryResult[5]);
                        stgWorkOrder.setJobDate((Date) queryResult[6]);
                        stgWorkOrder.setSchCompleteDate((Date) queryResult[7]);
                        stgWorkOrder.setProjectId(projectId);
                        stgWorkOrder.setTaskId(taskId);
                        stgWorkOrder.setPartNumber(queryResult[11] != null ? String.valueOf(queryResult[11]) : "");
                        stgWorkOrder.setPlanner(queryResult[12] != null ? String.valueOf(queryResult[12]) : "");
                        stgWorkOrder.setPartRevision(queryResult[13] != null ? String.valueOf(queryResult[13]) : "");
                        stgWorkOrder.setWorkOrderType(queryResult[14] != null ? String.valueOf(queryResult[14]) : "P");
                        stgWorkOrder.setWorkOrderStatus(queryResult[15] != null ? String.valueOf(queryResult[15]) : "REL");
                        stgWorkOrder.setAcctClassCode(queryResult[16] != null ? String.valueOf(queryResult[16]) : "");
                        stgWorkOrder.setWarehouse(queryResult[17] != null ? String.valueOf(queryResult[17]) : "");
                        stgWorkOrder.setPlanningGroup(queryResult[18] != null ? String.valueOf(queryResult[18]) : "");
                        stgWorkOrder.setCompletionSubinventory(queryResult[19] != null ? String.valueOf(queryResult[19]) : "");
                        stgWorkOrder.setMrpRouteRev((String)queryResult[20]);
                        stgWorkOrder.setAlternate((String)queryResult[21]);
                        stgWorkOrder.setLotCode(queryResult[22] != null ? (String)queryResult[22]
                                : "T".equals(assignWoAsLotCode) ? stgWorkOrder.getWorkOrder() : null);
                        stgWorkOrder.setHostWorkOrderPriority(queryResult[23] == null? null: ((BigDecimal)queryResult[23]).longValue());
                        stgWorkOrder.setProject(project);
                        stgWorkOrder.setContract(contract);

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "WorkOrder record: " + stgWorkOrder.getWorkOrder(), logs);

                        response = stgWorkOrderDAO.saveWorkOrder(stgWorkOrder, true, logId, agentInfo, logs);

                        // Process WO as LotCode subagent
                        processSubAgentWoAsLotCode(agentInfo, logId, snSetup, stgWorkOrder, logs);
                        processSubAgentWoSNAssign(snSetup, stgWorkOrder, orgIds, interfaceAgentLogDTO);
                        processedWorkOrder.add(stgWorkOrder.getWorkOrder());

                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } catch (Exception ex) {
                    logExceptionForAgent(ex, "nterfaceOracleToTipQaDAO.processAgentWorkOrder", interfaceAgentLogDTO);
                } finally {
                    if (session != null) {
                        session.close();
                    }
                    if (isNull(subAgentWorkOrder)) {
                        interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    }
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order", logs);
                }

                // WO Pick List
                if (agentOptions.activateWorkOrderPickList != null && agentOptions.activateWorkOrderPickList == true && isNull(subAgentWorkOrder)) {
                    processSubAgentWoPicklist(agentInfo, logId, logs);
                }

                //WO Customer
                if (agentOptions.activateWOCustomer != null && agentOptions.activateWOCustomer == true && isNull(subAgentWorkOrder)) {
                    response = processWorkOrderCustomerAgent(orgIds, response, interfaceAgentLogDTO);
                }

                // WO Routing
                if (agentOptions.activateWORouting != null && agentOptions.activateWORouting && isNull(subAgentWorkOrder)) {
                    processAgentWorkOrderRouting(sessionFactoryORA, agentInfo, logId, agentOptions, logs);
                }

                // WO Operations
                if (agentOptions.activateWORouting != null && agentOptions.activateWORouting == true && isNull(subAgentWorkOrder)) {
                    processSubAgentOperations(interfaceAgentLogDTO);
                }

                if (agentInfo.getInterfaceOptions().getOracleToQAOptionsData() != null && agentInfo.getInterfaceOptions().getOracleToQAOptionsData().snAssignFrom == 1 && isNull(subAgentWorkOrder)) {
                    processSerialNumberForWorkOrderWipOperation(interfaceAgentLogDTO);
                }

                /*Work Order BOM*/
                if (agentOptions.activateWOBOM != null && agentOptions.activateWOBOM && isNull(subAgentWorkOrder)) {
                    response = processAgentWorkOrderBom(processedWorkOrder, interfaceAgentLogDTO);
                }
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceOracleToTipQaDAO.processAgentWorkOrder", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Work Order", interfaceAgentLogDTO);
        }
        return response;
    }

    private List<Object[]> getHostWorkOrderRoutings(Session session, String viewName, Date lastRan,String deletionViewName,
                                                    Boolean deletionViewPresent,  OracleToQAOptions agentOptions, List<String> orgIds) {
        StringBuilder viewColumns = new StringBuilder(1024);
        viewColumns.append(" LAST_UPDATE_DATE, ");
        viewColumns.append(" TRANS_TYPE, ");
        viewColumns.append(" ORGANIZATION_ID, ");
        viewColumns.append(" WIP_ENTITY_ID, ");
        viewColumns.append(" ROUTE_CODE, ");
        viewColumns.append(" WORK_ORDER, ");
        viewColumns.append(" STEP_ORDER, ");
        viewColumns.append(" STEP_ORDER_DESC, ");
        viewColumns.append(" OPERATION_CODE, ");
        viewColumns.append(" OPERATION_SEQUENCE_ID, ");
        viewColumns.append(" STANDARD_OPERATION_ID, ");
        viewColumns.append(" DEPT_CODE, ");
        viewColumns.append(" ALTERNATE_ROUTING_DESIGNATOR ");

        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT * FROM ( ");
        sql.append(" SELECT ").append(viewColumns).append(" FROM ").append(viewName);
        sql.append(" WHERE 1=1 ");

        if (!agentOptions.organizationID.isEmpty()) {
            sql.append("AND ORGANIZATION_ID IN (:orgIds) ");
        }

        sql.append("AND (LAST_UPDATE_DATE > :lastRan) ");  //or LAST_UPDATE_DATE_SETS > :lastRan

        if(deletionViewPresent) {
            sql.append(" UNION ALL ");
            sql.append(" SELECT ").append(viewColumns).append(" FROM ").append(deletionViewName);
            sql.append(" WHERE 1=1 ");

            if (!agentOptions.organizationID.isEmpty()) {
                sql.append("AND ORGANIZATION_ID IN (:orgIds) ");
            }
            sql.append("AND (LAST_UPDATE_DATE > :lastRan) ");  //or LAST_UPDATE_DATE_SETS > :lastRan

        }
        sql.append(" ) ");
        sql.append("ORDER BY LAST_UPDATE_DATE, ORGANIZATION_ID, ROUTE_CODE, WORK_ORDER ");
        SQLQuery query = session.createSQLQuery(sql.toString());

        if (!agentOptions.organizationID.isEmpty()) {
            query.setParameterList("orgIds", orgIds);
        }
        query.setParameter("lastRan", lastRan);


        return query.list();
    }

    private Boolean processAgentWorkOrderRouting(SessionFactory sessionFactoryORA, AgentInfoDTO agentInfo,
                                                 long logId, OracleToQAOptions agentOptions, List<AgentLogDTO> logs) throws Exception{
        Boolean response = false;
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Routing", logs);
        Date lastRan = null;
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_ROUTING", interfaceTimeZoneId);
        lastRan = hostDateObj.getDateModified();

        StringBuilder woRoutingSql = new StringBuilder(1024);
        String routeViewName = "TIPQA_WO_ROUTING_V";

        Date hostRecordDate = null;
        Date currentDate = null;

        String orgCode = agentOptions.organizationID;
        String[] orgCodes = orgCode.split(";");
        List<String> orgIds = getOrganizationIds(sessionFactoryORA, orgCodes);

        if (!isNull(sessionFactoryORA)) {
            Session session = null;
            try {
                session = sessionFactoryORA.openSession();
                boolean routeViewPresent = isViewPresent(sessionFactoryORA, routeViewName, agentInfo);
                if (!routeViewPresent) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Work Order agent Error: " + routeViewName + " not found");

                    return false;
                }
                String deletionViewName = "TIPQA_WO_ROUTING_DV";
                Boolean routingDeletionViewPresent = isViewPresent(sessionFactoryORA, deletionViewName, agentInfo);
                woRoutingSql.append("   ) ");

                List<Object[]> hostWoRouting = getHostWorkOrderRoutings(session, routeViewName, lastRan, deletionViewName,
                        routingDeletionViewPresent, agentOptions, orgIds);

                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "Work Order agent host routings searched");

                currentDate = lastRan;
                Object[] prevHeader = {null, null, null};
                Object[] curHeader = new Object[3];

                long routeHeaderId = 0;


                for (Object[] queryResult : hostWoRouting) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    hostRecordDate = (Date) queryResult[0];

                    String organizationId = queryResult[2].toString();
                    String routeCode = (String) queryResult[4];
                    String workOrder = (String) queryResult[5];
                    String alternateRoutingDesignator = (String) queryResult[12];
                    curHeader[0] = organizationId;
                    curHeader[1] = routeCode;
                    curHeader[2] = workOrder;

                    GWorkOrders gWorkOrder = stgWorkOrderDAO.getWorkOrder(agentInfo.getBusinessUnit(), workOrder);
                                /*boolean workOrderExists = gWorkOrder.getGWorkOrdersPk() > 0L;
                                if (!workOrderExists) {
                                    *//*StgWorkOrder stgWorkOrder = stgWorkOrderDAO.getStgWorkOrder(agentInfo.getBusinessUnit(), workOrder, "A");
                                    if (isNull(stgWorkOrder)) {
                                        processAgentWorkOrder(agentInfo, logId, workOrder);
                                    }*//*
                                    //Confuses me. There is always an extra loop.... What will happen to gWorkOrder when this continues.
                                    currentDate = null;
                                    continue;
                                }*/
                    //only process WO Routing with a matching WO alternate routing designator if not null
                    if (!isNull(gWorkOrder)
                            && !StringHelper.isNullorEmpty(gWorkOrder.getAlternate())
                            && !gWorkOrder.getAlternate().equals(alternateRoutingDesignator)) {
                        //currentDate = null;
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                        continue;
                    }

                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order Routing record: " + queryResult[3].toString(), logs);

                    StgWorkOrderRouteHeader stgWoRouteHeader = new StgWorkOrderRouteHeader();

                    if (!Arrays.equals(prevHeader, curHeader)) {
                        stgWoRouteHeader.setHostLastImportDate(dateUtils.getDateTime());
                        stgWoRouteHeader.setHostOrganization((String) organizationId);
                        stgWoRouteHeader.setHostLastModifiedDate(hostRecordDate);
                        stgWoRouteHeader.setHostMrpType(agentInfo.getMrpType());
                        stgWoRouteHeader.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgWoRouteHeader.setrStatus("A");
                        stgWoRouteHeader.setTransType((String) (queryResult[1]+""));

                        stgWoRouteHeader.setWorkOrder((String) queryResult[5]);

                        stgWoRouteHeader.setTemplateRouteNumberUsed(1L);
                        stgWoRouteHeader.setWorkOrderStatus("REL");

                        response = stgWorkOrderRouteHeaderDAO.saveWorkOrderRouteHeader(stgWoRouteHeader, true, logId, agentInfo, logs);

                        prevHeader = Arrays.copyOf(curHeader, curHeader.length);

                        StgWorkOrderRouteHeader savedStgRouteHeader = stgWorkOrderRouteHeaderDAO.getStgRouteHeader(organizationId, workOrder, agentInfo.getBusinessUnit());
                        if (savedStgRouteHeader != null) {
                            routeHeaderId = savedStgRouteHeader.getWorkOrderRouteHeaderId();
                        }
                    }

                    StgWorkOrderOperationSteps stgWorkOrderOperationSteps = new StgWorkOrderOperationSteps();

                    stgWorkOrderOperationSteps.setHostLastImportDate(dateUtils.getDateTime());
                    stgWorkOrderOperationSteps.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgWorkOrderOperationSteps.setrStatus("A");
                    stgWorkOrderOperationSteps.setTransType((String) (queryResult[1]+""));

                    stgWorkOrderOperationSteps.setStepOrder((queryResult[6] != null) ? ((BigDecimal) queryResult[6]).longValue() : 0L);
                    stgWorkOrderOperationSteps.setStepOrderDesc((String) queryResult[7]);
                    String operationCode = (String) queryResult[8];
                    if (operationCode != null) {
                        operationCode = operationCode.toUpperCase();
                    }
                    stgWorkOrderOperationSteps.setOperationCode(operationCode);
                    stgWorkOrderOperationSteps.setDeptCode((String) queryResult[11]);

                    stgWorkOrderOperationSteps.setLaunchExternalType("N");
                    stgWorkOrderOperationSteps.setAltOperation("N");
                    stgWorkOrderOperationSteps.setOpControlInspection("F");
                    stgWorkOrderOperationSteps.setOpControlManufacturing("F");
                    stgWorkOrderOperationSteps.setOpControlOsp("F");

                    // set the header id
                    stgWorkOrderOperationSteps.setWorkOrderRouteHeaderId(routeHeaderId);

                    if (null != stgWorkOrderOperationSteps.getAltOperation()) {
                        stgWorkOrderOperationSteps.setOperationStatus(("Y".equals(stgWorkOrderOperationSteps.getAltOperation())) ? "A" : "W");
                    }

                    response = stgWorkOrderOperationStepsDAO.saveWorkOrderOperationSteps(stgWorkOrderOperationSteps, true, logId, agentInfo, logs);

                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                if (session != null) {
                    session.close();
                }
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order Routing", logs);
            }
        }
        return response;
    }

    public Boolean processAgentWorkOrderBom(List<String> processedWorkOrder, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();

        try {

            StgBomUpper lastStgUpperProcessed = new StgBomUpper();
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order BOM", logs);
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WORK_ORDER_BOM", interfaceTimeZoneId);

            Date lastRan = hostDateObj.getDateModified();

            Date currentDate = null;
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = null;
                try {

                    session = sessionFactoryORA.openSession();
                    Boolean isMainViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_WOBOM_V", agentInfo);
                    Boolean isDeletionViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_WOBOM_DV", agentInfo);

                    Boolean isRedesViewPresent = false;

                    if (agentOptions.explodeBOM) {
                        isRedesViewPresent = isViewPresent(sessionFactoryORA, "TIPQA_WOBOM_RDES_V", agentInfo);
                    }

                    if (!isMainViewPresent || (agentOptions.explodeBOM && !isRedesViewPresent)) {
                        String viewName = !isMainViewPresent ? "TIPQA_WOBOM_V" : "TIPQA_WOBOM_RDES_V";
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Order BOM View: " + viewName + " is missing");
                        return false;
                    }

                    if (!isDeletionViewPresent) {
                        String viewName = "TIPQA_WOBOM_DV";
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Work Order BOM Deletion View: " + viewName + " is missing");        
                    }

                    StringBuilder sql = new StringBuilder(1024);
                    sql.append("SELECT * FROM ( ");
                    StringBuilder viewColumns = new StringBuilder(1024);
                    viewColumns.append(" LAST_UPDATE_DATE, ");
                    viewColumns.append(" TRANS_TYPE, ");
                    viewColumns.append(" TYPE_RECORD, ");
                    viewColumns.append(" ORGANIZATION_ID, ");
                    viewColumns.append(" BOM_CONFIG_ID, ");
                    viewColumns.append(" WORK_ORDER, ");
                    viewColumns.append(" UL_PART_NUMBER, ");
                    viewColumns.append(" UL_PART_DESC, ");
                    viewColumns.append(" UL_PART_REV, ");
                    viewColumns.append(" LL_COMPONENT_FIND_NUMBER, ");
                    viewColumns.append(" STEP_ORDER, ");
                    viewColumns.append(" LL_PART_NUMBER, ");
                    viewColumns.append(" LL_PART_REV, ");
                    viewColumns.append(" LL_QUANTITY, ");
                    viewColumns.append(" ORDER_QTY, ");
                    viewColumns.append(" COMPONENT_CONFIG_ID, ");
                    viewColumns.append(" LL_EFFECT_START_DATE, ");
                    viewColumns.append(" LL_COMPONENT_RELEASE_DATE, ");
                    viewColumns.append(" LL_EFFECT_END_DATE, ");
                    viewColumns.append(" LL_COMMENTS, ");
                    viewColumns.append(" LL_REF_DESIGNATOR, ");
                    viewColumns.append(" QTY_TYPE, ");
                    viewColumns.append(" LL_SUPPLY_TYPE ");
                    sql.append(" SELECT " + viewColumns + " from TIPQA_WOBOM_V ");
                    sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                    sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");

                    if (isDeletionViewPresent) {
                        sql.append(" UNION SELECT " + viewColumns + " from TIPQA_WOBOM_DV ");
                        sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                        sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");
                    }

                    if (agentOptions.explodeBOM) {
                        sql.append(" UNION SELECT " + viewColumns + " from TIPQA_WOBOM_RDES_V ");
                        sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
                        sql.append(" AND (LAST_UPDATE_DATE > :lastRan) ");
                    }
                    sql.append(" ) ORDER BY UL_PART_NUMBER, UL_PART_REV, WORK_ORDER, BOM_CONFIG_ID, TYPE_RECORD, TRANS_TYPE ");

                    agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
                    Map<String, String> orgIdCodeMap = getOrganizationIdsWithOrgCodes(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    List<Object []> needToValidateWoBomList = new ArrayList<>();
                    
                    if(orgIdCodeMap.isEmpty()){
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "BOM filter 'Organization Code' is invalid", logs);
                        return false;
                    }

                    SQLQuery query = session.createSQLQuery(sql.toString());

                    query.setParameter("orgIds", orgIdCodeMap.keySet());
                    query.setParameter("lastRan", lastRan);


                    currentDate = lastRan;

                    logger.debug("DEBUG WOBOM query is "+ sql.toString() +
                            " and the OrgIds is ==> " + orgIdCodeMap.keySet().toString() +
                            "lastRan " + lastRan.toString());

                    //List<Object[]> hostWoBomList = query.list();
                    Object queryList = query.list();

                    List<Object[]> hostWoBomList = (List<Object[]>) queryList;
                    ProcessSubAgentDTO processAgentDTO = new ProcessSubAgentDTO(agentInfo, logId, logs, orgIdCodeMap, currentDate, lastStgUpperProcessed);
                    Map<String, Boolean> processedWorkOrderMap = convertListToMap(processedWorkOrder);
                    SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());
                    for (Object[] queryResult: hostWoBomList) {

                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        String workOrder = (String) queryResult[5];
                        if(!processedWorkOrderMap.containsKey(workOrder)) {
                            needToValidateWoBomList.add(queryResult);
                            continue;
                        }
                        processWorkOrderBOMRecordToStage(processAgentDTO, queryResult, snSetup);
                        currentDate = processAgentDTO.getCurrentDate();
                    }

                    List<String> needToValidateWorkOrderList = needToValidateWoBomList
                            .stream()
                            .map(woBomFromErp -> (String) woBomFromErp[5])
                            .distinct()
                            .collect(Collectors.toList());

                    List<String> validatedWorkOrders  = stgWorkOrderDAO.getWorkOrders(needToValidateWorkOrderList, agentInfo.getBusinessUnit());
                    Map<String, Boolean> validatedWorkOrderMap = convertListToMap(validatedWorkOrders);

                    for(Object[] queryResult: needToValidateWoBomList) {

                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        String workOrder = (String) queryResult[5];
                        if (!validatedWorkOrderMap.containsKey(workOrder)) {
                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, "Work Order BOM record coming to the interface before Work Order, Work Order :" + workOrder, logs);
                            currentDate = null;
                            processAgentDTO.setCurrentDate(currentDate);
                            continue;
                        }
                        processWorkOrderBOMRecordToStage(processAgentDTO, queryResult, snSetup);
                        currentDate = processAgentDTO.getCurrentDate();
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order Bom", logs);
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentWorkOrderBom", interfaceAgentLogDTO);
        }
        return response;
    }

    private boolean processWorkOrderBOMRecordToStage(ProcessSubAgentDTO processSubAgentDTO, Object[] queryResult, SnSetup snSetup) throws Exception{
        boolean response = false;
        AgentInfoDTO agentInfo = processSubAgentDTO.getAgentInfo();
        List<AgentLogDTO> logs = processSubAgentDTO.getLogs();
        long logId = processSubAgentDTO.getLogId();
        Map<String, String> orgIdCodeMap = processSubAgentDTO.getOrgIdCodeMap();
        StgBomUpper lastStgUpperProcessed = processSubAgentDTO.getLastStgBomUpperProcessed();
        Date currentDate = processSubAgentDTO.getCurrentDate();

        Date hostRecordDate = (Date) queryResult[0];
        String transType = queryResult[1] == null ? null : queryResult[1].toString();
        String typeRecord = queryResult[2].toString();
        StgBomUpper stgBomUpper = stgBomDAO.getStgWoBomUpper(queryResult, agentInfo, orgIdCodeMap, snSetup);
        stgBomUpper.setTransType("BILL".equals(typeRecord) ? transType : "A");
        stgBomUpper.setHostLastModifiedDate(hostRecordDate);

        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Work Order Bom record: " + stgBomUpper.getUlPartNumber(), logs);

        Boolean shouldInsertUpper = ("BILL".equals(typeRecord) && "D".equals(transType)) || ("COMP".equals(typeRecord));
        Boolean isAlreadyInserted = Objects.equals(stgBomUpper.getUlPartNumber(), lastStgUpperProcessed.getUlPartNumber())
                && Objects.equals(stgBomUpper.getUlPartRev(), lastStgUpperProcessed.getUlPartRev())
                && Objects.equals(stgBomUpper.getWorkOrder(), lastStgUpperProcessed.getWorkOrder())
                && Objects.equals(stgBomUpper.getBomConfigId(), lastStgUpperProcessed.getBomConfigId());
        if (shouldInsertUpper && !isAlreadyInserted) {
            response = stgBomDAO.saveBomUpper(stgBomUpper, true, logId, agentInfo, logs);
            lastStgUpperProcessed = stgBomUpper;
            processSubAgentDTO.setLastStgBomUpperProcessed(stgBomUpper);
        }
        StgBomLower stgBomLower = stgBomDAO.getStgWoBomLower(queryResult, agentInfo);
        stgBomLower.setBomUpperId(lastStgUpperProcessed.getBomUpperId());
        stgBomLower.setTransType(transType);

        Boolean shouldSkipLower = "BILL".equals(typeRecord);

        if (!shouldSkipLower) {
            response = stgBomDAO.saveBomLower(stgBomLower, true, logId, agentInfo, logs);
        }
        if (currentDate == null || (currentDate != null && hostRecordDate.after(currentDate))) {
            processSubAgentDTO.setCurrentDate(hostRecordDate);
        }
        return response;
    }

    private Map<String, Boolean> convertListToMap (List<String> list) {
        Map<String, Boolean> map = new HashMap<>();
        for(String value : list) {
            map.put(value, true);
        }
        return map;
    }

    public Boolean processSubAgentWoSNAssign(SnSetup snSetup, StgWorkOrder workOrder, List<String> orgIds, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {

        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        long logId = interfaceAgentLogDTO.getLogId();
        List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(agentInfo.getBusinessUnit());
        GItemMaster itemMaster = stgWorkOrderDAO.getRouteInfo(workOrder.getPartNumber(), agentInfo.getBusinessUnit(), businessUnitList);
        if (itemMaster == null) {
            agentLog.addAgentLogDetails(agentInfo,logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The PartNumber %s from Work Order Part not found in the Item Master",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
            return false;
        }
        GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        List<String> buList = new ArrayList<>();
        buList.add(buObject.getBusinessUnit());
        buList.add(buObject.getParentBu());

        List<GWorkOrderType> typeList = stgWorkOrderDAO.getWorkOrderType(workOrder.getWorkOrderType(), buList);
        GWorkOrderType workOrderType = null;
        boolean autoAssignActivate = false;
        if (typeList.isEmpty() || typeList.get(0) == null) {
            autoAssignActivate = false;
        } else {
            workOrderType = typeList.get(0);
            if ("T".equals(workOrderType.getAutoAssignSerialNumbers())
                    && workOrder.getOrderQty() != null
                    && workOrder.getOrderQty().compareTo(BigDecimal.ZERO) > 0
                    && !StringHelper.isNullorEmpty(workOrder.getPartNumber())) {
                autoAssignActivate = true;
            }
        }
        
        if (agentInfo.getInterfaceOptions().getOracleToQAOptionsData().snAssignFrom == 0) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order SN Assign", logs);
            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT \n"
                    + " LAST_UPDATE_DATE,\n"
                    + " INVENTORY_ITEM_ID,\n"
                    + " WO_PART_NUMBER,\n"
                    + " PART_NUMBER,\n"
                    + " SERIAL_NUMBER,\n"
                    + " ORGANIZATION_ID,\n"
                    + " WIP_ENTITY_ID,\n"
                    + " WORK_ORDER,\n"
                    + " OP_DATETIME\n"
                    + " FROM TIPQA_SN_ASSIGN_DJ_V \n"
                    + " WHERE WORK_ORDER = :workOrder \n"
                    + " AND ORGANIZATION_ID IN (:orgIds)");
            String mainViewName = "TIPQA_SN_ASSIGN_DJ_V";
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            Session session = null;
            try {
                session = sessionFactoryORA.openSession();
                boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                if (!mainViewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "WOSnAssign subagent Error: " + mainViewName + " not found", logs);
                    
                    return false;
                }
                NativeQuery query = session.createNativeQuery(sql.toString());
                query.setParameter("workOrder", workOrder.getWorkOrder());
                query.setParameterList("orgIds", orgIds);
                List<Object[]> viewSnList = query.list();

                List<StgSerialAssign> oracleSnList = new ArrayList<>();
                List<StgSerialAssign> finalSnList = new ArrayList<>();

                if ("3".equals(workOrder.getWorkOrderType())) {
                    if (viewSnList != null && !viewSnList.isEmpty()) {
                        oracleSnViewToIntDomainList(viewSnList, oracleSnList, workOrder, workOrderType, buObject, snSetup, itemMaster, agentInfo);
                        for (StgSerialAssign serialSn : oracleSnList) {
                            GSerialAssign existingSn = serialAssignDAO.getGSerialAssignRecord(serialSn.getSerialnum(), serialSn.getPartNumber(), workOrder.getBusinessUnit());
                            if (existingSn == null) {
                                finalSnList.add(serialSn);
                            } else if (autoAssignActivate == true) {
                                serialSn.setOperation(snSetup.getDfltReAsgnOpcde() == null ? snSetup.getDfltReAsgnOpcde() : EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_REASSIGN_OPERATION.getValue());
                                finalSnList.add(serialSn);
                            }
                        }
                        saveOracleSnToWorkOrder(agentInfo, workOrder, itemMaster, buObject, logId, finalSnList, logs);
                    } else if (autoAssignActivate == true) {
                        autoAssignSerialToWorkOrder(agentInfo, workOrder, snSetup, itemMaster, buObject, logId, workOrderType, logs);
                    }
                } else if ("1".equals(workOrder.getWorkOrderType())) {
                    if (viewSnList != null && !viewSnList.isEmpty()) {
                        oracleSnViewToIntDomainList(viewSnList, oracleSnList, workOrder, workOrderType, buObject, snSetup, itemMaster, agentInfo);
                        for (StgSerialAssign serialSn : oracleSnList) {
                            GSerialAssign existingSn = serialAssignDAO.getGSerialAssignRecord(serialSn.getSerialnum(), serialSn.getPartNumber(), workOrder.getBusinessUnit());
                            if (existingSn != null) {
                                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                        String.format("This Part Number/Serial Number Combination has already been assigned to an existing Work Order (%s) in TIPQA.",
                                                existingSn.getWorkOrder()), logs);
                            } else if (autoAssignActivate) {
                                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                        "TIPQA has been activated to Auto-Assign Serial Numbers. The Serial Number from Oracle will be ignored.", logs);
                                autoAssignSerialToWorkOrderForSingleQty(agentInfo, workOrder, snSetup, itemMaster, buObject, logId, workOrderType, finalSnList, logs);
                            } else {
                                finalSnList.add(serialSn);
                            }
                        }
                        saveOracleSnToWorkOrder(agentInfo, workOrder, itemMaster, buObject, logId, finalSnList, logs);
                    } else if (autoAssignActivate == true) {
                        autoAssignSerialToWorkOrder(agentInfo, workOrder, snSetup, itemMaster, buObject, logId, workOrderType, logs);
                    }
                }
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order SN Assign", logs);
            } catch (Exception e) {
                logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processSubAgentWoSNAssign", interfaceAgentLogDTO);
            } finally {
                if (session != null) {
                    session.close();
                }
            }
        }
        return true;
    }

    public boolean processSerialNumberForWorkOrderWipOperation(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();

        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order SN Assign", logs);
        SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        SnSetup snSetup = stgWorkOrderDAO.getSnSetup(agentInfo.getBusinessUnit());
        Date lastRan = null;
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_SNASSIGN_OP", interfaceTimeZoneId);
        lastRan = hostDateObj.getDateModified();
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT LAST_UPDATE_DATE, \n"
                + "       ORGANIZATION_ID, \n"
                + "       WORK_ORDER, \n"
                + "       WO_PART_NUMBER, \n"
                + "       WIP_OPERATION, \n"
                + "       WIP_TRANS_TYPE, \n"
                + "       PART_NUMBER, \n"
                + "       SERIAL_NUMBER, \n"
                + "       INVENTORY_ITEM_ID, \n"
                + "       WIP_ENTITY_ID, \n"
                + "       OP_DATETIME \n"
                + " FROM   TIPQA_SN_ASSIGN_OP_V\n"
                + " WHERE LAST_UPDATE_DATE >= :lastUpdateDate ");
        String mainViewName = "TIPQA_SN_ASSIGN_OP_V";
        List<SNAssignTransTypeList> transTypeList = agentInfo.getInterfaceOptions().oracleToQAOptions.snAssignTransTypeList;
        if (transTypeList != null && !transTypeList.isEmpty()) {
            sql.append(" AND ( ");
            for (int i = 0; i < transTypeList.size(); i++) {
                if (i > 0) {
                    sql.append("OR");
                }
                sql.append(" ( ")
                        .append(" WIP_OPERATION = :wipOperation" + i)
                        .append(" AND UPPER(WIP_TRANS_TYPE) = :wipTransType" + i)
                        .append(" AND ORGANIZATION_ID IN :orgFilter" + i)
                        .append(" ) ");
            }
            sql.append(" ) ");
        }
        List<String> buList = new ArrayList<>();
        buList.add(buObject.getBusinessUnit());
        buList.add(buObject.getParentBu());
        Session session = null;
        try {
            session = sessionFactoryORA.openSession();
            boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
            if (!mainViewPresent) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "SerialNumberForWorkOrderWipOperation Error: " + mainViewName + " not found");
                return false;
            }
            NativeQuery query = session.createNativeQuery(sql.toString());

            query.setParameter("lastUpdateDate", lastRan);
            if (transTypeList != null && !transTypeList.isEmpty()) {
                for (int i = 0; i < transTypeList.size(); i++) {
                    SNAssignTransTypeList transType = transTypeList.get(i);
                    String[] orgCodes;
                    if (StringHelper.isNullorEmpty(transType.invOrg)) {
                        transType.invOrg = "";
                    }
                    orgCodes = transType.invOrg.split(";");
                    List<String> orgFilter = getOrganizationIds(sessionFactoryORA, orgCodes);
                    query.setParameter("wipOperation" + i, transType.wipOperation);
                    query.setParameter("wipTransType" + i, transType.wipTransType);
                    query.setParameterList("orgFilter" + i, orgFilter);
                }
            }

            List<Object[]> viewSnList = query.list();
            for (Object[] element : viewSnList) {

                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }

                GItemMaster itemMaster = stgWorkOrderDAO.getRouteInfo((String) element[3], agentInfo.getBusinessUnit(), buList);
                GWorkOrders gWorkOrder = stgWorkOrderDAO.getWorkOrder(agentInfo.getBusinessUnit(), (String) element[2]);
                StgWorkOrder workOrder = new StgWorkOrder();
                if (gWorkOrder.getGWorkOrdersPk() <= 0) {
                    workOrder = stgWorkOrderDAO.getStgWorkOrder(agentInfo.getBusinessUnit(), (String) element[2]);
                } else {
                    workOrder.setWorkOrder(gWorkOrder.getWorkOrder());
                    workOrder.setOrderQty(gWorkOrder.getOrderQty());
                }
                if (workOrder == null) {
                    workOrder = new StgWorkOrder();
                    workOrder.setWorkOrder(gWorkOrder.getWorkOrder());
                    workOrder.setOrderQty(BigDecimal.ZERO);
                }

                List<GWorkOrderType> typeList = stgWorkOrderDAO.getWorkOrderType(workOrder.getWorkOrderType(), buList);
                GWorkOrderType workOrderType = null;
                if (typeList != null && !typeList.isEmpty()) {
                    workOrderType = typeList.get(0);
                }

                StgSerialAssign newSn = new StgSerialAssign();
                newSn.setSerialnum((String) element[7]);
                newSn.setPartNumber((String) element[6]);
                newSn.setWorkOrder((String) element[2]);
                newSn.setHostOrganization(element[1] == null ? "" : element[1].toString());
                newSn.setComponent((String) element[6]);
                newSn.setrStatus("A");
                newSn.setOperation(snSetup.getDefaultOpcodeConfig() != null ? snSetup.getDefaultOpcodeConfig(): EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_ASSIGN_OPERATION.getValue());
                newSn.setOpdatetime(dateUtils.getCurrentUTCDate());
                newSn.setOperator("system");
                newSn.setFromHost("T");
                newSn.setBusinessUnit(agentInfo.getBusinessUnit());
                String autoCreateConfig = "F";
                if ("T".equals(buObject.getAutoCreateConfiguration())
                        && "T".equals(itemMaster.getConfigurationRequired())
                        && workOrder.getOrderQty() != null
                        && workOrder.getOrderQty().compareTo(BigDecimal.ZERO) > 0
                        && workOrderType != null
                        && "F".equals(workOrderType.getSuppressAutoCreateTc())) {
                    autoCreateConfig = "T";
                }
                newSn.setCreateConfiguration(autoCreateConfig);
                newSn.setHostMrpType(agentInfo.getMrpType());
                newSn.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                List<StgSerialAssign> finalList = new ArrayList<>();
                finalList.add(newSn);
                saveOracleSnToWorkOrder(agentInfo, workOrder, itemMaster, buObject, logId, finalList, logs);
            }
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order SN Assign", logs);
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processSerialNumberForWorkOrderWipOperation", interfaceAgentLogDTO);
        } finally {
            interfaceDAO.setAgentHostTableDate(hostDateObj, dateUtils.getCurrentUTCDate(), lastRan, interfaceTimeZoneId);
            if (session != null) {
                session.close();
            }
        }
        return true;
    }

    public boolean saveOracleSnToWorkOrder(AgentInfoDTO agentInfo, StgWorkOrder workOrder, GItemMaster itemMaster, GBusinessUnit buObject,
                                           long logId, List<StgSerialAssign> finalList, List<AgentLogDTO> logs) throws Exception {

        List<GSerialAssign> existingSerialList = serialAssignDAO.getGSerialAssignRecords(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        List<StgSerialAssign> existingStgSerialList = stgWorkOrderDAO.getStgSnTransForWorkOrder(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        int orderQty = workOrder.getOrderQty() == null ? 0 : workOrder.getOrderQty().intValue();
        int totalSn = existingSerialList.size() + existingStgSerialList.size();
        for (StgSerialAssign sn : finalList) {
            if (totalSn >= orderQty) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The total Serial Numbers assigned in G_SERIAL_ASSIGN and STG_SERIAL_ASSIGN combined %d already met or exceeds the Quantity Requested %d",
                                workOrder.getWorkOrder(), totalSn, orderQty), logs);
                break;
            }
            totalSn++;
            stgSerialAssignDAO.saveOrUpdateStgSerialAssign(sn, logId, agentInfo, logs);
        }
        if (itemMaster != null) {
            businessUnitDAO.saveOrUpdateObject(itemMaster);
        }
        return true;
    }

    private void oracleSnViewToIntDomainList(List<Object[]> viewSnList,
            List<StgSerialAssign> oracleSnList,
            StgWorkOrder workOrder,
            GWorkOrderType workOrderType,
            GBusinessUnit buObject,
            SnSetup snSetup,
            GItemMaster itemMaster, 
            AgentInfoDTO agentInfo) throws SQLException {
        for (Object[] element : viewSnList) {
            StgSerialAssign newSn = new StgSerialAssign();
            newSn.setSerialnum((String) element[4]);
            newSn.setPartNumber((String) element[3]);
            newSn.setWorkOrder((String) element[7]);
            newSn.setHostOrganization(element[5] == null ? "" : element[5].toString());
            newSn.setComponent((String) element[3]);
            newSn.setrStatus("A");
            newSn.setOperation(snSetup.getDefaultOpcodeConfig() != null ? snSetup.getDefaultOpcodeConfig(): EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_ASSIGN_OPERATION.getValue());
            newSn.setOpdatetime(dateUtils.getCurrentUTCDate());
            newSn.setOperator("system");
            newSn.setFromHost("T");
            newSn.setLabelPrinted("F");
            newSn.setBusinessUnit(buObject.getBusinessUnit());
            String autoCreateConfig = "F";
            if ("T".equals(buObject.getAutoCreateConfiguration())
                    && "T".equals(itemMaster.getConfigurationRequired())
                    && workOrder.getOrderQty() != null
                    && workOrder.getOrderQty().compareTo(BigDecimal.ZERO) > 0
                    && workOrderType != null
                    && "F".equals(workOrderType.getSuppressAutoCreateTc())) {
                autoCreateConfig = "T";
            }
            newSn.setCreateConfiguration(autoCreateConfig);
            newSn.setHostMrpType(agentInfo.getMrpType());
            newSn.setHostLastImportDate(dateUtils.getCurrentUTCDate());
            oracleSnList.add(newSn);
        }
    }

    private boolean commonValidationForAutoAssignSnToWo(AgentInfoDTO agentInfo,StgWorkOrder workOrder, GItemMaster itemMaster, GItemMaster partFamily, long logId, List<AgentLogDTO> logs) throws SQLException, IOException {
        if (itemMaster == null) {
            agentLog.addAgentLogDetails(agentInfo,logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The PartNumber %s from Work Order Part not found in the Item Master",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
            return false;
        }
        if (!"T".equals(itemMaster.getTraceBySerialNumber())) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Part %s is not Traced By Serial Number",
                            workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
            return false;
        }
        GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExt(itemMaster.getPartNumber(), itemMaster.getBusinessUnit());
        if(gItemMasterExt != null && "T".equals(gItemMasterExt.getAutoGenSnWorkOrder())) {
            if (StringHelper.isNullorEmpty(gItemMasterExt.getWoSnSuffPattern())) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Pattern Format is empty for Part %s",
                                workOrder.getWorkOrder(), itemMaster.getPartFamily()), logs);
                return false;
            }
        } else {
            if (partFamily == null) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The PartFamily %s from Work Order Part not found in the Item Master",
                                workOrder.getWorkOrder(), itemMaster.getPartFamily()), logs);
                return false;
            }
            if (!"I".equals(partFamily.getAutoGenSerialNumber())) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Auto Generate Serial Numbers is not set \"From Interface\" for Part %s",
                                workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
                return false;
            }
            if (StringHelper.isNullorEmpty(partFamily.getStartingSerialNumber())) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Starting Serial Number is empty for Part %s",
                                workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
                return false;
            }
            if (StringHelper.isNullorEmpty(partFamily.getSerialNumberUniqueness())) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Uniqueness Control is not set for Part %s",
                                workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
                return false;
            }
            if ("F".equals(partFamily.getSerialNumberUniqueness()) && StringHelper.isNullorEmpty(partFamily.getPartFamily())) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Uniqueness Control is set to Part Family but Part Family is empty for Part %s",
                                workOrder.getWorkOrder(), partFamily.getPartNumber()), logs);
                return false;
            }
            if (StringHelper.isNullorEmpty(partFamily.getPatternNumber())) {
                agentLog.addAgentLogDetails(agentInfo,
                        logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The Serial Number Pattern Format is empty for Part %s",
                                workOrder.getWorkOrder(), workOrder.getPartNumber()), logs);
                return false;
            }
        }
        return true;
    }

    public boolean autoAssignSerialToWorkOrderForSingleQty(AgentInfoDTO agentInfo, StgWorkOrder workOrder, SnSetup snSetup,
                                                           GItemMaster itemMaster, GBusinessUnit buObject, long logId, GWorkOrderType workOrderType, List<StgSerialAssign> finalList, List<AgentLogDTO> logs) throws SQLException, IOException {
        List<String> buList = new ArrayList<>();
        buList.add(buObject.getBusinessUnit());
        GItemMaster itemFamily = new GItemMaster();
        if(itemMaster != null) {
            BeanUtils.copyProperties(itemMaster, itemFamily);
            if(itemMaster.getPartFamily() != null && !itemMaster.getPartFamily().equals(workOrder.getPartNumber())) {
                itemFamily = itemDAO.getPartFamily(itemMaster.getPartFamily(), buList);
            }
        }
        if (!commonValidationForAutoAssignSnToWo(agentInfo, workOrder, itemMaster, itemFamily, logId, logs)) {
            return false;
        }
        List<GSerialAssign> existingSerialList = serialAssignDAO.getGSerialAssignRecords(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        List<StgSerialAssign> existingStgSerialList = stgWorkOrderDAO.getStgSnTransForWorkOrder(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        int orderQty = workOrder.getOrderQty() == null ? 0 : workOrder.getOrderQty().intValue();
        int totalSn = existingSerialList.size() + existingStgSerialList.size() + finalList.size();
        if (totalSn >= orderQty) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The total Serial Numbers assigned in G_SERIAL_ASSIGN and STG_SERIAL_ASSIGN combined %d already met or exceeds the Quantity Requested %d",
                            workOrder.getWorkOrder(), totalSn, orderQty), logs);
            return false;
        }
        String startingSn = null;
        boolean lastSerialNumberExist = !StringHelper.isNullorEmpty(itemFamily.getLastSerialNumberUsed());
        if (!StringHelper.isNullorEmpty(itemFamily.getLastSerialNumberUsed())) {
            startingSn = itemFamily.getLastSerialNumberUsed();
        } else {
            startingSn = itemFamily.getStartingSerialNumber();
        }

        Integer quantity = 1;

        List<String> autoAssignSerials = autoGenerateSerialNumber(itemMaster, quantity, workOrder.getWorkOrder(), logId, agentInfo);
        // we need quantity number of serials after the lastSn; so we are taking one extra and will ignore the lastSn while saving

        List<StgSerialAssign> newSnList = new ArrayList<>();
        String lastSn = itemFamily.getLastSerialNumberUsed();
        for (String serialSn : autoAssignSerials) {
            if(lastSerialNumberExist && startingSn != null && serialSn.equals(startingSn)) {
                continue;
            }
            StgSerialAssign newSn = new StgSerialAssign();
            newSn.setSerialnum(serialSn);
            newSn.setPartNumber(itemFamily.getPartNumber());
            newSn.setWorkOrder(workOrder.getWorkOrder());
            newSn.setHostOrganization(workOrder.getHostOrganization());
            newSn.setComponent(itemFamily.getPartNumber());
            newSn.setPartRev(workOrder.getPartRevision());
            newSn.setLotCode("T".equals(buObject.getWorkOrderAsLotCode()) ? workOrder.getWorkOrder():workOrder.getLotCode());
            newSn.setrStatus("A");
            newSn.setOperation(snSetup.getDefaultOpcodeConfig());
            newSn.setOpdatetime(dateUtils.getCurrentUTCDate());
            newSn.setLabelPrinted("F");
            newSn.setOperator("system");
            newSn.setFromHost("T".equals(buObject.getActivateOutSnAssignments())? "T":"F");
            String autoCreateConfig = "F";
            if ("T".equals(buObject.getAutoCreateConfiguration())
                    && "T".equals(itemMaster.getConfigurationRequired())
                    && workOrder.getOrderQty() != null
                    && workOrder.getOrderQty().compareTo(BigDecimal.ZERO) > 0
                    && workOrderType != null
                    && "F".equals(workOrderType.getSuppressAutoCreateTc())) {
                autoCreateConfig = "T";
            }
            newSn.setCreateConfiguration(autoCreateConfig);
            newSn.setBusinessUnit(workOrder.getBusinessUnit());
            newSn.setHostMrpType(agentInfo.getMrpType());
            newSn.setHostLastImportDate(dateUtils.getCurrentUTCDate());
            newSnList.add(newSn);
            lastSn = serialSn;
        }
        if (!newSnList.isEmpty()) {
            finalList.add(newSnList.get(0));
        }
        itemFamily.setLastSerialNumberUsed(lastSn);
        businessUnitDAO.saveOrUpdateObject(itemFamily);
        return true;
    }

    public boolean autoAssignSerialToWorkOrder(AgentInfoDTO agentInfo, StgWorkOrder workOrder, SnSetup snSetup,
        GItemMaster itemMaster, GBusinessUnit buObject, long logId, GWorkOrderType workOrderType, List<AgentLogDTO> logs) throws Exception {
        List<String> buList = new ArrayList<>();
        buList.add(buObject.getBusinessUnit());
        GItemMaster itemFamily = new GItemMaster();
        if(itemMaster != null) {
            BeanUtils.copyProperties(itemMaster, itemFamily);
            if(itemMaster.getPartFamily() != null && !itemMaster.getPartFamily().equals(workOrder.getPartNumber())) {
                itemFamily = itemDAO.getPartFamily(itemMaster.getPartFamily(), buList);
            }
        }
        if (!commonValidationForAutoAssignSnToWo(agentInfo, workOrder, itemMaster, itemFamily, logId, logs)) {
            return false;
        }
        List<GSerialAssign> existingSerialList = serialAssignDAO.getGSerialAssignRecords(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        List<StgSerialAssign> existingStgSerialList = stgWorkOrderDAO.getStgSnTransForWorkOrder(workOrder.getWorkOrder(), workOrder.getBusinessUnit());
        int orderQty = workOrder.getOrderQty() == null ? 0 : workOrder.getOrderQty().intValue();
        int totalSn = existingSerialList.size() + existingStgSerialList.size();
        if (totalSn >= orderQty) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    String.format("(Work Order: %s) Auto Assign Work Order Serial Numbers: The total Serial Numbers assigned in G_SERIAL_ASSIGN and STG_SERIAL_ASSIGN combined %d already met or exceeds the Quantity Requested %d",
                            workOrder.getWorkOrder(), totalSn, orderQty), logs);
            return false;
        }

        String startingSn = null;
        boolean lastSerialNumberExist = !StringHelper.isNullorEmpty(itemFamily.getLastSerialNumberUsed());
        if (!StringHelper.isNullorEmpty(itemFamily.getLastSerialNumberUsed())) {
            startingSn = itemFamily.getLastSerialNumberUsed();
        } else {
            startingSn = itemFamily.getStartingSerialNumber();
        }

        Integer quantity = orderQty - totalSn;

        List<String> autoAssignSerials = autoGenerateSerialNumber(itemMaster, quantity, workOrder.getWorkOrder(), logId, agentInfo);
        // we need quantity number of serials after the lastSn; so we are taking one extra and will ignore the lastSn while saving

        List<StgSerialAssign> newSnList = new ArrayList<>();
        String lastSn = itemFamily.getLastSerialNumberUsed();
        for (String serialSn : autoAssignSerials) {
            if(lastSerialNumberExist && startingSn != null && serialSn.equals(startingSn)) {
                continue;
            }
            StgSerialAssign newSn = new StgSerialAssign();
            newSn.generateDefaultValues(agentInfo);
            newSn.setHostLastImportDate(workOrder.getHostLastImportDate());
            newSn.setSerialnum(serialSn);
            newSn.setPartNumber(itemFamily.getPartNumber());
            newSn.setWorkOrder(workOrder.getWorkOrder());
            newSn.setHostOrganization(workOrder.getHostOrganization());
            newSn.setComponent(itemFamily.getPartNumber());
            newSn.setPartRev(workOrder.getPartRevision());
            newSn.setLotCode("T".equals(buObject.getWorkOrderAsLotCode()) ? workOrder.getWorkOrder():workOrder.getLotCode());
            newSn.setrStatus("A");
            newSn.setOperation(snSetup.getDefaultOpcodeConfig());
            newSn.setOpdatetime(dateUtils.getCurrentUTCDate());
            newSn.setLabelPrinted("F");
            newSn.setOperator("system");
            newSn.setFromHost("T".equals(buObject.getActivateOutSnAssignments())? "T":"F");
            String autoCreateConfig = "F";
            if ("T".equals(buObject.getAutoCreateConfiguration())
                    && "T".equals(itemMaster.getConfigurationRequired())
                    && workOrder.getOrderQty() != null
                    && workOrder.getOrderQty().compareTo(BigDecimal.ZERO) > 0
                    && workOrderType != null
                    && "F".equals(workOrderType.getSuppressAutoCreateTc())) {
                autoCreateConfig = "T";
            }
            newSn.setCreateConfiguration(autoCreateConfig);
            newSn.setBusinessUnit(workOrder.getBusinessUnit());
            newSn.setHostMrpType(agentInfo.getMrpType());
            newSn.setHostLastImportDate(dateUtils.getCurrentUTCDate());
            newSnList.add(newSn);
            lastSn = serialSn;
        }
        stgSerialAssignDAO.saveOrUpdateStgSerialAssign(newSnList, logId, agentInfo, logs);

        itemFamily.setLastSerialNumberUsed(lastSn);
        businessUnitDAO.saveOrUpdateObject(itemFamily);
        return true;
    }

    public Boolean processSubAgentWoPicklist(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;

        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Picklist", logs);

        Date lastRan = null;
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_PICK_LIST", interfaceTimeZoneId);
        lastRan = hostDateObj.getDateModified();
        
        OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;


        SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

        String orgCode = agentOptions.organizationID;
        String[] orgCodes = orgCode.split(";");
        List<String> orgIds = getOrganizationIds(sessionFactoryORA, orgCodes);

        StringBuilder woPicklistSql = new StringBuilder(1024);
        String mainViewName = "TIPQA_WO_PICK_LIST_V";
        woPicklistSql.append("select LAST_UPDATE_DATE, " +
                "ORGANIZATION_ID , " +
                "WORK_ORDER, " +
                "COMPONENT_PART_NUMBER, " +
                "COMPONENT_DESC, " +
                "COMPONENT_REVISION, " +
                "OPERATION_SEQ_NUM," +
                "QTY_REQUIRED, " +
                "QTY_ISSUED," +
                "LOT_NUMBER ," +
                "SERIAL_NUMBER ," +
                "LL_BOM_CONFIG_ID,   " +
                "TRANSACTION_QUANTITY, " +
                "LOCATOR_ID, " +
                "PROJECT_ID, " +
                "TASK_ID, " +
                "PLANNING_GROUP, " +
                "TRANSACTION_ID " +
                "from TIPQA_WO_PICK_LIST_V ");
        woPicklistSql.append("WHERE 1=1 ");

        if (!agentOptions.organizationID.isEmpty()) {
            woPicklistSql.append("AND ORGANIZATION_ID IN (:orgIds) ");
        }
        woPicklistSql.append("AND (LAST_UPDATE_DATE > :lastRan) ");  //or LAST_UPDATE_DATE_SETS > :lastRan


        woPicklistSql.append(" ORDER BY WORK_ORDER ");      // picklist should be processed on WO break;

        Date hostRecordDate = null;
        Date currentDate = null;

        if (!isNull(sessionFactoryORA)) {
            Session session = null;
            try {

                session = sessionFactoryORA.openSession();
                Map<String, String> orgIdCodeMap = getOrganizationIdsWithOrgCodes(sessionFactoryORA, agentOptions.organizationID.split(";"));
                boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                if (!mainViewPresent) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "WoPickList Subagent Error: " + mainViewName + " not found");
                    return false;
                }
                
                SQLQuery query = session.createSQLQuery(woPicklistSql.toString());

                if (!agentOptions.organizationID.isEmpty()) {
                    query.setParameterList("orgIds", orgIds);
                }
                query.setParameter("lastRan", lastRan);
                currentDate = lastRan;
                
                String prevWorkOrder = null;
                String currentWorkOrder = null;

                List<Object[]> hostWoPickLists = query.list();
                for (Object[] queryResult : hostWoPickLists) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    int index = 0;
                    hostRecordDate = (Date) queryResult[index++];
                    currentWorkOrder = (String) queryResult[2];
                    
                    if ( !Objects.equals(prevWorkOrder, currentWorkOrder) ) {
                        // check for existense of the current work order
                        /*GWorkOrders gWorkOrder = stgWorkOrderDAO.getWorkOrder(agentInfo.getBusinessUnit(), currentWorkOrder);
                        Boolean workOrderExists = gWorkOrder.getGWorkOrdersPk() > 0L;
                        
                        if (!workOrderExists) {
                            // run work order agent with WorkOrder filter;
                            //processAgentWorkOrder(agentInfo, logId, currentWorkOrder);
                            currentDate = null;
                            continue;
                        }*/
                        prevWorkOrder = currentWorkOrder;
                    }

                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order Picklist record: " + queryResult[3].toString(), logs);

                    StgWoPickList stgWoPickList = new StgWoPickList();


                    stgWoPickList.setHostLastImportDate(dateUtils.getDateTime());
                    String hostOrganization = (queryResult[index++].toString());
                    stgWoPickList.setHostOrganization(hostOrganization);
                    stgWoPickList.setHostLastModifiedDate(hostRecordDate);
                    stgWoPickList.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgWoPickList.setHostMrpType(agentInfo.getMrpType());
                    stgWoPickList.setTransType("A");
                    stgWoPickList.setrStatus("A");

                    stgWoPickList.setWorkOrder((String) queryResult[index++]);
                    stgWoPickList.setComponent((String) queryResult[index++]);
                    stgWoPickList.setComponentDesc((String) queryResult[index++]);
                    stgWoPickList.setComponentRev((String) queryResult[index++]);
                    stgWoPickList.setOperation((queryResult[index]!=null)? queryResult[index].toString() : null);
                    index++;
                    stgWoPickList.setQtyRequired((BigDecimal) queryResult[index++]);
                    stgWoPickList.setQtyIssued((BigDecimal) queryResult[index++]);
                    stgWoPickList.setBatchLotCode((String) queryResult[index++]);
                    stgWoPickList.setSerialNumber((String) queryResult[index++]);
                    stgWoPickList.setLlComponentBomConfigId((queryResult[index]!=null)? queryResult[index].toString() : null);
                    index++;
                    stgWoPickList.setWarehouse(orgIdCodeMap.get(hostOrganization));

                    Long transQty = (queryResult[index] != null )? ((BigDecimal) queryResult[index]).longValue() : null;
                    index++;
                    if (transQty != null && transQty < 0 ) {
                        stgWoPickList.setrStatus("P");
                    } else {
                        stgWoPickList.setrStatus("I");
                    }
                    BigDecimal locatorId  = (BigDecimal) queryResult[index++];
                    String locatorIdStr = locatorId == null ? null : locatorId.toString();
                    BigDecimal projectId  = (BigDecimal) queryResult[index++];
                    BigDecimal taskId  = (BigDecimal) queryResult[index++];
                    stgWoPickList.setPlanningGroup((String) queryResult[index++]);
                    BigDecimal transactionId = (BigDecimal) queryResult[index];

                    stgWoPickList.setLocatorId(locatorIdStr);
                    stgWoPickList.setProjectId(projectId == null ? null : projectId.longValue());
                    stgWoPickList.setTaskId(taskId == null ? null : taskId.longValue());
                    stgWoPickList.setTransactionId(transactionId == null ? null : transactionId.longValue());

                    response = stgWoPickListDAO.saveWoPickList(stgWoPickList, true, logId, agentInfo, logs);
                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                if (session != null) {
                    session.close();
                }
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order PickList", logs);
            }
        }
        
        return response;
    }

    public Boolean processSubAgentWoAsLotCode(AgentInfoDTO agentInfo, long logId, SnSetup snSetup, StgWorkOrder workOrder, List<AgentLogDTO> logs) throws Exception {
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order as LotCode");
        List<String> businessUnitList = businessUnitDAO.getBusinessUnitList(agentInfo.getBusinessUnit());
        GItemMaster itemMaster = stgWorkOrderDAO.getRouteInfo(workOrder.getPartNumber(), agentInfo.getBusinessUnit(), businessUnitList);
        GBusinessUnit buObject = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
        
        if ( itemMaster != null && "T".equals(buObject.getAutoCreateLotConfiguration()) &&
                //"T".equals(buObject.getWorkOrderAsLotCode()) &&
                "T".equals(snSetup.getActivateTraceItemConfig()) &&
                "T".equals(itemMaster.getConfigurationRequired()) && 
                "T".equals(itemMaster.getTraceByLotCode()) &&
                "F".equals(itemMaster.getTraceBySerialNumber())) {
            StgSerialAssign stgSerialAssign = new StgSerialAssign();
            
            stgSerialAssign.setPartNumber(workOrder.getPartNumber());
            stgSerialAssign.setWorkOrder(workOrder.getWorkOrder());
            stgSerialAssign.setHostOrganization(workOrder.getHostOrganization());
            stgSerialAssign.setComponent(workOrder.getPartNumber());
            stgSerialAssign.setPartRev(workOrder.getPartRevision());
            stgSerialAssign.setLotCode("T".equals(buObject.getWorkOrderAsLotCode()) ? workOrder.getWorkOrder():workOrder.getLotCode()); 
            stgSerialAssign.setrStatus("P");
            stgSerialAssign.setSerialnum(null);
            stgSerialAssign.setOpdatetime(dateUtils.getDateTime());
            stgSerialAssign.setOperator("system");
            stgSerialAssign.setFromHost("T");
            stgSerialAssign.setCreateConfiguration("T");
            stgSerialAssign.setBusinessUnit(agentInfo.getBusinessUnit());
            stgSerialAssign.setAttachmentGrp(0L);
            if (snSetup.getDefaultOpcodeConfig() != null) {
                stgSerialAssign.setOperation(snSetup.getDefaultOpcodeConfig());
            } else {
                stgSerialAssign.setOperation(EnumTypes.WO_SUBAGENT_LOTCODE.DEFAULT_ASSIGN_OPERATION.getValue());
            }
            
            stgSerialAssign.setHostMrpType(agentInfo.getMrpType());
            stgSerialAssign.setHostLastImportDate(dateUtils.getCurrentUTCDate());
            stgSerialAssignDAO.saveOrUpdateStgSerialAssignAsLotCodeSubagent(stgSerialAssign, logId, agentInfo, logs);
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order as LotCode");
        
        return true;
    }

    public Boolean processAgentASL(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        boolean isHostASLEnabled;
        boolean isSuccessful = false;

        List<String> orgIds;
        List<String> opUnits;
        Date lastRan;
        Date hostRecordDate;
        Date currentDate = null;

        OracleToQAOptions agentOptions;
        GHostTableDates hostDate;

        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ASL Agent", logs);
            isHostASLEnabled = "T".equals(
                    businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit()).
                            getHostOrganizationAslEnabled()
            );

            StringJoiner aslSql = new StringJoiner(" ");
            aslSql.add("SELECT ASL_ID, OPERATING_UNIT, OWNING_ORGANIZATION_ID, USING_ORGANIZATION_ID, LAST_UPDATE_DATE, VENDOR_ID, ");
            aslSql.add("VENDOR_SITE_ID, CATEGORY_ID, ITEM_ID, ASL_STATUS_ID, STATUS, VENDOR_NUMBER, SITE_CODE, PART_NUMBER, ITEM_ORGANIZATION_ID, COMMODITY");
            aslSql.add("FROM TIPQA_APPROVED_SUPPLIER_LIST_V");
            if (isHostASLEnabled) {
                aslSql.add("WHERE (OWNING_ORGANIZATION_ID IN :orgIds)");
                aslSql.add("AND ((ITEM_ID IS NOT NULL) OR (CATEGORY_ID IS NOT NULL))");
            } else {
                aslSql.add("WHERE (((ITEM_ORGANIZATION_ID IN :orgIds) AND (USING_ORGANIZATION_ID = -1) AND (ITEM_ID IS NOT NULL))");
                aslSql.add("OR ((OPERATING_UNIT IN :operatingIds AND (USING_ORGANIZATION_ID = -1) AND (CATEGORY_ID IS NOT NULL))");
                aslSql.add("OR (USING_ORGANIZATION_ID IN :orgIds)))");
            }
            String mainViewName = "TIPQA_APPROVED_SUPPLIER_LIST_V";
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            hostDate = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ASL", interfaceTimeZoneId);
            lastRan = hostDate.getDateModified();
            aslSql.add("AND (LAST_UPDATE_DATE > :lastRan)");


            aslSql.add("ORDER BY USING_ORGANIZATION_ID DESC");

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            orgIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
            opUnits = getOperatingUnits(sessionFactoryORA, agentOptions.organizationID.split(";"));
            if(orgIds.isEmpty() || (!isHostASLEnabled && opUnits.isEmpty())){
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL agent Error: 'Organization Code' is invalid", logs);
                return false;
            }

            if (!isNull(sessionFactoryORA)) {

                Session session = null;
                try {
                    session = sessionFactoryORA.openSession();
                boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                if (!mainViewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL agent Error: " + mainViewName + " not found", logs);
                    return false;
                }
                String categoryViewName = "TIPQA_CATEGORIES_V";
                boolean categoryViewPresent = isViewPresent(sessionFactoryORA, categoryViewName, agentInfo);
                if(!categoryViewPresent) {
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "ASL agent Error: View " + categoryViewName + " not found", logs);

                }

                SQLQuery aslQuery = session.createSQLQuery(aslSql.toString());

                    if (!isHostASLEnabled) {
                        aslQuery.setParameterList("operatingIds", opUnits);
                    }

                    aslQuery.setParameterList("orgIds", orgIds);

                    aslQuery.setParameter("lastRan", lastRan);

                    currentDate = lastRan;

                    List<Object[]> host = aslQuery.list();

                    try {
                        for (Object[] aslQueryResult : host) {

                            if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                                break;
                            }
                            String aslLogTrace = String.format(" (%s, %s, %s)",
                                    String.valueOf(aslQueryResult[12]),
                                    String.valueOf(aslQueryResult[13]),
                                    String.valueOf(aslQueryResult[11]));

                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    "ASL record : "+ aslLogTrace, logs);
                            StringJoiner categorySql = new StringJoiner(" ");
                            BigDecimal owingOrganizationId = (BigDecimal) aslQueryResult[2];
                            BigDecimal aslCategoryId = (BigDecimal) aslQueryResult[7];
                            String partNumber = (String) aslQueryResult[13];

                            String commCode = null;

                            if (!isNull(aslCategoryId) && categoryViewPresent) {
                                if (agentOptions.commCode.isEmpty() ) {
                                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                            "Commodity filter 'Commodity Category Set' is empty", logs);
                                    continue;
                                }
                                categorySql.add("SELECT CATEGORY FROM TIPQA_CATEGORIES_V")
                                        .add("WHERE CATEGORY_ID = :aslCategoryId")
                                        .add("AND")
                                        .add("UPPER(CATEGORY_SET_NAME) = UPPER(:categorySetName)");

                                SQLQuery categoryQuery = session.createSQLQuery(categorySql.toString());
                                categoryQuery.setParameter("aslCategoryId", aslCategoryId == null ? null: aslCategoryId.longValue());
                                categoryQuery.setParameter("categorySetName", agentOptions.commCode);

                                try {
                                    commCode = (String) categoryQuery.uniqueResult();
                                } catch (Exception e) {
                                    String stackTrace =  AgentUtil.getStackTraceMessage(e);
                                    agentLog.addAgentLogDetails(
                                            agentInfo, 
                                            logId,
                                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                            "Error in ASL :" + aslLogTrace,
                                            logs, stackTrace);
                                    logger.error("InterfaceOracleToTipQaDAO.Error in ASL Agent Exception[2219] ", e);
                                }

                            }


                            String targetOrgId = null;

                            if (isHostASLEnabled || !isNull(partNumber)) {
                                targetOrgId = owingOrganizationId == null ? null: owingOrganizationId.toString();
                            } else {
                                if (!isNull(commCode)) {
                                    targetOrgId = String.valueOf(aslQueryResult[1]);
                                }

                            }

                            hostRecordDate = (Date) aslQueryResult[4];

                            StgAsl asl = new StgAsl();

                            asl.setPartNumber(partNumber);
                            asl.setCommodityCode(commCode);
                            asl.setStatus((String) aslQueryResult[10]);
                            asl.setSupplierNumber((String) aslQueryResult[11]);
                            asl.setSiteCode((String) aslQueryResult[12]);

                            asl.setTransType("A");
                            asl.setrStatus("A");
                            asl.setBusinessUnit(agentInfo.getBusinessUnit());
                            asl.setHostImportedAt(dateUtils.getDateTime());
                            asl.setHostModifiedAt(hostRecordDate);
                            asl.setHostMrpType(agentInfo.getMrpType());
                            asl.setHostOrganization(targetOrgId);
                            isSuccessful = stgAslDAO.saveASL(asl, true, logId, agentInfo, logs);

                            if (isSuccessful && hostRecordDate.after(currentDate)) {
                                currentDate = hostRecordDate;
                            }
                        }
                    } catch (Exception e) {
                        logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentASL", interfaceAgentLogDTO);
                    }
                } catch (Exception e) {
                    logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentASL", interfaceAgentLogDTO);
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDate, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }
                    processAgentASLStatus(interfaceAgentLogDTO);
                }

            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceOracleToTipQaDAO.processAgentASL", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("ASL", interfaceAgentLogDTO);
        }
        return isSuccessful;

    }

    public Boolean processAgentASLStatus(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        Date lastRan = null;
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ASL_STATUS", interfaceTimeZoneId);
        lastRan = hostDateObj.getDateModified();
        
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ASL_STATUS", logs);

        StringBuilder sql = new StringBuilder(1024);
        sql.append(" SELECT STATUS_ID, \n" +
            "       STATUS_CODE, \n" +
            "       STATUS, \n" +
            "       STATUS_DESC, \n" +
            "       LAST_UPDATE_DATE, \n" +
            "       R_STATUS \n" +
            " FROM   TIPQA_ASL_STATUSES_V ");
        sql.append(" WHERE (LAST_UPDATE_DATE > :lastRan)");
        String mainViewName = "TIPQA_ASL_STATUSES_V";
        Date currentDate = null;

        SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        try {
            if (sessionFactoryORA != null) {

                Session session = null;
                try {
                    session = sessionFactoryORA.openSession();
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "ASL agent Error: " + mainViewName + " not found", logs);
                        return false;
                    }
                    NativeQuery query = session.createNativeQuery(sql.toString());
                    query.setParameter("lastRan", lastRan);
                    currentDate = lastRan;

                    List<Object[]> hostAslStatusList = query.list();
                    if(!hostAslStatusList.isEmpty()) {
                        for(Object[] element: hostAslStatusList) {

                            if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                                break;
                            }

                            Date hostRecordDate =(Date) element[4];
                            StgAslStatus stgAslStatus = new StgAslStatus();
                            stgAslStatus.setStatusCode(element[1] != null ? ("" + element[1]): null);
                            stgAslStatus.setSupplierStatus((String) element[2]);
                            stgAslStatus.setStatusDescription((String) element[3]);
                            stgAslStatus.setrStatus("A");
                            stgAslStatus.setTransactionType("A");
                            stgAslStatus.setBusinessUnit(agentInfo.getBusinessUnit());
                            stgAslStatus.setHostImportedAt(dateUtils.getDateTime());
                            stgAslStatus.setHostModifiedAt(hostRecordDate);
                            stgAslStatus.setHostMrpType(agentInfo.getMrpType());
                            stgAslStatus.setHostOrganization(null);
                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                    String.format("ASL Status Record: (%s, %s)",
                                            stgAslStatus.getStatusCode(),
                                            stgAslStatus.getSupplierStatus()), logs);
                            boolean isSuccessful = stgAslStatusDAO.saveASLStatus(stgAslStatus, Boolean.TRUE, logId, agentInfo, logs);
                            if(isSuccessful && hostRecordDate!=null && currentDate.before(hostRecordDate)) {
                                currentDate = hostRecordDate;
                            }
                        }
                    }
                } catch (Exception e) {
                    logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentASLStatus", interfaceAgentLogDTO);
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }
                }
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceOracleToTipQaDAO.processAgentASLStatus", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("ASL Status", interfaceAgentLogDTO);
        }
        return true;
    }
    
    private boolean setVendorContact(StgVendorSites vendorSites, String contactName, String contactPhone, String contactEmail) {
        if (!isNull(vendorSites.getContact1())) {
            if (!isNull(vendorSites.getContact2())) {
                return false;
            }
            vendorSites.setContact2(contactName);
            vendorSites.setContact2Phone(contactPhone);
            vendorSites.setContact2Email(contactEmail);

        } else {
            vendorSites.setContact1(contactName);
            vendorSites.setContact1Phone(contactPhone);
            vendorSites.setContact1Email(contactEmail);
        }
        return true;
    }

    private List<Object[]> getHostVendorsFromView(Session session, String viewName,  Date lastRan, GBusinessUnit
            gBusinessUnit, List<String> operatingUnits) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT ORG_ID, ");
        sql.append(" VENDOR_ID, ");
        sql.append(" LAST_UPDATE_DATE, ");
        sql.append(" PURCHASING_SITE_FLAG, ");
        sql.append(" V_NUMBER, ");
        sql.append(" V_NAME, ");
        sql.append(" V_TYPE, ");
        sql.append(" END_DATE_ACTIVE FROM ");
        sql.append(viewName);
        sql.append(" WHERE ( UPPER(ORG_ID) IN :operatingUnits OR  UPPER(ORG_ID) is NULL ) ");
        sql.append(" AND (LAST_UPDATE_DATE > :lastRan ) ");

        if ("T".equals(gBusinessUnit.getOraPurchaseSupplierOnly())) {
            sql.append(" AND (PURCHASING_SITE_FLAG = 'Y') ");
        }
        if ("T".equals(gBusinessUnit.getOraVendorSupplierOnly())) {
            sql.append(" AND (V_TYPE = 'VENDOR')");
        }
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameterList("operatingUnits" ,operatingUnits);
        query.setParameter("lastRan", lastRan);

        return query.list();
    }


    public Boolean processAgentVendor(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        GBusinessUnit gBusinessUnit =  businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor");
            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            Date hostRecordDate = null;
            Date currentDate = null;

            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            if(isNull(agentOptions.organizationID)){
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Vendor agent Error: 'Agent Organization ID ' is null");
                return false;
            }

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = null;
                try {
                    session = sessionFactoryORA.openSession();
                    String mainViewName="TIPQA_VENDOR_V";
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                         agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor agent Error: " + mainViewName + " not found");
                        return false;
                    }

                    List<String> operatingUnits = getOperatingUnits(sessionFactoryORA ,agentOptions.organizationID.split(";"));
                    if(operatingUnits.isEmpty()) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor agent Error: 'Organization Code' is invalid");
                        return false;
                    }

                    List<Object[]> hostVendor = getHostVendorsFromView(session, mainViewName, lastRan, gBusinessUnit, operatingUnits);
                    currentDate = lastRan;
                    for (Object[] queryResult : hostVendor) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        hostRecordDate = (Date) queryResult[2];
                        String vNumber = (String) queryResult[4];
                        String vType = (String) queryResult[6];
                        String vName = (String) queryResult[5];

                        Date endDateActive = (Date) queryResult[7];
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Vendor record: " + vNumber,logs);
                        StgVendor stgVendor = new StgVendor();
                        stgVendor.setTransType("A");
                        stgVendor.setVNumber(vNumber);
                        stgVendor.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgVendor.setVName(vName);
                        stgVendor.setVType(vType);
                        stgVendor.setSubtierType("P");

                        Date currentDbDate = dateUtils.getCurrentUTCDate();
                        if("T".equals(gBusinessUnit.getOraDeleteSupplier()) && !isNull(endDateActive) && endDateActive.compareTo(currentDbDate) <=0 ) {
                            stgVendor.setTransType("D");
                        }
                        stgVendor.setrStatus("A");
                        stgVendor.setHostLastModifiedDate(hostRecordDate);
                        stgVendor.setHostLastImportDate(currentDbDate);
                        stgVendor.setHostMrpType(agentInfo.getMrpType());
                        stgVendor.setHostOrganization(queryResult[0].toString());
                        response = stgVendorDAO.saveVendor(stgVendor, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } catch (Exception e) {
                    logger.error(e);
                    e.printStackTrace();
                }finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }
                    agentLog.pushAgentLog(logs, true);
                }
            }
            logs.clear();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor");

            response = processSubAgentVendorSite(sessionFactoryORA, agentInfo, agentOptions, logId, logs, gBusinessUnit) && response;
            response = processSubAgentVendorSiteContact(sessionFactoryORA, agentInfo, agentOptions, logId, logs);

        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceOracleToTipQaDAO.processAgentVendor", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Vendor", interfaceAgentLogDTO);
        }
        return response;
    }

    private List<Object[]> getHostVendorSitesFromView(Session session, String viewName,  Date lastRan, GBusinessUnit
            gBusinessUnit, List<String> operatingUnits) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT ORG_ID, ");
        sql.append(" VENDOR_ID, ");
        sql.append(" LAST_UPDATE_DATE, ");
        sql.append(" V_NUMBER, ");
        sql.append(" V_TYPE, ");
        sql.append(" VENDOR_SITE_ID, ");
        sql.append(" SITE_CODE, ");
        sql.append(" ADD1, ");
        sql.append(" ADD2, ");
        sql.append(" ADD3, ");
        sql.append(" CITY, ");
        sql.append(" STATE, ");
        sql.append(" ZIP, ");
        sql.append(" PROVINCE, ");
        sql.append(" COUNTY, ");
        sql.append(" COUNTRY, ");
        sql.append(" PHONE, ");
        sql.append(" FAX, ");
        sql.append(" WWW, ");
        sql.append(" PURCHASING_SITE_FLAG, ");
        sql.append(" END_DATE_ACTIVE FROM ");
        sql.append(viewName);
        sql.append(" WHERE ( UPPER(ORG_ID) IN :operatingUnits OR  UPPER(ORG_ID) is NULL ) ");
        sql.append(" AND (LAST_UPDATE_DATE > :lastRan ) ");

        if ("T".equals(gBusinessUnit.getOraPurchaseSupplierOnly())) {
            sql.append(" AND (PURCHASING_SITE_FLAG = 'Y') ");
        }
        if ("T".equals(gBusinessUnit.getOraVendorSupplierOnly())) {
            sql.append(" AND (V_TYPE = 'VENDOR')");
        }
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameterList("operatingUnits" ,operatingUnits);
        query.setParameter("lastRan", lastRan);

        return query.list();
    }


    private Boolean processSubAgentVendorSite(SessionFactory sessionFactoryORA, AgentInfoDTO agentInfo, OracleToQAOptions agentOptions,
                                           long logId, List<AgentLogDTO> logs, GBusinessUnit gBusinessUnit) throws IOException, SQLException {
        Boolean response = false;
        Date lastRan = null;
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR_SITE", interfaceTimeZoneId);
        lastRan = hostDateObj.getDateModified();
        Date hostRecordDate = null;
        Date currentDate = null;
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor Sites");

        if (!isNull(sessionFactoryORA)) {
            Session session = null;
            try {
                session = sessionFactoryORA.openSession();
                String mainViewName="TIPQA_VENDOR_SITES_V";
                boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                if (!mainViewPresent) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor agent Error: " + mainViewName + " not found");
                    return false;
                }
                List<String> operatingUnits = getOperatingUnits(sessionFactoryORA ,agentOptions.organizationID.split(";"));
                if(operatingUnits.isEmpty()) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor agent Error: 'Organization Code' is invalid");
                    return false;
                }
                List<Object[]> hostVendorSites = getHostVendorSitesFromView(session, mainViewName, lastRan, gBusinessUnit, operatingUnits);

                currentDate = lastRan;

                for (Object[] queryResult : hostVendorSites) {

                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    hostRecordDate = (Date) queryResult[2];
                    Date endDateActive= (Date) queryResult[20];
                    StgVendorSites vendorSites = new StgVendorSites();
                    BigDecimal vendorSiteId = (BigDecimal) queryResult[5];
                    vendorSites.setTransType("A");
                    vendorSites.setvNumber((String) queryResult[3]);
                    vendorSites.setSiteCode((String) queryResult[6]);
                    vendorSites.setAdd1((String) queryResult[7]);
                    vendorSites.setAdd2((String) queryResult[8]);
                    vendorSites.setAdd3((String) queryResult[9]);
                    vendorSites.setCity((String) queryResult[10]);
                    vendorSites.setState((String) queryResult[11]);
                    vendorSites.setZip((String) queryResult[12]);
                    vendorSites.setProvince((String) queryResult[13]);
                    vendorSites.setCounty((String) queryResult[14]);
                    vendorSites.setCountry((String) queryResult[15]);
                    vendorSites.setPhone((String) queryResult[16]);
                    vendorSites.setFax((String) queryResult[17]);
                    vendorSites.setWww((String) queryResult[18]);
                    vendorSites.setUseForReports("F");
                    vendorSites.setHostSiteId(vendorSiteId.toString());

                    vendorSites.setBusinessUnit(agentInfo.getBusinessUnit());

                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Vendor Site Record: " + vendorSiteId, logs);
                    Date currentDbDate = dateUtils.getCurrentUTCDate();
                    if("T".equals(gBusinessUnit.getOraDeleteSupplier()) && !isNull(endDateActive) && endDateActive.compareTo(currentDbDate) <=0 ) {
                        vendorSites.setTransType("D");
                    }
                    vendorSites.setrStatus("A");
                    response = stgVendorDAO.saveVendorSites(vendorSites, true, logId, agentInfo, logs);
                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } catch (Exception e) {
                logger.error(e);
                e.printStackTrace();

            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                if (session != null) {
                    session.close();
                }
                agentLog.pushAgentLog(logs, true);
            }
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor Sites");
        return response;

    }

    private List<Object[]> getHostVendorSiteContactFromView(Session session, String viewName,  Date lastRan, List<String> operatingUnits) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT VENDOR_SITE_ID, ");
        sql.append(" ORG_ID, ");
        sql.append(" V_NUMBER, ");
        sql.append(" SITE_CODE, ");
        sql.append(" CONTACT_NAME, ");
        sql.append(" CONTACT_PHONE, ");
        sql.append(" CONTACT_EMAIL, ");
        sql.append(" INACTIVE_DATE, ");
        sql.append(" LAST_UPDATE_DATE FROM ");
        sql.append(viewName);
        sql.append(" WHERE ( UPPER(ORG_ID) IN :operatingUnits OR  UPPER(ORG_ID) is NULL ) ");
        sql.append(" AND (LAST_UPDATE_DATE > :lastRan ) ");

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameterList("operatingUnits" ,operatingUnits);
        query.setParameter("lastRan", lastRan);

        return query.list();
    }

    private Boolean processSubAgentVendorSiteContact(SessionFactory sessionFactoryORA, AgentInfoDTO agentInfo, OracleToQAOptions agentOptions,
                                                     long logId, List<AgentLogDTO> logs) throws Exception {
        Boolean response = false;
        Date lastRan = null;
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "VENDOR_SITE_CONTACT", interfaceTimeZoneId);
        lastRan = hostDateObj.getDateModified();

        Date hostRecordDate = null;
        Date currentDate = null;

        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Vendor Site Contacts");

        if(!isNull(sessionFactoryORA)) {
            Session session = null;
            try {
                session = sessionFactoryORA.openSession();
                String mainViewName="TIPQA_VENDOR_CONTACTS_V";
                boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                if (!mainViewPresent) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor agent Error: " + mainViewName + " not found");
                    return false;
                }
                if(isNull(agentOptions.organizationID)){
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Vendor agent Error: 'Agent Organization ID ' is null");
                    return false;
                }
                List<String> operatingUnits = getOperatingUnits(sessionFactoryORA ,agentOptions.organizationID.split(";"));
                List<Object[]> hostVendorSitesContacts = getHostVendorSiteContactFromView(session, mainViewName, lastRan, operatingUnits);
                currentDate = lastRan;

                for(Object[] queryResult : hostVendorSitesContacts) {

                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    hostRecordDate = (Date) queryResult[8];
                    BigDecimal vendorSiteId = (BigDecimal) queryResult[0];
                    String vNumber = (String) queryResult[2];
                    String siteCode = (String) queryResult[3];

                    StgVendorSites vendorSites = stgVendorDAO.getVendorSite(vNumber, siteCode, vendorSiteId.toString(), agentInfo.getBusinessUnit());
                    if(isNull(vendorSites)) {
                        continue;
                    }
                    String contactName = isNull(queryResult[4]) ? null : queryResult[4].toString();
                    String contactPhone = isNull(queryResult[5]) ? null : queryResult[5].toString();
                    String contactEmail = isNull(queryResult[6]) ? null : queryResult[6].toString();

                    boolean vendorContactUpdated = setVendorContact(vendorSites, contactName, contactPhone, contactEmail);

                    if (vendorContactUpdated) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Vendor Site Contact Record: " + vendorSites.getVendorSitesId() + " Name: " + contactName, logs);
                    } else {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Skipping Vendor Site Contact Record: " + vendorSites.getVendorSitesId() + " Name: " + contactName, logs);
                    }

                    response = stgVendorDAO.saveVendorSites(vendorSites, false,logId, agentInfo, logs);
                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } catch (Exception e) {
                logger.error("Execption in InterfaceOracleToTipQDAO.processSubAgentVendorSiteContact", e);
                e.printStackTrace();
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                if (session != null) {
                    session.close();
                }
                agentLog.pushAgentLog(logs, true);
            }
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Vendor Site Contacts");
        return  response;
    }

    private List<Object[]> getHostProjects(Session session, String viewName, Date lastRan, List<String> organizationIds) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT LAST_UPDATE_DATE, ");
        sql.append(" ORGANIZATION_ID, ");
        sql.append(" PROJECT_ID, ");
        sql.append(" PROJECT, ");
        sql.append(" PROJECT_DESCRIPTION, ");
        sql.append(" TASK_ID, ");
        sql.append(" TASK_NUMBER, ");
        sql.append(" TASK_NAME, ");
        sql.append(" CONTRACT, ");
        sql.append(" PRIORITY_RATING, ");
        sql.append(" USE_PROJ_MRB_APPR, ");
        sql.append(" PLANNING_GROUP FROM ");
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");

        sql.append(" and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan

        sql.append(" AND  ORGANIZATION_ID IN (:orgIds) ");

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("lastRan", lastRan);

        query.setParameterList("orgIds", organizationIds);

        return query.list();
    }

    public Boolean processAgentProject(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Project");
            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PROJECT", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            String mainViewName = "TIPQA_PROJECT_V";

            Date hostRecordDate = null;
            Date currentDate = null;

            if(isNull(agentOptions.organizationID) || agentOptions.organizationID.isEmpty()){
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Project agent Error: 'Agent Organization ID ' is null");
                return false;
            }

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = null;
                try {
                    session = sessionFactoryORA.openSession();
                    Map<String, String> orgIdCodeMap = getOrganizationIdsWithOrgCodes(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Project agent Error: " + mainViewName + " not found");
                        return false;
                    }
                    List<String> orgIds = getOrganizationIds(sessionFactoryORA ,agentOptions.organizationID.split(";"));
                    List<Object[]> hostProjects = getHostProjects(session, mainViewName, lastRan, orgIds);
                    currentDate = lastRan;
                     for (Object[] queryResult : hostProjects) {

                         if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                             break;
                         }
                        hostRecordDate = (Date) queryResult[0];
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Project record: " + (String)queryResult[3] + "; Task: " + (String)queryResult[7], logs);
                        StgProject stgProject = new StgProject();
                        stgProject.setTransType("A");
                        stgProject.setrStatus("A");
                        stgProject.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgProject.setHostOrganization(orgIdCodeMap.get(queryResult[1].toString()));
                        stgProject.setHostProjectId(((BigDecimal)queryResult[2]).longValue());
                        stgProject.setProject((String)queryResult[3]);
                        stgProject.setProjectDesc((String)queryResult[4]);
                        stgProject.setTaskId(((BigDecimal)queryResult[5]).longValue());
                        stgProject.setTaskNumber((String)queryResult[6]);
                        stgProject.setTaskName((String)(queryResult[7] == null ? "": queryResult[7]));
                        stgProject.setContract((String)queryResult[8]);
                        stgProject.setPriorityRating((String)queryResult[9]);
                        stgProject.setUseProjMrbAppr(String.valueOf(queryResult[10]));
                        stgProject.setHostLastImportDate(dateUtils.getDateTime());
                        stgProject.setHostMrpType(agentInfo.getMrpType());
                        stgProject.setHostLastModifiedDate(hostRecordDate);

                        response = stgProjectDAO.saveProject(stgProject, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }

                    }
                } catch (Exception e) {
                    logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentProject", interfaceAgentLogDTO);
                }
                finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }
                }
            }
             
        }
        catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentProject", interfaceAgentLogDTO);
        }
        finally{
            completeAgentLogForAgent("Project", interfaceAgentLogDTO);
        }
        return response;
    }


    private List<Object[]> getHostCustomers(Session session, String viewName, Date lastRan, OracleToQAOptions agentOptions, List<String> operatingUnits) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT ORG_ID, ");
        sql.append(" CUSTOMER_NUMBER, ");
        sql.append(" HOST_CUSTOMER_ID, ");
        sql.append(" CUSTOMER_NAME, ");
        sql.append(" APPLIES_TO_FRACAS, ");
        sql.append(" STATUS, ");
        sql.append(" LAST_UPDATE_DATE FROM ");
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");
        if (!agentOptions.organizationID.isEmpty()) {
            sql.append("and ORG_ID in (:operatingUnits) ");
        }
        sql.append("and (LAST_UPDATE_DATE > :lastRan) ");

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("lastRan", lastRan);
        if (!agentOptions.organizationID.isEmpty()) {
            query.setParameterList("operatingUnits", operatingUnits);
        }
        return  query.list();

    }

    public Boolean processAgentCustomer(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
//            if (agentOptions.custSitePhoneType.isEmpty()) {
//                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer filter 'Customer Site Phone Type' is empty");
//                return false;
//            }
//            if (agentOptions.custSiteFaxType.isEmpty()) {
//                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer Sites filter 'Customer Site Fax Type' is empty");
//                return false;
//            }
//            if (agentOptions.custSiteContactPhoneType.isEmpty()) {
//                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer Site Contacts filter 'Customer Site Contacts Phone Type' is empty");
//                return false;
//            }
//            if (agentOptions.custSiteContactFaxType.isEmpty()) {
//                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Customer Site Contacts filter 'Customer Site Contacts Fax Type' is empty");
//                return false;
//            }

            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            String mainViewName = "TIPQA_CUSTOMER_V";

            Date hostRecordDate = null;
            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = null;
                try {
                    session = sessionFactoryORA.openSession();
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                           "Customer agent Error: " + mainViewName + " not found");
                        return false;
                    }
                    List<String> operatingUnits = new ArrayList<>();
                    if (!agentOptions.organizationID.isEmpty()) {
                        operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.organizationID.split(";"));
                        if(operatingUnits.isEmpty()){
                            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Customer agent Error: 'Organization Code is invalid'");
                            return false;
                        }
                    }
                    List<Object[]> hostCustomer = getHostCustomers(session, mainViewName, lastRan, agentOptions, operatingUnits);
                    currentDate = lastRan;
                    for (Object[] queryResult : hostCustomer) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Customer record: " + queryResult[1], logs);
                        hostRecordDate = (Date) queryResult[6];

                        StgCustomer stgCustomer = new StgCustomer();
                        stgCustomer.setTransType("A");
                        stgCustomer.setrStatus("A");
                        stgCustomer.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgCustomer.setHostLastModifiedDate(hostRecordDate);
                        stgCustomer.setHostLastImportDate(dateUtils.getDateTime());
                        stgCustomer.setHostMrpType(agentInfo.getMrpType());
                        stgCustomer.setHostOrganization( (queryResult[0] != null)? queryResult[0].toString() : "");

                        stgCustomer.setCustomerNumber((String) queryResult[1]);
                        stgCustomer.setHostCustomerId( (queryResult[2] != null)? queryResult[2].toString() : "");
                        stgCustomer.setCustomerName( (String) queryResult[3] );

                        response = stgCustomerDAO.saveCustomer(stgCustomer, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } catch (Exception e) {
                    logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentCustomer", interfaceAgentLogDTO);
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }
                }
            }

            // CUSTOMER SITES
            response = processSubAgentCustomerSites(sessionFactoryORA, agentInfo, logId, logs) && response;

            // CUSTOMER SITE CONTACTS
            response = processSubAgentCustomerSiteContact(sessionFactoryORA, agentInfo, logId, logs) && response;

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentCustomer", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Customer", interfaceAgentLogDTO);
        }
        return response;
    }

    private List<Object[]> getHostCustomerSites(Session session, String viewName, Date lastRan) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT CUSTOMER_ID, ");
        sql.append(" ORG_ID, ");
        sql.append(" CUSTOMER_NUMBER, ");
        sql.append(" HOST_ADDRESS_ID, ");
        sql.append(" ADDRESS1, ");
        sql.append(" ADDRESS2, ");
        sql.append(" ADDRESS3, "); //05
        sql.append(" ADDRESS4, ");
        sql.append(" CITY, ");
        sql.append(" STATE, ");
        sql.append(" COUNTY, ");
        sql.append(" PROVINCE, ");
        sql.append(" COUNTRY, ");
        sql.append(" POSTAL_CODE, ");
        sql.append(" LOCATION, ");
        sql.append(" PHONE_NUMBER, ");
        sql.append(" FAX_NUMBER, ");
        sql.append(" EMAIL_ADDRESS, ");
        sql.append(" INSTITUTION, ");
        sql.append(" STATUS, ");
        sql.append(" LAST_UPDATE_DATE FROM ");
        sql.append(viewName);
        sql.append(" WHERE (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("lastRan", lastRan);

        return query.list();
    }

    private Boolean processSubAgentCustomerSites(SessionFactory sessionFactoryORA, AgentInfoDTO agentInfo, long logId,
                                                 List<AgentLogDTO> logs) throws SQLException {
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer Sites", logs);
        Date lastRan = null;
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER_SITE", interfaceTimeZoneId);
        lastRan = hostDateObj.getDateModified();
        Boolean response = false;
        String mainViewName = "TIPQA_CUSTOMER_SITES_V";
        Date hostRecordDate = null;
        Date currentDate = null;

        if (!isNull(sessionFactoryORA)) {
            Session session = null;
            try {
                session = sessionFactoryORA.openSession();
                boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                if (!mainViewPresent) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Customer agent Error: " + mainViewName + " not found");
                    return false;
                }
                List<Object[]> hostCustomerSites = getHostCustomerSites(session, mainViewName, lastRan);
                currentDate = lastRan;

                for (Object[] queryResult : hostCustomerSites) {

                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Customer Sites record: " + queryResult[2], logs);

                    hostRecordDate = (Date) queryResult[20];

                    StgCustomerSites stgCustomerSites = new StgCustomerSites();
                    stgCustomerSites.setTransType("A");
                    stgCustomerSites.setrStatus("A");
                    stgCustomerSites.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgCustomerSites.setUseForComplaintReport("F");

                    stgCustomerSites.setCustomerNumber( (queryResult[2] != null)? (String) queryResult[2] : "" );
                    stgCustomerSites.setHostAddressId( (queryResult[3] != null)? queryResult[3].toString() : "");
                    stgCustomerSites.setAddress1((String) queryResult[4]);
                    stgCustomerSites.setAddress2((String) queryResult[5]);
                    stgCustomerSites.setAddress3((String) queryResult[6]);
                    stgCustomerSites.setAddress4((String) queryResult[7]);
                    stgCustomerSites.setCity((String) queryResult[8]);
                    stgCustomerSites.setState((String) queryResult[9]);
                    stgCustomerSites.setCounty((String) queryResult[10]);
                    stgCustomerSites.setProvince((String) queryResult[11]);
                    stgCustomerSites.setCountry((String) queryResult[12]);
                    stgCustomerSites.setPostalCode((String) queryResult[13]);
                    stgCustomerSites.setLocation((String) queryResult[14]);
                    stgCustomerSites.setPhoneNumber((String) queryResult[15]);
                    stgCustomerSites.setFaxNumber((String) queryResult[16]);
                    stgCustomerSites.setEmailAddress((String) queryResult[17]);
                    stgCustomerSites.setInstitution((String) queryResult[18]);

                    response = stgCustomerDAO.saveCustomerSites(stgCustomerSites, true, logId, agentInfo, logs);
                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } catch (Exception e) {
                String stackTrace =  AgentUtil.getStackTraceMessage(e);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceOracleToTipQaDAO.processAgentCustomer Exception: " + e.getMessage(), logs, stackTrace);
                logger.error("InterfaceOracleToTipQaDAO.processAgentCustomer Exception[2964] ", e);
            } finally {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customer Sites", logs);
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                if (session != null) {
                    session.close();
                }
            }
        }
        return response;
    }

    private List<Object[]> getHostCustomerSiteContact(Session session, String viewName, Date lastRan, OracleToQAOptions agentOptions) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT CONTACT_LAST_UPDATE_DATE, ");
        sql.append(" PHONE_LAST_UPDATE_DATE, ");
        sql.append(" ORG_ID, ");
        sql.append(" HOST_CONTACT_ID, ");
        sql.append(" CUSTOMER_ID, ");
        sql.append(" CUSTOMER_NUMBER, ");
        sql.append(" HOST_ADDRESS_ID, ");
        sql.append(" STATUS, ");
        sql.append(" LAST_NAME, ");
        sql.append(" FIRST_NAME, ");
        sql.append(" EMAIL_ADDRESS, ");
        sql.append(" PHONE_NUMBER, ");
        sql.append(" PHONE_TYPE, ");
        sql.append(" PRIMARY_FLAG FROM ");
        sql.append(viewName);
        sql.append(" where 1=1 ");
        if (StringUtils.isNotEmpty(agentOptions.custSiteContactPhoneType) || StringUtils.isNotEmpty(agentOptions.custSiteContactFaxType)) {
            sql.append("and PHONE_TYPE IN (:agentCustSiteContactPhoneType, :agentCustSiteContactFaxType) ");
        }
        sql.append("and (CONTACT_LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan

        SQLQuery query = session.createSQLQuery(sql.toString());
        if (StringUtils.isNotEmpty(agentOptions.custSiteContactPhoneType) || StringUtils.isNotEmpty(agentOptions.custSiteContactFaxType)) {
            query.setParameter("agentCustSiteContactPhoneType", agentOptions.custSiteContactPhoneType);
            query.setParameter("agentCustSiteContactFaxType", agentOptions.custSiteContactFaxType);
        }
        query.setParameter("lastRan", lastRan);

        return query.list();
    }

    private Boolean processSubAgentCustomerSiteContact(SessionFactory sessionFactoryORA, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) throws SQLException {
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Customer Site Contract", logs);
        Date lastRan = null;
        Boolean response = false;
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "CUSTOMER_SITE_CONTACT", interfaceTimeZoneId);
        lastRan = hostDateObj.getDateModified();
        String mainViewName = "TIPQA_CUSTOMER_SITE_CONTACTS_V";

        Date hostRecordDate = null;
        Date currentDate = null;
        OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

        if (!isNull(sessionFactoryORA)) {
            Session session = null;
            try {
                session = sessionFactoryORA.openSession();
                boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                if (!mainViewPresent) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Customer agent Error: " + mainViewName + " not found");
                    return false;
                }

                List<Object[]> hostCustomerSiteContacts = getHostCustomerSiteContact(session, mainViewName, lastRan, agentOptions);
                currentDate = lastRan;

                for (Object[] queryResult : hostCustomerSiteContacts) {

                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    hostRecordDate = (Date) queryResult[0];
                    String viewPhoneType = (String) queryResult[12];

                    StgCustomerSiteContacts stgCustomerSiteContacts = new StgCustomerSiteContacts();
                    stgCustomerSiteContacts.setTransType("A");
                    stgCustomerSiteContacts.setrStatus("A");
                    stgCustomerSiteContacts.setBusinessUnit(agentInfo.getBusinessUnit());

                    stgCustomerSiteContacts.setHostContactId( (queryResult[3] != null)? queryResult[3].toString() : "");
                    stgCustomerSiteContacts.setCustomerNumber( (String) queryResult[5]);
                    stgCustomerSiteContacts.setHostAddressId( (queryResult[6] != null)? queryResult[6].toString() : "");
                    stgCustomerSiteContacts.setLastName((String) queryResult[8]);
                    stgCustomerSiteContacts.setFirstName((String) queryResult[9]);
                    stgCustomerSiteContacts.setEmailAddress((String) queryResult[10]);

                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Customer Site Contacts record: " + stgCustomerSiteContacts.getCustomerNumber() +
                                    " Host Contract: " + stgCustomerSiteContacts.getHostContactId(), logs);

                    if (!isNull(viewPhoneType) &&  viewPhoneType.equals(agentOptions.custSiteContactPhoneType)) {
                        stgCustomerSiteContacts.setPhoneNumber((String) queryResult[11]);
                    } else if ( !isNull(viewPhoneType) && viewPhoneType.equals(agentOptions.custSiteContactFaxType)) {
                        stgCustomerSiteContacts.setFaxNumber((String) queryResult[11]);
                    }

                    response = stgCustomerDAO.saveCustomerSiteContacts(stgCustomerSiteContacts, true, logId, agentInfo, logs);
                    if (!isNull(hostRecordDate) && hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } catch (Exception e) {
                String stackTrace =  AgentUtil.getStackTraceMessage(e);
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceOracleToTipQaDAO.processAgentCustomer Exception: " + e.getMessage(), logs, stackTrace);
                logger.error("InterfaceOracleToTipQaDAO.processAgentCustomer Exception[3051] ", e);
            } finally {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Customer Site Contact", logs);

                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                if (session != null) {
                    session.close();
                }
            }
        }
        return response;
    }

    private String  concatObject(Object text1, Object text2 ){
        if(isNull(text1) && isNull(text2)) {
            return  null;
        }
        if(isNull(text1)) {
            return  text2.toString();
        }
        if(isNull(text2)){
            return  text1.toString();
        }
        return  text1.toString() + " " + text2.toString();
    }

    private String getPoLineAttachmentSql(String viewName,  OracleToQAOptions agentOptions) {
        boolean skip = false;
        if("TIPQA_PO_ATTACHMENTS_DV".equals(viewName)) {
            skip = true;
        }
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select LAST_UPDATE_DATE, " +
                "TRANS_TYPE, " +
                "ORG_ID, " +
                "PO_NUMBER, " +
                "PO_TYPE, " +
                "PO_LEVEL, " +
                "RELEASE_NUM, " +
                "PO_LINE, " +
                "SHIPMENT_NUM, " +
                "SEQ_NUM, " +
                "CLAUSE_CODE, " +
                "SECURITY_ID, " +
                "SECURITY_TYPE, " +
                "DATA_TYPE, " +
                "DATA_TYPE_DEF, " +
                "STORAGE_TYPE, " +
                "USAGE_TYPE, " +
                "USAGE_TYPE_DEF, " +
                "ATTACHMENT_CATEGORY, " +
                "ATTACHMENT_TITLE, " +
                "ATTACHMENT_DESC, " +
                "CLAUSE_DESC, " +
                "LONG_TEXT, " +
                "SHORT_TEXT, " +
                "PO_HEADER_ID, " +
                "PO_LINE_ID, " +
                "LINE_LOCATION_ID, " +
                "AD_PK1 from ");
        sql.append(viewName);
        sql.append(" where upper(USAGE_TYPE) in ( :categorySetName ) ");
        sql.append("and ( upper(ORG_ID) in ( :orgIds ) or upper(ORG_ID) in ( :operatingUnits ) ) ");
        sql.append("and (LAST_UPDATE_DATE > :lastRan) ");
        if (!isNull(agentOptions.attachmentCategories) && !agentOptions.attachmentCategories.isEmpty() && !skip) {
            sql.append("and upper(ATTACHMENT_CATEGORY) in ( :attachmentCategory ) ");
        }
        if (!isNull(agentOptions.attachmentTitleFilter) && !agentOptions.attachmentTitleFilter.isEmpty() && !skip) {
            sql.append("and upper(ATTACHMENT_TITLE) like  upper(:attachmentTitle) ");
        }
        return  sql.toString();

    }

    List<String> getAttachmentCategory(String[] attachmentCategory){
        List<String> attachmentCategoryCapitalized = new ArrayList();
        for(String temp : attachmentCategory){
            attachmentCategoryCapitalized.add(temp.toUpperCase());
        }
        return attachmentCategoryCapitalized;
    }

    String getClauseTextStr(Object shortText,Object longText) throws Exception{
            String clauseTextStr =  shortText == null ? "" : shortText.toString();
            clauseTextStr += (longText == null ? "" : StringHelper.clobToString((Clob) longText)); //longText is Clob in TIPQA_QUALITY_CLAUSE_V
            return clauseTextStr;
    }

    List<Object[]> getHostQualityClause(Session session, String viewName, Date lastRan, OracleToQAOptions agentOptions, List<String> organizationIds,
                                  List<String> operatingUnits, List<String> attachmentCategory) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select LAST_UPDATE_DATE, ");
        sql.append(" CLAUSE_CODE,");
        sql.append(" CLAUSE_DESC,");
        sql.append(" DATATYPE,");
        sql.append(" ATTACHMENT_TITLE,");
        sql.append(" ATTACHMENT_CATEGORY,");
        sql.append(" SHORT_TEXT,");
        sql.append(" LONG_TEXT,");
        sql.append(" ATTACHMENT_FILE_NAME,");
        sql.append(" FILE_ATTACHMENT,");
        sql.append(" DOCUMENT_ID,");
        sql.append(" TITLE,");
        sql.append(" USAGE_TYPE,");
        sql.append(" USAGE_TYPE_DESCRIPTION,");
        sql.append(" START_DATE_ACTIVE,");
        sql.append(" END_DATE_ACTIVE,");
        sql.append(" ORGANIZATION_ID FROM ");
        sql.append(viewName).append(" ");
        sql.append("where upper(USAGE_TYPE) in ( :categorySetName ) ");
        sql.append("and ( upper(ORGANIZATION_ID) in ( :orgIds ) or upper(ORGANIZATION_ID) in ( :operatingUnits ) ) ");

        sql.append("and (LAST_UPDATE_DATE > :lastRan) ");

        if (!isNull(agentOptions.attachmentCategories) && !agentOptions.attachmentCategories.isEmpty()) {
            sql.append("and upper(ATTACHMENT_CATEGORY) in ( :attachmentCategory ) ");
        }
        if (!isNull(agentOptions.attachmentTitleFilter) && !agentOptions.attachmentTitleFilter.isEmpty()) {
            sql.append("and upper(ATTACHMENT_TITLE) like  upper(:attachmentTitle)");
        }

        SQLQuery query = session.createSQLQuery(sql.toString());
        if (!isNull(agentOptions.activateAttachments) && !isNull(agentOptions.attachmentUsageType) && !agentOptions.attachmentUsageType.isEmpty()) {
            query.setParameterList("categorySetName", agentOptions.attachmentUsageType.split(";"));
        } else {
            List<String> categorySetName = new ArrayList<>();
            categorySetName.add("S");
            query.setParameterList("categorySetName", categorySetName);
        }

        query.setParameterList("orgIds", organizationIds);
        query.setParameterList("operatingUnits", operatingUnits);
        query.setParameter("lastRan", lastRan);

        if (!isNull(agentOptions.attachmentCategories) && !agentOptions.attachmentCategories.isEmpty()) {
            query.setParameter("attachmentCategory", attachmentCategory);
        }
        if (!isNull(agentOptions.attachmentTitleFilter) && !agentOptions.attachmentTitleFilter.isEmpty()) {
            query.setParameter("attachmentTitle", "%" + agentOptions.attachmentTitleFilter + "%");
        }
        return query.list();
    }


    private Boolean processSubAgentPoQualityClause(SessionFactory sessionFactoryORA, OracleToQAOptions agentOptions, AgentInfoDTO agentInfo, long logId) throws Exception {
        List<AgentLogDTO> logs = new ArrayList<>();
        List<String> attachmentCategory = getAttachmentCategory(agentOptions.attachmentCategories.split(";"));
        if (agentOptions.organizationID.isEmpty()) {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Po Clause filter 'organizationID' is empty");
            return false;
        }

        Date lastRan = null;
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "QUALITY_CLAUSE", interfaceTimeZoneId);
        lastRan = hostDateObj.getDateModified();
        String mainViewName = "TIPQA_QUALITY_CLAUSE_V";

        Date hostRecordDate = null;
        Date currentDate = null;

        if (!isNull(sessionFactoryORA)) {
            Session session = null;
            try {
                session = sessionFactoryORA.openSession();
                boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                if (!mainViewPresent) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Po Clause agent Error: " + mainViewName + " not found");
                    return false;
                }

                List<String> organizationIds = new ArrayList<String>();
                List<String> operatingUnits = new ArrayList<String>();
                if (!isNull(agentOptions.attachmentOrganization)) {
                    organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.attachmentOrganization.split((";")));
                    operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.attachmentOrganization.split(";"));
                } else {
                    organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.organizationID.split(";"));
                }
                if (organizationIds.isEmpty() && operatingUnits.isEmpty()) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "PO Clause agent Error: 'Organization Code' is invalid");
                    return false;
                }

                List<Object[]> hostQualityClause = getHostQualityClause(session, mainViewName, lastRan, agentOptions,
                        organizationIds, operatingUnits, attachmentCategory);

                currentDate = lastRan;

                for (Object[] queryResult : hostQualityClause) {

                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    StgClauseCode stgClauseCode = new StgClauseCode();
                    stgClauseCode.setClauseCode(queryResult[1].toString());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Clause Code record: " + stgClauseCode.getClauseCode(), logs);

                    stgClauseCode.setClauseDesc((String) queryResult[2]);
                    stgClauseCode.setAttachmentFileName((String) queryResult[8]);
                    stgClauseCode.setFileAttachmentBlob((Blob) queryResult[9]);
                    stgClauseCode.setTransType("A");
                    stgClauseCode.setrStatus("A");
                    stgClauseCode.setClauseText(getClauseTextStr(queryResult[6], queryResult[7]));
                    stgClauseCode.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgClauseCode.setHostLastImportDate(dateUtils.getDateTime());
                    hostRecordDate = (Date) queryResult[0];
                    stgClauseCode.setHostLastModifiedDate(hostRecordDate);  //or hostRecordDateSets
                    stgClauseCode.setHostOrganization(queryResult[16].toString());

                    stgClauseCode.setHostMrpType(agentInfo.getMrpType());

                    stgPoLineDAO.saveClauseCode(stgClauseCode, true, logId, agentInfo, logs);
                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }

                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                if (session != null) {
                    session.close();
                }
                agentLog.pushAgentLog(logs, true);
            }
        }
        return true;
    }

    private List<Object[]> getHostPoLines(Session session, String viewName, Date lastRan, List<String> organizationIds) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select LAST_UPDATE_DATE, " + //0
                "ORG_ID, " +
                "PO_TYPE, " +
                "PO_NUMBER, " +
                "RELEASE_NUM, " + //4
                "PO_LINE, " +
                "SHIPMENT_NUM, " +
                "SHIPMENT_QTY, " +
                "SCHEDULE_DATE, " +
                "DATE_MRP_NEEDED, " + // 9
                "DATE_ORG_PROMISED, " +
                "PART_NUMBER, " +
                "PART_REVISION, " +
                "VENDOR_ID, " +
                "SUPPLIER, " + // 14
                "SITE_CODE, " +
                "SUPPLIER_PART_NUMBER, " +
                "SHIP_TO_ORGANIZATION_ID, " +
                "PO_LINE_STATUS, " +
                "INSP_REQUIRED, " + //19
                "PROCESS_DATE, " +
                "PURCHASE_TYPE, " +
                "PURCH_NOTES, " +
                "PO_HEADER_ID, " +
                "PO_LINE_ID, " + // 24
                "LINE_LOCATION_ID from  ").append(viewName).append(" ");

        sql.append("where upper(SHIP_TO_ORGANIZATION_ID) in ( :orgIds ) ");
        sql.append("and (LAST_UPDATE_DATE > :lastRan) ");  //or LAST_UPDATE_DATE_SETS > :lastRan

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameterList("orgIds", organizationIds);
        query.setParameter("lastRan", lastRan);

        return query.list();
    }
    
    public Boolean processAgentPoLine(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try{
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            List<String> attachmentCategory = getAttachmentCategory(agentOptions.attachmentCategories.split(";"));
            List<AgentLogDTO> logs = new ArrayList<>();
            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PURCHASE_ORDER", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Line Item");

            String mainViewName = "TIPQA_PO_LINE_ITEM_V";

            Date hostRecordDate = null;
            Date currentDate = null;
            if (!isNull(sessionFactoryORA)) {
                Session session = null;
                try {
                    session = sessionFactoryORA.openSession();
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Po Line agent Error: " + mainViewName + " not found");
                        return false;
                    }
                    String poAttachmentViewName = "TIPQA_PO_ATTACHMENTS_V";
                    boolean poAttachmentViewPresent = isViewPresent(sessionFactoryORA, poAttachmentViewName, agentInfo);
                    if(!poAttachmentViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "PoLine agent Error: PO attachment view " + poAttachmentViewName + " not found");
                    }

                    List<String> organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    if (organizationIds.isEmpty()) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "PoLine agent Error: 'Organization Code' is invalid");
                        return false;
                    }
                    List<Object[]> poLines = getHostPoLines(session, mainViewName, lastRan, organizationIds);

                    currentDate = lastRan;

                    for (Object[] queryResult : poLines) {

                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }

                        String poNumber = (String) queryResult[3];
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Po Line Item record: " + poNumber, logs);
                        StgPoLineItem stgPoLineItem = new StgPoLineItem();
                        String poLineStatus = queryResult[18] == null ? null : queryResult[18].toString();
                        String orgId = queryResult[1] == null ? null : queryResult[1].toString();
                        BigDecimal poLine = (BigDecimal) queryResult[5];

                        stgPoLineItem.setrStatus("A");
                        stgPoLineItem.setTransType("V".equals(poLineStatus) ? "D" : "A");
                        
                        if (!isNull(agentOptions.activateAttachments) && agentOptions.activateAttachments && poAttachmentViewPresent) {
                            StringBuilder sqlQuery = new StringBuilder(1204);
                            sqlQuery.append("select * from  ").append(poAttachmentViewName).append(" ");
                            sqlQuery.append("where (SECURITY_TYPE <> 1 or (SECURITY_TYPE = 1 and SECURITY_ID = :ORG_ID)) ");
                            sqlQuery.append("and (DATA_TYPE_DEF <> 'FILE') ");
                            sqlQuery.append("and ((PO_LEVEL in ('PO_HEADERS','PO_HEAD') and PO_NUMBER = :PO_NUMBER) ");
                            sqlQuery.append("or (PO_LEVEL in ('PO_LINES', 'MTL_SYSTEM_ITEMS') and PO_NUMBER = :PO_NUMBER and PO_LINE = :PO_LINE)) ");
                            if (!agentOptions.attachmentCategories.isEmpty()) {
                                sqlQuery.append("and (UPPER(ATTACHMENT_CATEGORY) in ( :agentCategories) ) ");
                            }
                            if (!isNull(agentOptions.attachmentTitleFilter) && !agentOptions.attachmentTitleFilter.isEmpty()) {
                                sqlQuery.append("and (UPPER(ATTACHMENT_TITLE) like UPPER(:agentFilter)) ");
                            }

                            if (!isNull(agentOptions.attachmentUsageType) && !agentOptions.attachmentUsageType.isEmpty()) {
                                sqlQuery.append("and (USAGE_TYPE in ( :attachmentUsageType )  ) ");
                            }

                            SQLQuery subQuery = session.createSQLQuery(sqlQuery.toString());
                            subQuery.setParameter("ORG_ID", orgId);
                            subQuery.setParameter("PO_NUMBER", poNumber);
                            subQuery.setParameter("PO_LINE", poLine);
                            if (!isNull(agentOptions.attachmentCategories) && !agentOptions.attachmentCategories.isEmpty()) {
                                subQuery.setParameter("agentCategories", attachmentCategory);
                            }
                            if (!isNull(agentOptions.attachmentTitleFilter) && !agentOptions.attachmentTitleFilter.isEmpty()) {
                                subQuery.setParameter("agentFilter", "%" + agentOptions.attachmentTitleFilter + "%");
                            }
                            if (!isNull(agentOptions.attachmentUsageType) && !agentOptions.attachmentUsageType.isEmpty()) {
                                subQuery.setParameterList("attachmentUsageType", agentOptions.attachmentUsageType.split(";"));
                            }

                            List<Object[]> queries = subQuery.list();
                            StringBuilder headerText = new StringBuilder(1024);
                            StringBuilder purchaseText = new StringBuilder();
                            String viewPurchNotes = StringHelper.getStringValueFromQueryResult(queryResult[22]);
                            if(!StringHelper.isNullorEmpty(viewPurchNotes)) {
                                purchaseText.append(viewPurchNotes)
                                        .append("<br/><br/>");
                            }

                            purchaseText.append("Purchase Order Line Notes:<br/>");
                            
                            for (Object[] QR : queries) {
                                String poLevel = (String) QR[5];
                                if ("PO_HEAD".equals(poLevel) || "PO_HEADERS".equals(poLevel) || "PO_VENDORS".equals(poLevel)) {
                                    if (!isNull(QR[23])) {
                                        headerText.append(QR[23].toString());
                                        headerText.append("<br/><br/>");
                                    }
                                    if (!isNull(QR[22])) {
                                        headerText.append(stgPoLineItem.clobToString((Clob) QR[22]));
                                        headerText.append("<br/><br/>");
                                    }

                                } else if ("PO_LINES".equals(poLevel) || "MTL_SYSTEM_ITEMS".equals(poLevel)) {
                                    if (!isNull(QR[23])) {
                                        purchaseText.append(QR[23].toString());
                                        purchaseText.append("<br/><br/>");
                                    }
                                    if (!isNull(QR[22])) {
                                        purchaseText.append(stgPoLineItem.clobToString((Clob) QR[22]));
                                        purchaseText.append("<br/><br/>");
                                    }
                                }
                            }
                            stgPoLineItem.setPurchaseHeaderText(headerText.toString());
                            stgPoLineItem.setPurchaseText(purchaseText.toString().replaceAll("\\R", "<br/>"));

                        }

                        hostRecordDate = (Date) queryResult[0];

                        stgPoLineItem.setHostLastModifiedDate(hostRecordDate);
                        stgPoLineItem.setHostOrganization(orgId);

                        BigDecimal releaseNum = (BigDecimal) queryResult[4];
                        BigDecimal shipmentNum = (BigDecimal) queryResult[6];
                        BigDecimal shiptmentQty = (BigDecimal) queryResult[7];

                        stgPoLineItem.setPoNumber(poNumber);
                        stgPoLineItem.setReleaseNum(releaseNum == null ? 0 : releaseNum.longValue());
                        stgPoLineItem.setPoLine(poLine == null ? null : poLine.longValue());
                        stgPoLineItem.setShipmentNum(shipmentNum == null ? null : shipmentNum.longValue());
                        stgPoLineItem.setShipmentQty(isNull(shiptmentQty) ? null : shiptmentQty.longValue());
                        stgPoLineItem.setScheduleDate((Date) queryResult[8]);
                        stgPoLineItem.setDateMrpNeeded((Date) queryResult[9]);
                        stgPoLineItem.setDateOrgPromised((Date) queryResult[10]);
                        stgPoLineItem.setPartNumber((String) queryResult[11]);
                        stgPoLineItem.setPartRevision((String) queryResult[12]);
                        stgPoLineItem.setSupplier((String) queryResult[14]);
                        stgPoLineItem.setSiteCode((String) queryResult[15]);
                        stgPoLineItem.setSupplierPartNumber((String) queryResult[16]);
                        stgPoLineItem.setPoLineStatus(poLineStatus);
                        stgPoLineItem.setInspRequired((String) queryResult[19]);
                        stgPoLineItem.setProcessDate((Date) queryResult[20]);
                        stgPoLineItem.setPurchaseType((String) queryResult[21]);

                        stgPoLineItem.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgPoLineItem.setHostLastImportDate(dateUtils.getDateTime());
                        stgPoLineItem.setHostMrpType(agentInfo.getMrpType());
                        response = stgPoLineDAO.savePoLine(stgPoLineItem, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }

                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }
                    agentLog.pushAgentLog(logs, true);
                }
            }
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Po Line Item");

            //po line item clause
            processSubAgentPoLineItemClause(sessionFactoryORA, agentOptions, agentInfo, logId);

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentPoLine", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("PO Line", interfaceAgentLogDTO);
        }
        return response;
    }

    private void processSubAgentPoLineItemClause(SessionFactory sessionFactoryORA, OracleToQAOptions agentOptions, AgentInfoDTO agentInfo, long logId)throws Exception {
        Date lastRan = null;
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PO_LINE_CLAUSE", interfaceTimeZoneId);
        lastRan = hostDateObj.getDateModified();
        Date hostRecordDate = null;
        Date currentDate = null;
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started PoLineItemClause");
        List<AgentLogDTO> logs = new ArrayList<>();
        List<String> attachmentCategory = getAttachmentCategory(agentOptions.attachmentCategories.split(";"));
        if (!isNull(sessionFactoryORA)) {
            Session session = null;
            try {
                session = sessionFactoryORA.openSession();
                StringBuilder deletionCheckSql = new StringBuilder(1024);
                String attachmentSql = getPoLineAttachmentSql("TIPQA_PO_ATTACHMENTS_V", agentOptions);

                String deleteViewName = "TIPQA_PO_ATTACHMENTS_DV";
                boolean deleteViewPresent = isViewPresent(sessionFactoryORA, deleteViewName, agentInfo);
                if (deleteViewPresent) {
                    deletionCheckSql.append("SELECT count(*) FROM user_views WHERE view_name = 'TIPQA_PO_ATTACHMENTS_DV'");
                    SQLQuery deletionCheckQuery = session.createSQLQuery(deletionCheckSql.toString());
                    BigDecimal totalViews = (BigDecimal) deletionCheckQuery.uniqueResult();

                    if (totalViews.longValue() > 0) {
                        attachmentSql += " union all " + getPoLineAttachmentSql("TIPQA_PO_ATTACHMENTS_DV", agentOptions);
                    }
                } else {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                            "PoLine Agent Warning: " + deleteViewName + " not found");
                }

                SQLQuery query = session.createSQLQuery(attachmentSql);
                if (!isNull(agentOptions.activateAttachments) && !isNull(agentOptions.attachmentUsageType) && !agentOptions.attachmentUsageType.isEmpty()) {
                    query.setParameterList("categorySetName", agentOptions.attachmentUsageType.split(";"));
                } else {
                    List<String> categorySetName = new ArrayList<>();
                    categorySetName.add("S");
                    query.setParameterList("categorySetName", categorySetName);
                }
                List<String> organizationIds = new ArrayList<String>();
                List<String> operatingUnits = new ArrayList<String>();
                if (!isNull(agentOptions.attachmentOrganization)) {
                    organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.attachmentOrganization.split((";")));
                    operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.attachmentOrganization.split(";"));
                } else {
                    organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    operatingUnits = getOperatingUnits(sessionFactoryORA, agentOptions.organizationID.split(";"));
                }
                if (organizationIds.isEmpty() || operatingUnits.isEmpty()) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "PoLine agent Error: 'Organization Code' is invalid");
                    return;
                }

                query.setParameterList("orgIds", organizationIds);
                query.setParameterList("operatingUnits", operatingUnits);
                query.setParameter("lastRan", lastRan);

                if (!isNull(agentOptions.attachmentCategories) && !agentOptions.attachmentCategories.isEmpty()) {
                    query.setParameter("attachmentCategory", attachmentCategory);
                }
                if (!isNull(agentOptions.attachmentTitleFilter) && !agentOptions.attachmentTitleFilter.isEmpty()) {
                    query.setParameter("attachmentTitle", "%" + agentOptions.attachmentTitleFilter + "%");
                }
                currentDate = lastRan;

                List<Object[]> hostQualityClause = query.list();

                for (Object[] queryResults : hostQualityClause) {

                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }

                    String clauseCode = queryResults[10] == null ? null : queryResults[10].toString();

                    GClauseCode gClauseCode = stgPoLineDAO.getClauseCode(agentInfo.getBusinessUnit(), clauseCode);
                    if (isNull(gClauseCode)) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "GClauseCode does not exist for : " + clauseCode, logs);
                        continue;
                    }

                    String clauseDes = concatObject(queryResults[23], queryResults[22]);
                    String transType = queryResults[1] == null ? null : queryResults[1].toString();
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Po Line Item Clause record: " + clauseCode, logs);

                    StgPoLineItemClause stgPoLineItemClause = new StgPoLineItemClause();

                    if ("I".equals(transType) || "D".equals(transType)) {
                        stgPoLineItemClause.setTransType("D");
                    } else {
                        stgPoLineItemClause.setTransType(transType);
                    }
                    stgPoLineItemClause.setrStatus("A");
                    BigDecimal poLine = (BigDecimal) queryResults[7];
                    BigDecimal releaseNum = (BigDecimal) queryResults[6];
                    BigDecimal shipmentNum = (BigDecimal) queryResults[8];
                    hostRecordDate = (Date) queryResults[0];

                    stgPoLineItemClause.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgPoLineItemClause.setPoNumber(queryResults[3] == null ? null : queryResults[3].toString());
                    stgPoLineItemClause.setPoLine(poLine == null ? null : poLine.longValue());
                    stgPoLineItemClause.setClauseCode(clauseCode);
                    stgPoLineItemClause.setClauseDesc(clauseDes);
                    stgPoLineItemClause.setReleaseNum(releaseNum == null ? null : releaseNum.longValue());
                    stgPoLineItemClause.setShipmentNum(shipmentNum == null ? null : shipmentNum.longValue());
                    stgPoLineItemClause.setHostLastImportDate(dateUtils.getDateTime());
                    stgPoLineItemClause.setHostMrpType(agentInfo.getMrpType());
                    stgPoLineItemClause.setHostLastModifiedDate(hostRecordDate);
                    stgPoLineItemClause.setHostOrganization(queryResults[2] == null ? null : queryResults[2].toString());

                    stgPoLineDAO.savePoLineItemClasue(stgPoLineItemClause, true, logId, agentInfo, logs);
                    if (hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                if (session != null) {
                    session.close();
                }
                agentLog.pushAgentLog(logs, true);
            }
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed PoLineItemClause");
    }

    public List<Object[]> getHostRoutings(Session session, String viewName, String deletionViewName,
                                          boolean deletionViewPresent, Date lastRan, Set<String> orgId) {
        StringBuilder viewColumns = new StringBuilder(1024);
        viewColumns.append(" LAST_UPDATE_DATE, ");
        viewColumns.append(" TRANS_TYPE, ");
        viewColumns.append(" TYPE_RECORD, ");
        viewColumns.append(" ORGANIZATION_ID, ");
        viewColumns.append(" ROUTE_CODE, ");
        viewColumns.append(" ROUTE_DESCRIPTION, ");
        viewColumns.append(" ROUTE_REVISION, ");
        viewColumns.append(" STEP_ORDER, ");
        viewColumns.append(" OPERATION_CODE, ");
        viewColumns.append(" STEP_ORDER_DESCRIPTION, ");
        viewColumns.append(" DEPT_CODE, ");
        viewColumns.append(" ROUTING_SEQUENCE_ID, ");
        viewColumns.append(" ASSEMBLY_ITEM_ID, ");
        viewColumns.append(" ROUTING_DESIGNATOR ");

        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT ").append(viewColumns).append(" FROM ").append(viewName);
        sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
        sql.append("AND (LAST_UPDATE_DATE > :lastRan) ");
        if(deletionViewPresent) {
            sql.append(" UNION ALL ");
            sql.append(" SELECT ").append(viewColumns).append(" FROM ").append(deletionViewName);
            sql.append(" WHERE ORGANIZATION_ID IN (:orgIds) ");
            sql.append("AND (LAST_UPDATE_DATE > :lastRan) ");

        }

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameterList("orgIds", orgId);
        query.setParameter("lastRan", lastRan);

        return query.list();
    }

    public Boolean processAgentRouting(InterfaceAgentLogDTO interfaceAgentLogDTO) throws  Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Routing");

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            
            if (agentOptions.organizationID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Routing filter 'Organization ID' is empty");
                return false;
            }

            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "ROUTING", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            String mainViewName = "TIPQA_ROUTING_V";
            String deletionViewName = "TIPQA_ROUTING_DV";

            Date hostRecordDate = null;
            Date currentDate = null;

            if (!isNull(sessionFactoryORA)) {
                //Session session = HostConnectionUtils.getHostSession();
                Session session = null;
                try {
                    session = sessionFactoryORA.openSession();
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                           "Routing agent Error: " + mainViewName + " not found");
                        return false;
                    }
                    Boolean deletionViewExists = isViewPresent(sessionFactoryORA, deletionViewName, agentInfo);
                    if(!deletionViewExists) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                                "Routing agent Error: " + "TIPQA_ROUTING_DV" + " not found");
                    }

                    Map<String, String> orgIdCodeMap = getOrganizationIdsWithOrgCodes(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    if(orgIdCodeMap.isEmpty()){
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                           "Routing agent Error: 'Organization Code is invalid'");
                        return false;
                    }
                    List<Object[]> hostRouting = getHostRoutings(session, mainViewName, deletionViewName, deletionViewExists, lastRan, orgIdCodeMap.keySet());

                    currentDate = lastRan;
                    for (Object[] queryResult : hostRouting) {

                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        
                        String operationCodeValue = (queryResult[8] != null)? queryResult[8].toString().toUpperCase() : "  ";
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                                "Routing record: " + operationCodeValue, logs);

                        hostRecordDate = (Date) queryResult[0];
                        
                        StgRouting stgRouting = new StgRouting();
                        stgRouting.setTransType(queryResult[1].toString());
                        stgRouting.setrStatus("A");

                        stgRouting.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgRouting.setHostLastModifiedDate(hostRecordDate);
                        Date currentDateTime = dateUtils.getDateTime();
                        stgRouting.setHostLastImportDate(currentDateTime);
                        stgRouting.setHostMrpType(agentInfo.getMrpType());
                        String orgId = queryResult[3].toString();
                        stgRouting.setHostOrganization(orgIdCodeMap.get(orgId));
                        stgRouting.setWhoModified(EnumTypes.LOG_MESSAGE.SYSTEM.getValue());
                        stgRouting.setDateModified(currentDateTime);

                        stgRouting.setTypeRecord((queryResult[2] != null)? queryResult[2].toString() : "");
                        stgRouting.setRouteCode((String) queryResult[4]);
                        stgRouting.setRouteDesc((String) queryResult[5]);
                        stgRouting.setMrpRouteRev((String) queryResult[6]);
                        stgRouting.setStepOrder((queryResult[7] != null)? ((BigDecimal)queryResult[7]).longValue() : 0L); // default not given
                        stgRouting.setOperationCode(operationCodeValue);
                        stgRouting.setStepOrderDesc((String) queryResult[9]);
                        stgRouting.setDeptCode((queryResult[10] != null)? queryResult[10].toString() : "");
                        stgRouting.setRoutingSequenceId((queryResult[11] != null)? ((BigDecimal)queryResult[11]).longValue() : 1L);
                        stgRouting.setAlternate((String) queryResult[13]);
                        stgRouting.setSupersedePrev("F");
                        stgRouting.setLaunchExternalType("N");
                        stgRouting.setAltOperation("N");
                        stgRouting.setRouteReleased("F");
                        stgRouting.setRouteType("S");
                        stgRouting.setStepOrderSub(1L);
                        response = stgRoutingDAO.saveRouting(stgRouting, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }
                }
            }

            // process Operations SubAgent
            processSubAgentOperations(interfaceAgentLogDTO);

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentRouting", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Routing", interfaceAgentLogDTO);
        }
        return response;
    }

    private List<Object[]> getHostOperations(Session session, String viewName, Date lastRan, OracleToQAOptions agentOptions, List<String> orgIds) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT LAST_UPDATE_DATE, ");
        sql.append(" ORGANIZATION_ID, ");
        sql.append(" OPERATION_CODE, ");
        sql.append(" OPERATION_DESC, ");
        sql.append(" DEPARTMENT_CODE, ");
        sql.append(" DEPARTMENT_ID, ");
        sql.append(" STANDARD_OPERATION_ID FROM ");
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");
        if (!agentOptions.organizationID.isEmpty()) {
            sql.append("AND ORGANIZATION_ID IN (:orgIds) ");
        }
        sql.append("and (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameterList("orgIds", orgIds);
        query.setParameter("lastRan", lastRan);

        return query.list();
    }
    
    public Boolean processSubAgentOperations(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        // OPERATION
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Operation Subagent", logs);

            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "OPERATION", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            String mainViewName = "TIPQA_OPERATION_V";

            Date hostRecordDate = null;
            Date currentDate = null;

            List<String> orgIds = new ArrayList<>();

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = null;
                try {
                    session = sessionFactoryORA.openSession();
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                           "Operations Subagent Error: " + mainViewName + " not found");
                        return false;
                    }
                    orgIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    List<Object[]> hostOperations = getHostOperations(session, mainViewName, lastRan, agentOptions, orgIds);
                    currentDate = lastRan;

                    for (Object[] queryResult : hostOperations) {

                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Operation record: " + (String) queryResult[2], logs);

                        hostRecordDate = (Date) queryResult[0];

                        StgOperation stgOperation = new StgOperation();
                        stgOperation.setTransType("A");
                        stgOperation.setrStatus("A");
                        stgOperation.setHostLastImportDate(dateUtils.getDateTime());
                        stgOperation.setHostMrpType(agentInfo.getMrpType());
                        stgOperation.setHostLastModifiedDate(hostRecordDate);
                        stgOperation.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgOperation.setHostOrganization(queryResult[1].toString());
                        stgOperation.setOperationCode(queryResult[2].toString().toUpperCase());
                        stgOperation.setOperationDesc((queryResult[3] != null) ? queryResult[3].toString() : "");
                        stgOperation.setDepartmentCode((String) queryResult[4]);
                        stgOperation.setDepartmentId((queryResult[5] != null) ? ((BigDecimal) queryResult[5]).longValue() : 0L);  // default not given
                        stgOperation.setStandardOperationId((queryResult[6] != null) ? ((BigDecimal) queryResult[6]).longValue() : 0L);
                        
                        response = stgOperationDAO.saveOperation(stgOperation, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processSubAgentOperation", interfaceAgentLogDTO);
        } finally {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Operation", logs);
        }

        return response;
    }

    private boolean processWorkOrderCustomerAgent(List<String> orgIds, boolean response, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();

        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Work Order Customer", logs);
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "WO_CUSTOMER", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            String mainViewName = "TIPQA_WO_CUSTOMER_V";
            sql.append("SELECT LAST_UPDATE_DATE, ORGANIZATION_ID, WORK_ORDER, CUSTOMER_NUMBER, WIP_ENTITY_ID," +
                    "JOB_TYPE, PRIMARY_ITEM_ID FROM  ").append(mainViewName).append(" ");
            sql.append("WHERE 1=1 ");

            if (!agentOptions.organizationID.isEmpty()) {
                sql.append("AND ORGANIZATION_ID IN (:orgIds) ");
            }
            sql.append("AND (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan

            Date hostRecordDate = null;
            Date currentDate = null;

            if (!isNull(sessionFactoryORA)) {
                Session session = null;
               
                try {
                    session = sessionFactoryORA.openSession();
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Work Order Customer agent Error: " + mainViewName + " not found");
                        return false;
                    }
                    SQLQuery query = session.createSQLQuery(sql.toString());

                    if (!agentOptions.organizationID.isEmpty()) {
                        query.setParameterList("orgIds", orgIds);
                    }
                    query.setParameter("lastRan", lastRan);
                    currentDate = lastRan;

                    List<Object[]> hostWoCustomer = query.list();
                    for (Object[] queryResult : hostWoCustomer) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        hostRecordDate = (Date) queryResult[0];

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Work Order record: " + (String) queryResult[3], logs);

                        StgWoCustomer stgWoCustomer = new StgWoCustomer();

                        stgWoCustomer.setHostLastImportDate(dateUtils.getDateTime());
                        stgWoCustomer.setHostOrganization(queryResult[1].toString());
                        stgWoCustomer.setHostLastModifiedDate(hostRecordDate);
                        stgWoCustomer.setHostMrpType(agentInfo.getMrpType());
                        stgWoCustomer.setCustomerId((String) queryResult[3]);
                        stgWoCustomer.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgWoCustomer.setrStatus("A");
                        stgWoCustomer.setTransType(("A"));
                        stgWoCustomer.setWorkOrder((String) queryResult[2]);

                        response = stgWoCustomerDAO.saveWoCustomer(stgWoCustomer, true, logId, agentInfo, logs);

                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Work Order Customer", logs);
                }
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceOracleToTipQaDAO.processWorkOrderCustomerAgent", interfaceAgentLogDTO);
        }
        return response;
    }

    private List<Object[]> getHostRepiarOrders(Session session, String viewName, Date lastRan, OracleToQAOptions agentOptions) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT LAST_UPDATE_DATE, ");
        sql.append(" REPAIR_NUMBER, ");
        sql.append(" ORG_ID, ");
        sql.append(" WIP_ENTITY_ID, ");
        sql.append(" WORK_ORDER, ");
        sql.append(" INV_ORGANIZATION_ID, ");
        sql.append(" PART_NUMBER, ");
        sql.append(" PART_REVISION, ");
        sql.append(" SERIAL_NUMBER, ");
        sql.append(" PROBLEM_DESCRIPTION, ");
        sql.append(" CUSTOMER_NUMBER, ");
        sql.append(" SERVICE_REQUEST_NUMBER, ");
        sql.append(" REQUEST_TYPE, ");
        sql.append(" DATE_CREATED, ");
        sql.append(" DATE_CLOSED, ");
        sql.append(" RESOLVE_BY_DATE, ");
        sql.append(" PROMISE_DATE, ");
        sql.append(" QUANTITY, ");
        sql.append(" UNIT_OF_MEASURE, ");
        sql.append(" QUANTITY_RCVD, ");
        sql.append(" QUANTITY_SHIPPED, ");
        sql.append(" QUANTITY_IN_WIP FROM ");
        sql.append(viewName);
        sql.append(" WHERE 1=1 ");
        sql.append(" AND (LAST_UPDATE_DATE > :lastRan)");  //or LAST_UPDATE_DATE_SETS > :lastRan

        if(!StringHelper.isNullorEmpty(agentOptions.repairTypes)) {
            sql.append(" and UPPER(REQUEST_TYPE) in (:repairTypes) ");
        }
        SQLQuery query = session.createSQLQuery(sql.toString());
        if (!StringHelper.isNullorEmpty(agentOptions.repairTypes)) {
            String repairTypes = agentOptions.repairTypes.toUpperCase();
            query.setParameterList("repairTypes", repairTypes.split((";")));  //"PURCHASING"
        }
        query.setParameter("lastRan", lastRan);
        return  query.list();
    }

    public Boolean processAgentRepairOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started RepairOrder", logs);
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;


            Date lastRan = null;

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "REPAIR_ORDER", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();
            
            String mainViewName = "TIPQA_REPAIR_ORDER_V";

            //Date hostRecordDateSets = null;
            Date currentDate = null;

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if (!isNull(sessionFactoryORA)) {
                Session session = null;
                try {
                    session = sessionFactoryORA.openSession();
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Repair Order agent Error: " + mainViewName + " not found", logs);
                        return false;
                    }

                    List<Object[]> hostRepairOrders = getHostRepiarOrders(session, mainViewName, lastRan, agentOptions);
                    currentDate = lastRan;

                    for (Object[] queryResult : hostRepairOrders) {

                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "repairOrder record: " + (String) queryResult[1], logs);

                        Date hostRecordDate = (Date) queryResult[0];
 
                        StgRepairOrder stgRepairOrder = new StgRepairOrder();                    
                        stgRepairOrder.setRepairNumber((String)queryResult[1]);
                        stgRepairOrder.setWorkOrder((String)queryResult[4]);
                        stgRepairOrder.setPartNumber((String)queryResult[6]);
                        stgRepairOrder.setPartRevision((String)queryResult[7]);
                        stgRepairOrder.setSerialNumber((String)queryResult[8]);
                        stgRepairOrder.setProblemDescription((String)queryResult[9]);
                        stgRepairOrder.setCustomerNumber((String)queryResult[10]);
                        stgRepairOrder.setServiceRequestNumber((String)queryResult[11]);
                        stgRepairOrder.setRequestType((String)queryResult[12]);
                        stgRepairOrder.setDateCreated((Date) queryResult[13]);
                        stgRepairOrder.setDateClosed((Date) queryResult[14]);
                        stgRepairOrder.setResolveByDate((Date) queryResult[15]);
                        stgRepairOrder.setPromiseDate((Date) queryResult[16]);
                        
                        stgRepairOrder.setQuantity((queryResult[17] != null) ? ((BigDecimal)queryResult[17]) : null);
                        stgRepairOrder.setUnitOfMeasure((String)queryResult[18]);
                        stgRepairOrder.setQuantityRcvd((queryResult[19] != null) ? ((BigDecimal)queryResult[19]) : null);
                        stgRepairOrder.setQuantityShipped((queryResult[20] != null) ? ((BigDecimal)queryResult[20]) : null);
                        stgRepairOrder.setQuantityInWip((queryResult[21] != null) ? ((BigDecimal)queryResult[21]) : null);
                        
                        stgRepairOrder.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgRepairOrder.setTransType("A");
                        stgRepairOrder.setrStatus("A");
                        stgRepairOrder.setHostLastImportDate(dateUtils.getDateTime());
                        stgRepairOrder.setHostOrganization((queryResult[2] != null) ? queryResult[2].toString() : null);
                        stgRepairOrder.setHostMrpType(agentInfo.getMrpType());
                        stgRepairOrder.setHostLastModifiedDate(hostRecordDate);

                        response = stgRepairOrderDAO.saveRepairOrder(stgRepairOrder, true, logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }

                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (session != null) {
                        session.close();
                    }
                }
            }
        }
        catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentRepairOrder", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Repair Order", interfaceAgentLogDTO);
        }
        return response;
    }



    public Boolean processAgentReceiver(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception{
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Receiver");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            if (agentOptions.organizationID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver filter 'organizationID' is empty");
                return false;
            }

            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            response = processSubAgentShipmentLocation(agentInfo,sessionFactoryORA,agentOptions,logId); /// dev + testing complete
            response = processSubAgentReceiver(agentInfo,sessionFactoryORA,agentOptions,logId, false);
            if (agentOptions.activateReceiverInternal != null && agentOptions.activateReceiverInternal == true) {
                response = processSubAgentReceiver(agentInfo,sessionFactoryORA,agentOptions,logId, true);
            }


            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Receiver");

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentReceiver", interfaceAgentLogDTO);

        } finally {
            completeAgentLogForAgent("Reciever", interfaceAgentLogDTO);
        }
        return  response;
    }
	

    private List<Object[]> getHostLocationCodes(Session session, String viewName, Date lastRan) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select LAST_UPDATE_DATE, " +
                "INVENTORY_ORGANIZATION_ID, " +
                "LOCATION_CODE, " +
                "LOCATION_DESCRIPTION, " +
                "LOCATION_ID from  ").append(viewName).append(" ");
        sql.append("where (LAST_UPDATE_DATE > :lastRan) ");

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("lastRan", lastRan);
        return  query.list();
    }

    private List<Object[]> getHostLocationCodeByID(SessionFactory sessionFactoryORA,
                                                   long lineShipToLocationId,
                                                   long headerShipToLocationID,
                                                   List<String> orgIds) {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("select LAST_UPDATE_DATE, " +
                " INVENTORY_ORGANIZATION_ID, " +
                " LOCATION_CODE, " +
                " LOCATION_DESCRIPTION, " +
                " LOCATION_ID from  TIPQA_LOCATION_CODE_V ");
        sql.append(" where (LOCATION_ID IN :LOCATION_IDS) ");
        sql.append(" AND INVENTORY_ORGANIZATION_ID IN :INVENTORY_ORGS ");
        sql.append(" ORDER BY LAST_UPDATE_DATE DESC ");

        Session session = sessionFactoryORA.openSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameterList("INVENTORY_ORGS", orgIds);
        Set<Long> locationIds = new HashSet<>(2);
        if(lineShipToLocationId > 0) {
            locationIds.add(lineShipToLocationId);
        }
        if(headerShipToLocationID > 0) {
            locationIds.add(headerShipToLocationID);
        }
        query.setParameterList("LOCATION_IDS", locationIds);

        return  query.list();
    }

    private Boolean processSubAgentShipmentLocation(AgentInfoDTO agentInfo, SessionFactory sessionFactoryORA,
                                                    OracleToQAOptions agentOptions, long logId) throws Exception {
        Boolean response = false;
        Date lastRan = null;
        SimpleDateFormat dateFormatter = new SimpleDateFormat("MM/dd/yyyy");  
        String startDateString = agentInfo.getInterfaceOptions().oracleToQAOptions.startDate;
        Date startDate = null;

        List<String> orgIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
        if(orgIds.isEmpty()){
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Shipment Location Subagent Error: 'Organization Code' is invalid");
            return false;
        }

        if (!("".equals(startDateString))) {
            startDate = dateFormatter.parse(startDateString);
        }
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "RECEIVER_LOCATION", interfaceTimeZoneId);
        lastRan = hostDateObj.getDateModified();
        if(!isNull(startDate) && startDate.compareTo(lastRan)>0) {
            lastRan = startDate;
        }

        String mainViewName = "TIPQA_LOCATION_CODE_V";

        Date hostRecordDate = null;
        Date currentDate = null;

        if(!isNull(sessionFactoryORA)) {
            List<AgentLogDTO> logs = new ArrayList<>();
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Sub Agent Shipment Location");
            Session session = null;
            try {
                session = sessionFactoryORA.openSession();
                boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                if (!mainViewPresent) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                       "Shipment Location Subagent Error: " + mainViewName + " not found");
                    return false;
                }


                currentDate = lastRan;
                List<Object[]> hostLocationCodes = getHostLocationCodes(session, mainViewName, lastRan);
                for(Object[] queryResult : hostLocationCodes) {

                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    StgLocationCodes stgLocationCodes = new StgLocationCodes();
                    hostRecordDate = (Date) queryResult[0];
                    String hostOrganization =  queryResult[1] == null ? null: queryResult[1].toString();
                    String locationCode = (String) queryResult[2];
                    String locationDesc = (String) queryResult[3];
                    BigDecimal locationId = (BigDecimal) queryResult[4];
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Shipment Location Record: locationCode: " + locationCode + "; locationId" + locationId, logs);

                    stgLocationCodes.setLocationCode(locationCode);
                    stgLocationCodes.setLocationCodeDesc(locationDesc);
                    stgLocationCodes.setLocationId(locationId.longValue());

                    stgLocationCodes.setrStatus("A");
                    stgLocationCodes.setTransType("A");
                    stgLocationCodes.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgLocationCodes.setHostLastImportDate(dateUtils.getDateTime());
                    stgLocationCodes.setHostLastModifiedDate(hostRecordDate);
                    stgLocationCodes.setHostOrganization(hostOrganization);
                    stgLocationCodes.setHostMrpType(agentInfo.getMrpType());
                    stgLocationCodes.setAppliesToRi("T");

                    response = stgLocationCodesDAO.saveLocationCodes(stgLocationCodes,true,logId, agentInfo, logs);
                    if(hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                agentLog.pushAgentLog(logs, true);
                if (session != null) {
                    session.close();
                }
            }

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Sub agent Shipment Location");
        }
        return  response;
    }

    private Boolean processSubAgentReceiver(AgentInfoDTO agentInfo, SessionFactory sessionFactoryORA,
                                            OracleToQAOptions agentOptions, long logId, Boolean isSalesOrder) throws Exception {
        Boolean response = false;
        Date lastRan = null;
        SimpleDateFormat dateFormatter = new SimpleDateFormat("MM/dd/yyyy");
        String startDateString = agentInfo.getInterfaceOptions().oracleToQAOptions.startDate;
        Date startDate = null;
        if (!("".equals(startDateString))) {
            startDate = dateFormatter.parse(startDateString);
        }
        String tableName = null;
        String viewName = null;
        String subAgentName = null;
        int salesOrderIndex = 0;
        List<AgentLogDTO> logs = new ArrayList<>();
        if(isSalesOrder) {
            tableName = "INTERNAL_RECEIVER";
            viewName = "TIPQA_INTERNAL_RECEIVER_V";
            subAgentName = "Internal Receiver";
        } else {
            tableName = "RECEIVER" ;
            viewName = "TIPQA_RECEIVER_V";
            subAgentName = "Receiver";
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Sub Agent " + subAgentName);
        String mainViewName = viewName;
        Date baseDate = dateUtils.getDateForMissingGHostTableDate();
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), tableName, interfaceTimeZoneId);
        lastRan = hostDateObj.getDateModified();
        if(!isNull(startDate) && startDate.compareTo(lastRan)>0) {
            lastRan = startDate;
        }
        if(lastRan.compareTo(baseDate)==0) {
            lastRan = dateUtils.getCurrentUTCDate();
        }

        Date hostRecordDate = null;
        Date currentDate = null;
        Map<String, String> orgIdCodeMap = getOrganizationIdsWithOrgCodes(sessionFactoryORA, agentOptions.organizationID.split(";"));
        if(!isNull(sessionFactoryORA)) {
            try {

                boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                if (!mainViewPresent) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                       "Receiver Subagent Error: " + mainViewName + " not found");
                    return false;
                }
                String categoryViewName = "TIPQA_CATEGORIES_V";
                boolean categoryViewPresent = isViewPresent(sessionFactoryORA, categoryViewName, agentInfo);
                if (!categoryViewPresent) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Receiver Subagent Error: Category view " + categoryViewName + " not found");
                    return false;
                }

                String projectViewName = "TIPQA_RI_PROJECT_V";
                boolean projetViewPresent = isViewPresent(sessionFactoryORA, projectViewName, agentInfo);
                if(!projetViewPresent) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Receiver Subagent Error: Project view " + projectViewName + " not found");
                    return false;
                }

//                String poDistributionViewName = "TIPQA_PO_DISTRIBUTIONS_V";
//                boolean poDistributionViewPresent = isViewPresent(sessionFactoryORA, poDistributionViewName, agentInfo);
//                if(!poDistributionViewPresent) {
//                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
//                            "Receiver Subagent Error: Po Distribution  view " + poDistributionViewName + " not found");
//                    return false;
//                }

                String rcvDistributionViewName = "TIPQA_RECEIVER_DIST_V";
                boolean rcvDistributionViewPresent = isViewPresent(sessionFactoryORA, rcvDistributionViewName, agentInfo);
                if(!rcvDistributionViewPresent) {
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Receiver Subagent Error: Receiver Distribution  view " + rcvDistributionViewName + " not found");
                    return false;
                }

                List<String> orgIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                if(orgIds.isEmpty()){
                    agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                       "Receiver Subagent Error: 'Organization Code' is invalid");
                    return false;
                }
                List<Object[]> hostReceivers = getHostReceiver(sessionFactoryORA, viewName, orgIds, lastRan);
                currentDate = lastRan;
                for(Object[] queryResult : hostReceivers) {
                    if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                        break;
                    }
                    StgReceiver stgReceiver = new StgReceiver();
                    stgReceiver.setrStatus("A");

                    //hostRecordDate = (Date) queryResult[0];
                    List<Date> hostRecordDateList = new ArrayList<>();
                    hostRecordDateList.add((Date) queryResult[0]);
                    if(!isSalesOrder) {
                        BigDecimal releaseNum = (BigDecimal) queryResult[6];
                        BigDecimal lineNumber = (BigDecimal) queryResult[4];
                        stgReceiver.setReleaseNum(isNull(releaseNum) ? null : releaseNum.longValue());
                        stgReceiver.setWarehouse((String) queryResult[26]);
                        BigDecimal shipmentNum = (BigDecimal) queryResult[5];
                        stgReceiver.setShipmentNum(isNull(shipmentNum) ? null : shipmentNum.longValue());
                        stgReceiver.setPoNumber((String) queryResult[3]);
                        stgReceiver.setLineNumber(isNull(lineNumber) ? null : lineNumber.longValue());
                        stgReceiver.setInspOrigin("R");
                        hostRecordDateList.add((Date) queryResult[10]);
                    } else {
                        stgReceiver.setReleaseNum( Long.parseLong(queryResult[5].toString()));
                        BigDecimal orderNumber = (BigDecimal) queryResult[3];
                        BigDecimal lineNumber = (BigDecimal) queryResult[4];
                        stgReceiver.setPoNumber(orderNumber.toString());
                        stgReceiver.setLineNumber(lineNumber.longValue());
                        stgReceiver.setInspOrigin("I");
                        stgReceiver.setStepOrder(BigDecimal.ZERO.longValue());
                        hostRecordDateList.add((Date) queryResult[9]);
                    }

                    hostRecordDate = dateUtils.getGreatestDate(hostRecordDateList);

                    stgReceiver.setReceiptNum((String) queryResult[1]);
                    String receiverNum = (String) queryResult[2];

                    if(isSalesOrder) {
                        salesOrderIndex = 1;
                    } else {
                        salesOrderIndex = 0;
                    }
                    BigDecimal parentTransactionId = (BigDecimal) queryResult[9-salesOrderIndex];
                    stgReceiver.setParentTransactionId(isNull(parentTransactionId) ? null :  parentTransactionId.toString());

                    BigDecimal hostOrderNumber = (BigDecimal) queryResult[8 - salesOrderIndex];
                    stgReceiver.setHostOrderNumber(isNull(hostOrderNumber) ? null : hostOrderNumber.toString());
                    stgReceiver.setInspectionStatusCode((String) queryResult[13 - salesOrderIndex] );

                    String hostOrganizationID =  queryResult[12 - salesOrderIndex].toString();
                    String wareHouse = stgReceiver.getWarehouse();
                    if(StringHelper.isNullorEmpty(wareHouse)) {
                        wareHouse = orgIdCodeMap.get(hostOrganizationID);
                        if (StringHelper.isNullorEmpty(wareHouse)) {
                            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, "Sub Agent Receiver Record Warning : Warehouse not found for the Receipt Number: " + stgReceiver.getReceiptNum() + "; Receiver Number: " + stgReceiver.getReceiverNum(), logs);
                        }
                    }
                    String orgCode = orgIdCodeMap.get(hostOrganizationID);
                    if( !isNull(agentOptions.prefixReceiver) && agentOptions.prefixReceiver && !isNull(orgCode)) {
                        receiverNum = orgCode + "-" + receiverNum;
                    }
                    stgReceiver.setReceiverNum(receiverNum);
                    stgReceiver.setHostOrganization(orgCode);
                    stgReceiver.setWarehouse(wareHouse);
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Sub Agent Receiver Record: Receipt Number: " + stgReceiver.getReceiptNum() + "; Receiver Number: " + stgReceiver.getReceiverNum(), logs);
                    String location = null;
                    String transactionType = (String) queryResult[11-salesOrderIndex];
                    if("RECEIVE".equals(transactionType)) {
                        BigDecimal lineShipToLocationId = (BigDecimal) queryResult[15-salesOrderIndex];
                        StgLocationCodes stgLocationCodes = stgLocationCodesDAO.getLocationById(lineShipToLocationId.longValue(), agentInfo.getBusinessUnit());
                        if(isNull(stgLocationCodes)) {
                            BigDecimal headerShipToLocationId = (BigDecimal) queryResult[14-salesOrderIndex];
                            stgLocationCodes = stgLocationCodesDAO.getLocationById(headerShipToLocationId.longValue(), agentInfo.getBusinessUnit());
                            if(!isNull(stgLocationCodes)) {
                                location = stgLocationCodes.getLocationCode();
                            } else {
                                List<Object[]> locationCodesByIdList = getHostLocationCodeByID(
                                        sessionFactoryORA, lineShipToLocationId.longValue(), headerShipToLocationId.longValue(), orgIds);
                                if(locationCodesByIdList != null && locationCodesByIdList.size() > 0) {
                                    Object[] LocationCodeRecord = locationCodesByIdList.get(0);
                                    location = LocationCodeRecord[2] != null ? (String)LocationCodeRecord[2] : null;
                                }
                            }
                        } else{
                            location = stgLocationCodes.getLocationCode();
                        }
                    }
                    stgReceiver.setLocation(location);
                    String partNumber = (String) queryResult[19-salesOrderIndex];
                    BigDecimal lotQty = (BigDecimal) queryResult[7-salesOrderIndex];

                    if(isNull(partNumber) && BigDecimal.ZERO.compareTo(lotQty) == -1) {
                        partNumber = agentOptions.substitutePartNumber;
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING,
                                "Receiver came with NULL Part Number, replaced with "+ partNumber, logs);
                    }
                    stgReceiver.setPartNumber(partNumber);

                    String commRefNum = null;
                    if("RECEIVE".equals(transactionType) && categoryViewPresent ) {
                        BigDecimal categoryId = (BigDecimal) queryResult[18-salesOrderIndex];
                        commRefNum = getCommRefNumForReceiver(sessionFactoryORA, categoryId);
                    }

                    stgReceiver.setCommRefNum(commRefNum);
                    BigDecimal partBuyer = (BigDecimal) queryResult[16 - salesOrderIndex];
                    stgReceiver.setPartBuyer(isNull(partBuyer) ? null : partBuyer.toString());
                    stgReceiver.setPartRevision((String) queryResult[20 - salesOrderIndex]);

                    String customerNumber = null;
                    String wdsProject = null;
                    if("RECEIVE".equals(transactionType)) {
                        customerNumber = getCustomerForReceiver(sessionFactoryORA, hostOrderNumber, projectViewName);
                        wdsProject = getWdsProjectForReceiver(sessionFactoryORA, stgReceiver.getReceiptNum(), orgIds, isSalesOrder);
                    }

                    stgReceiver.setDateRec((Date) queryResult[10-salesOrderIndex]);
                    stgReceiver.setTransactionType((String) queryResult[11-salesOrderIndex]);
                    if(isSalesOrder) {
                        salesOrderIndex = 2;
                    }

                    stgReceiver.setPurchPrice((BigDecimal)queryResult[23 - salesOrderIndex]);
                    stgReceiver.setInspRequired((String)queryResult[22 - salesOrderIndex]);

                    stgReceiver.setProject(wdsProject);
                    stgReceiver.setCustomerNumber(customerNumber);
                    if(isSalesOrder) {
                        BigDecimal supplier = (BigDecimal) queryResult[22];
                        stgReceiver.setSupplier(isNull(supplier) ? null : supplier.toString());
                    } else{
                        stgReceiver.setSupplier((String)queryResult[24]);
                    }


                    stgReceiver.setSiteCode((String) queryResult[25-salesOrderIndex]);
                    stgReceiver.setLotQty(lotQty);

                    if(!isSalesOrder) {
                        stgReceiver.setWorkOrder((String) queryResult[30]);
                        stgReceiver.setStepOrderDesc((String) queryResult[32]);
                        stgReceiver.setLotNumber((String) queryResult[21] );
                    }
                    stgReceiver.setStepOrder(BigDecimal.ONE.longValue());

                    stgReceiver.setBusinessUnit(agentInfo.getBusinessUnit());
                    stgReceiver.setHostLastImportDate(dateUtils.getDateTime());
                    stgReceiver.setHostLastModifiedDate(hostRecordDate);
//                    stgReceiver.setHostOrganization(hostOrganizationID);
                    stgReceiver.setHostMrpType(agentInfo.getMrpType());
                    stgReceiver.setAttachmentGrp(0);
                    stgReceiver.setAttachmentOnlyUpdate("F");
                    stgReceiver.setTransType("A");

                    if(EnumTypes.RECEIVER_TRANSACTION_TYPE.RETURN_TO_RECEIVING.getValue().equals(stgReceiver.getTransactionType())) {
                        populateProjectTaskIdFormReceiver(sessionFactoryORA, stgReceiver);
                    }

                    response = stgReceiverDAO.saveReceiver(stgReceiver,true,logId, agentInfo, logs);
                    if(hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                    if("RECEIVE".equals(transactionType)) {
                        processSubAgentSerialNum(stgReceiver, agentInfo, sessionFactoryORA, agentOptions, logId, isSalesOrder, logs);
                        if( !isNull(agentOptions.activateReceiverDistributions) && agentOptions.activateReceiverDistributions && rcvDistributionViewPresent) {
                            processSubAgentPoDistribution(stgReceiver, agentInfo, sessionFactoryORA, logId, logs, rcvDistributionViewName);
                        }
                    }
                    if(hostRecordDate.after(currentDate)) {
                        currentDate = hostRecordDate;
                    }
                }
            } finally {
                agentLog.pushAgentLog(logs, true);
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
            }
        }
        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Sub Agent "+ subAgentName);
        return  response;
    }

    private void populateProjectTaskIdFormReceiver(SessionFactory sessionFactoryORA, StgReceiver stgReceiver) throws Exception {
        Object[] hostTransactionRecord = getHostPoTransactionRecord(sessionFactoryORA,stgReceiver.getParentTransactionId());
        if(hostTransactionRecord == null) {
            stgReceiver.setrStatus("C");
            return;
        }
//        String hostOrderNumber = hostTransactionRecord[1] == null ? null : ((BigDecimal) hostTransactionRecord[1]).toString();
        Long projectId = hostTransactionRecord[2] == null ? null :((BigDecimal) hostTransactionRecord[2]).longValue();
        Long taskId =  hostTransactionRecord[3] == null ? null : ((BigDecimal) hostTransactionRecord[3]).longValue();

        //stgReceiver.setHostOrderNumber(hostOrderNumber);
        stgReceiver.setTaskId(taskId);
        stgReceiver.setProjectId(projectId);

    }

    private Object[] getHostPoTransactionRecord(SessionFactory sessionFactoryORA, String parentTransactionId) throws Exception {
        Session session = null;
        try {
            session = sessionFactoryORA.openSession();
            StringBuilder sql = new StringBuilder(1024);
            sql.append("select TRANSACTION_ID, PARENT_TRANSACTION_ID, PROJECT_ID, TASK_ID " +
                    " from APPS.RCV_TRANSACTIONS " +
                    " where TRANSACTION_ID = :parentTransactionId ");
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.setParameter("parentTransactionId", parentTransactionId);
            List<Object[]> hostRecords = query.list();
            if (hostRecords != null && !hostRecords.isEmpty()) {
                return hostRecords.get(0);
            }
        } finally {
            if(session != null) {
                session.close();
            }
        }

        return  null;
    }

    private String getReceiverViewColums(String viewName) {
        StringBuilder viewColumns = new StringBuilder(1024);
        if("TIPQA_RECEIVER_V".equals(viewName)) {
            viewColumns.append(" LAST_UPDATE_DATE, ");
            viewColumns.append(" RECEIPT_NUM, ");
            viewColumns.append(" RECEIVER_NUM, ");
            viewColumns.append(" ORDER_NUMBER, ");
            viewColumns.append(" ORDER_LINE, ");
            viewColumns.append(" SHIPMENT_NUM, ");
            viewColumns.append(" RELEASE_NUM, ");
            viewColumns.append(" LOT_QTY, ");
            viewColumns.append(" HOST_ORDER_NUMBER, ");
            viewColumns.append(" PARENT_TRANSACTION_ID, ");
            viewColumns.append(" DATE_REC, ");
            viewColumns.append(" TRANSACTION_TYPE, ");
            viewColumns.append(" ORGANIZATION_ID, ");
            viewColumns.append(" INSPECTION_STATUS_CODE, ");
            viewColumns.append(" HEADER_SHIP_TO_LOCATION_ID, ");
            viewColumns.append(" LINE_SHIP_TO_LOCATION_ID, ");
            viewColumns.append(" PART_BUYER, ");
            viewColumns.append(" ITEM_ID, ");
            viewColumns.append(" CATEGORY_ID, ");
            viewColumns.append(" PART_NUMBER, ");
            viewColumns.append(" PART_REVISION, ");
            viewColumns.append(" LOT_NUMBER, ");
            viewColumns.append(" INSP_REQUIRED, ");
            viewColumns.append(" PURCH_PRICE, ");
            viewColumns.append(" SUPPLIER, ");
            viewColumns.append(" SITE_CODE, ");
            viewColumns.append(" WAREHOUSE, ");
            viewColumns.append(" PO_HEADER_ID, ");
            viewColumns.append(" PO_LINE_ID, ");
            viewColumns.append(" PO_LINE_LOCATION_ID, ");
            viewColumns.append(" WORK_ORDER, ");
            viewColumns.append(" STEP_ORDER, ");
            viewColumns.append(" STEP_ORDER_DESC ");
        } else if("TIPQA_INTERNAL_RECEIVER_V".equals(viewName)) {
            viewColumns.append(" LAST_UPDATE_DATE, ");
            viewColumns.append(" RECEIPT_NUM, ");
            viewColumns.append(" RECEIVER_NUM, ");
            viewColumns.append(" ORDER_NUMBER, ");
            viewColumns.append(" ORDER_LINE, ");
            viewColumns.append(" REQUISITION_NUM, ");
            viewColumns.append(" LOT_QTY, ");
            viewColumns.append(" HOST_ORDER_NUMBER, ");
            viewColumns.append(" PARENT_TRANSACTION_ID, ");
            viewColumns.append(" DATE_REC, ");
            viewColumns.append(" TRANSACTION_TYPE, ");
            viewColumns.append(" ORGANIZATION_ID, ");
            viewColumns.append(" INSPECTION_STATUS_CODE, ");
            viewColumns.append(" HEADER_SHIP_TO_LOCATION_ID, ");
            viewColumns.append(" LINE_SHIP_TO_LOCATION_ID, ");
            viewColumns.append(" PART_BUYER, ");
            viewColumns.append(" ITEM_ID, ");
            viewColumns.append(" CATEGORY_ID, ");
            viewColumns.append(" PART_NUMBER, ");
            viewColumns.append(" PART_REVISION, ");
            viewColumns.append(" INSP_REQUIRED, ");
            viewColumns.append(" PURCH_PRICE, ");
            viewColumns.append(" SUPPLIER, ");
            viewColumns.append(" SITE_CODE, ");
            viewColumns.append(" LOCATION_CODE, ");
            viewColumns.append(" SO_HEADER_ID, ");
            viewColumns.append(" REQUISITION_HEADER_ID, ");
            viewColumns.append(" REQUISITION_LINE_ID ");
        }
        return viewColumns.toString();
    }

    private List<Object[]> getHostReceiver(SessionFactory sessionFactoryORA, String viewName, List<String> orgIds, Date lastRan) {
        StringBuilder sql = new StringBuilder(1024);
        String columns = getReceiverViewColums(viewName);
        sql.append("SELECT ").append(columns).append(" FROM ");
        sql.append(viewName);
        sql.append(" where ORGANIZATION_ID in :ORG_IDS ");
        sql.append("and (LAST_UPDATE_DATE > :lastRan) ");

        Session session = null;
        List<Object[]> hostReceivers = new ArrayList<>();
        try {
            session = sessionFactoryORA.openSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.setParameterList("ORG_IDS", orgIds);
            query.setParameter("lastRan", lastRan);
            hostReceivers = query.list();
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return hostReceivers;
    }

    private String getCommRefNumForReceiver(SessionFactory sessionFactoryORA, BigDecimal categoryId) {
        String commRefNum = null;
        Session session = null;
        try {
            String commRefSql = "select CATEGORY from TIPQA_CATEGORIES_V where CATEGORY_ID = :CATEGORY_ID";
            session = sessionFactoryORA.openSession();
            SQLQuery commRefquery = session.createSQLQuery(commRefSql.toString());

            commRefquery.setParameter("CATEGORY_ID", categoryId.longValue());
            List<Object> queryCategory = commRefquery.list();
            if (queryCategory.size() > 0) {
                commRefNum = (String) queryCategory.get(0);
            }

        } finally {
            if (session != null) {
                session.close();
            }
        }
        return commRefNum;
    }

    private String getCustomerForReceiver(SessionFactory sessionFactoryORA, BigDecimal hostOrderNumber, String projectViewName) {
        String customerNumber = null;
        Session session = null;
                try {
            StringBuilder customerSql = new StringBuilder(1024);
            customerSql.append("select PROJECT_ID as projId, CUSTOMER_NUMBER as custNum, TASK_ID as taskId, ");
            customerSql.append("(select count(distinct PROJECT_ID) from ")
                    .append(projectViewName)
                    .append(" where TRANSACTION_ID = tpv.Transaction_id) as ProjCount ");
            customerSql.append("from ").append(projectViewName).append("  tpv where TRANSACTION_ID = :hostOrderNumber");
            session = sessionFactoryORA.openSession();
            SQLQuery customerQuery = session.createSQLQuery(customerSql.toString());
            customerQuery.setParameter("hostOrderNumber", hostOrderNumber.longValue());
            List<Object[]> customerQueryResilt = customerQuery.list();
            if(customerQueryResilt.size() > 0) {
                Object[] result = customerQueryResilt.get(0);
                customerNumber = (String) result[1];
            }

        } finally {
            if (session != null) {
                session.close();
            }
        }
        return customerNumber;
    }

    private String getWdsProjectForReceiver(SessionFactory sessionFactoryORA, String receiptNum, List<String> orgIds, boolean isSalesOrder) {
        Session session = null;
        String wdsProject = null;
        try {
            session = sessionFactoryORA.openSession();

            StringBuilder projectSql = new StringBuilder(1024);
            projectSql.append("SELECT DISTINCT PROJECT FROM  ");
            projectSql.append("TIPQA_RECEIVER_V R JOIN TIPQA_PO_DISTRIBUTIONS_V P ");
            projectSql.append("ON R.ORDER_LINE = P.PO_LINE ");
            projectSql.append(" AND R.ORDER_NUMBER = P.PO_NUMBER ");
            projectSql.append(" AND R.SHIPMENT_NUM = P.SHIPMENT_NUM ");
            projectSql.append(" AND R.RELEASE_NUM = P.RELEASE_NUM ");
            projectSql.append(" AND R.RECEIPT_NUM  = :receiptNum ");
            projectSql.append(" AND R.ORGANIZATION_ID IN :orgIds ");
            SQLQuery projectQuery = session.createSQLQuery(projectSql.toString());
            projectQuery.setParameter("receiptNum", receiptNum);
            projectQuery.setParameterList("orgIds", orgIds);
            List<String> projectQueryResult = projectQuery.list();

            if (projectQueryResult.size() > 1 && !isSalesOrder) {
                wdsProject = "MULTIPLE";
            } else if (!projectQueryResult.isEmpty()) {
                wdsProject = projectQueryResult.get(0);
            }
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return wdsProject;
    }

    private String getSerialNumberViewColums(String viewName) {
        StringBuilder viewColumns = new StringBuilder(1024);
        if("TIPQA_INTERNAL_RCVR_TRANSACT_V".equals(viewName)) {
            viewColumns.append(" RECEIPT_NUM, ");
            viewColumns.append(" TRANSACTION_TYPE, ");
            viewColumns.append(" ORGANIZATION_CODE, ");
            viewColumns.append(" HOST_ORDER_NUMBER, ");
            viewColumns.append(" LAST_UPDATE_DATE, ");
            viewColumns.append(" SHIPMENT_LINE_ID, ");
            viewColumns.append(" LOT_NUM, ");
            viewColumns.append(" SERIAL_NUM, ");
            viewColumns.append(" VENDOR_LOT_NUM ");
        } else if("TIPQA_RECEIVER_TRANSACT_V".equals(viewName)) {
            viewColumns.append(" LAST_UPDATE_DATE, ");
            viewColumns.append(" RECEIPT_NUM, ");
            viewColumns.append(" ORGANIZATION_ID, ");
            viewColumns.append(" HOST_ORDER_NUMBER, ");
            viewColumns.append(" LOT_NUM, ");
            viewColumns.append(" SERIAL_NUM, ");
            viewColumns.append(" VENDOR_LOT_NUM, ");
            viewColumns.append(" VENDOR_SERIAL_NUM ");
        }
        return viewColumns.toString();
    }

    private List<Object []> getHostSerialQueryResult(Session session, String viewName, boolean isSalesOrder,
                                              String hostOrderNumber, String hostOrganization, List<String> orgIds) {
        String serialNumberViewColums = getSerialNumberViewColums(viewName);
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT ").append(serialNumberViewColums).append(" FROM ").append(viewName);
        sql.append(" where HOST_ORDER_NUMBER = :hostOrderNumber ");
        if(isSalesOrder){
            sql.append(" and ORGANIZATION_CODE = :hostOrganization ");
        }else{
            sql.append(" AND ORGANIZATION_ID IN :orgIds ");
        }

        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("hostOrderNumber", Long.valueOf(hostOrderNumber));
        if(isSalesOrder){
            query.setParameter("hostOrganization", hostOrganization);
        }else{
            query.setParameterList("orgIds", orgIds);
        }
        return  query.list();
    }


    private void processSubAgentSerialNum(StgReceiver receiver,AgentInfoDTO agentInfo, SessionFactory sessionFactoryORA,
                                          OracleToQAOptions agentOptions, long logId, Boolean isSalesOrder, List<AgentLogDTO> logs) throws Exception {
        String viewName = null;
        if(isSalesOrder) {
            viewName = "TIPQA_INTERNAL_RCVR_TRANSACT_V";
        } else {
            viewName = "TIPQA_RECEIVER_TRANSACT_V";
        }
        Session session = null;
        try {
            String mainViewName = viewName;
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Sub Agent Serial Number", logs);
            List<String> orgIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
            if(orgIds.isEmpty()){
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Process SubAgent Serial Number filter 'Organization Code' is invalid", logs);
                return;
            }
        

            boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
            if (!mainViewPresent) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                   "SerialNum Subagent Error: " + mainViewName + " not found", logs);
                return;
            }
            session = sessionFactoryORA.openSession();

            List<TipqaHostSerialNumberDTO>hostSerialNumbers = getHostSerialNumbers(session, viewName, isSalesOrder, receiver, orgIds);

            if (!isNull(agentOptions.activateRISerials) && agentOptions.activateRISerials) {
                for (TipqaHostSerialNumberDTO hostSerialInfo : hostSerialNumbers) {
                    StgSerialNum serialNum = new StgSerialNum();
                    serialNum.setReceiverNum(receiver.getReceiverNum());
                    serialNum.setSerialNumber(hostSerialInfo.getSerialNumber());
                    serialNum.setQuantity(BigDecimal.ONE);
                    if ("T".equals(receiver.getInspRequired())) {
                       serialNum.setAction("O");
                    } else{
                        serialNum.setAction("A");
                    }
                    serialNum.setLotCode(hostSerialInfo.getLotNum());
                    serialNum.setHostOrderNumber(hostSerialInfo.getHostOrderNumber());
                    serialNum.setHostLastImportDate(hostSerialInfo.getHostlastImportDate());
                    serialNum.setHostOrganization(receiver.getHostOrganization());
                    serialNum.setHostMrpType(receiver.getHostMrpType());
                    serialNum.setrStatus("A");
                    serialNum.setTransType("A");
                    serialNum.setBusinessUnit(agentInfo.getBusinessUnit());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Serial Number Record: Receiver Number: " + serialNum.getReceiverNum() + "; Serial Number: " + hostSerialInfo.getSerialNumber() , logs);
                    stgSerialNumDAO.saveSerialNum(serialNum, true, logId, agentInfo, logs);
                }
            }
            if(((!isNull(agentOptions.activateRISerials) && !agentOptions.activateRISerials ) || hostSerialNumbers.size() == 0)
                    && !StringHelper.isNullorEmpty(receiver.getLotNumber())) {
                StgSerialNum serialNum = new StgSerialNum();
                serialNum.setReceiverNum(receiver.getReceiverNum());
                serialNum.setQuantity(receiver.getLotQty() == null ? BigDecimal.ONE : receiver.getLotQty());
                serialNum.setHostLastImportDate(receiver.getHostLastImportDate());
                serialNum.setHostOrganization(receiver.getHostOrganization());
                serialNum.setHostMrpType(receiver.getHostMrpType());
                serialNum.setrStatus("A");
                serialNum.setTransType("A");
                serialNum.setBusinessUnit(agentInfo.getBusinessUnit());
                serialNum.setLotCode(receiver.getLotNumber());
                if ("T".equals(receiver.getInspRequired())) {
                    serialNum.setAction("O");
                } else{
                    serialNum.setAction("A");
                }
                serialNum.setHostOrderNumber(receiver.getHostOrderNumber());
                stgSerialNumDAO.saveSerialNum(serialNum, true, logId, agentInfo, logs);
            }
        }catch (Exception e) {
            logger.error("InterfaceOracleToTipQaDAO.processSubAgentSerialNum Exception[4504] ", e);
            throw  e;
        }finally {
            if (session != null) {
                session.close();
            }
        }
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Sub Agent Serial Number", logs);
        return;
    }

    private List<TipqaHostSerialNumberDTO> getHostSerialNumbers(Session session, String viewName, boolean isSalesOrder,
                                                                StgReceiver receiver, List<String> orgIds) {
        List<TipqaHostSerialNumberDTO> hostSerialNumberDTOS = new ArrayList<>();
        List<Object []> hostSerialQueryResult = getHostSerialQueryResult(session, viewName, isSalesOrder, receiver.getHostOrderNumber(),
                receiver.getHostOrganization(), orgIds);

        for (Object[] queryResult : hostSerialQueryResult) {
            TipqaHostSerialNumberDTO hostSerialInfo = null;
            if(isSalesOrder) {
                hostSerialInfo = new TipqaInternalRcvrTransactDTO(queryResult);
            } else{
                hostSerialInfo = new TipqaRcvrTransactDTO(queryResult);
            }

            hostSerialInfo.setHostOrderNumber(queryResult[3].toString());
            if (isNull(hostSerialInfo.getLotNum())) {
                hostSerialInfo.setLotNum(receiver.getLotNumber());
            }

            if(hostSerialInfo.isValidTransactInfo()){
                hostSerialNumberDTOS.add(hostSerialInfo);
            }
        }
        return hostSerialNumberDTOS;
    }

    private void processSubAgentPoDistribution(StgReceiver receiver,AgentInfoDTO agentInfo, SessionFactory sessionFactoryORA,
                                                long logId,  List<AgentLogDTO> logs, String viewName) throws Exception {
        Session session = null;
        try {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Sub Agent PO Distribution", logs);
            StringBuilder sql = new StringBuilder(1024);

            sql.append("select LAST_UPDATE_DATE, ORGANIZATION_ID, HOST_ORDER_NUMBER, RECEIPT_NUM, ");
            sql.append("RECEIVER_NUM, ORDER_NUMBER, RELEASE_NUM, ORDER_LINE,");
            sql.append("SHIPMENT_NUM, PO_DISTRIBUTION_ID, PROJECT_ID, TASK_ID,");
            sql.append("PROJECT, DISTRIBUTION_QTY, QUANTITY_DELIVERED ");
            sql.append("from ").append(viewName);
            sql.append(" where HOST_ORDER_NUMBER = :hostOrderNumber ");


            session = sessionFactoryORA.openSession();
            SQLQuery query = session.createSQLQuery(sql.toString());
            query.setParameter("hostOrderNumber", receiver.getHostOrderNumber());
            List<Object[]> hostPoDistributions = query.list();
            for(Object[] queryResult : hostPoDistributions) {
                StgPoDistributions stgPoDistribution = new StgPoDistributions();
                stgPoDistribution.setBusinessUnit(agentInfo.getBusinessUnit());
                Date hostRecordDate = (Date) queryResult[0];
                stgPoDistribution.setHostLastModifiedDate(hostRecordDate);
                BigDecimal hostOrganization = (BigDecimal) queryResult[1];
                stgPoDistribution.setHostOrganization(hostOrganization.toString());
                BigDecimal poDistributionId = (BigDecimal) queryResult[9];
                stgPoDistribution.setPoDistributionId(poDistributionId.longValue()); // required
                Number poLine = ((Number) queryResult[7]);
                stgPoDistribution.setPoLine( isNull(poLine) ? null :  poLine.longValue());
                stgPoDistribution.setPoNumber((String) queryResult[5]);
                String projectStr = (String)queryResult[12];

                stgPoDistribution.setProject(StringHelper.isNullorEmpty(projectStr) ? String.valueOf(0):projectStr);

                Number numberValue = ((Number) queryResult[10]);
                stgPoDistribution.setProjectId(isNull(numberValue) ? 0L : numberValue.longValue());
                BigDecimal quantityOrdered = (BigDecimal) queryResult[13];
                stgPoDistribution.setQuantityOrdered(quantityOrdered);
                stgPoDistribution.setrStatus("A");
                stgPoDistribution.setTransType("A");
                stgPoDistribution.setReceiverNum(receiver.getReceiverNum());
                stgPoDistribution.setHostLastImportDate(dateUtils.getCurrentUTCDate());
                numberValue = ((Number) queryResult[11]);
                stgPoDistribution.setTaskId(isNull(numberValue) ? 0L : numberValue.longValue());

                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "PO Distribution Record: " + poDistributionId , logs);
                stgPoDistributionsDAO.savePoDistributions(stgPoDistribution, true, logId,agentInfo, logs);
            }
        }catch (Exception e) {
            logger.error("InterfaceOracleToTipQaDAO.processSubAgentPoDistribution Exception[4572] ", e);
            throw e;
        }
        finally {
            if (session != null) {
                session.close();
            }
        }
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Sub Agent PO Distribution", logs);
    }

    public Boolean processAgentInventory(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = processInventoryTransaction(interfaceAgentLogDTO);
        //response = processLotTransaction(agentInfo,logId) && response;
        return response;
    }

    public Boolean processSnTransaction(AgentInfoDTO agentInfo, long logId) throws Exception {
        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Sn Transactions");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            if(isNull(agentOptions.subInventories) || agentOptions.subInventories.isEmpty() ) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Sn Transaction Filter 'Sub Inventory' is empty");
                return false;
            }
            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "SN_TRANSACTION", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();

            StringBuilder sql = new StringBuilder(1024);
            String mainViewName =  "TIPQA_SN_TRANSACTIONS_V";
            sql.append("SELECT " +
                    "LAST_UPDATE_DATE, " +
                    "ORGANIZATION_ID, " +
                    "WAREHOUSE, " +
                    "PART_NUMBER, " +
                    "UNIT_OF_MEASURE, " +
                    "INVENTORY_ITEM_ID, " +
                    "PART_DESCRIPTION, " +
                    "PART_REVISION, " +
                    "SUBINVENTORY_CODE, " +
                    "LOCATOR_ID, " +
                    "LOCATION_DESCRIPTION, " +
                    "\"ROW\", " +
                    "RACK, " +
                    "BIN, " +
                    "PROJECT_ID, " +
                    "TASK_ID, " +
                    "DELIMITER, " +
                    "\"LOCATOR\", " +
                    "SERIAL_NUMBER, " +
                    "LOT_NUMBER, " +
                    "EXPIRATION_DATE, " +
                    "CURRENT_STATUS, " +
                    "CURRENT_STATUS_DESC, " +
                    "PLANNING_GROUP, " +
                    "TRANSACTION_QUANTITY " +
                    "FROM ");
            sql.append(mainViewName);
            sql.append(" WHERE ");
            sql.append(" SUBINVENTORY_CODE IN :SUBINVETORIES ");
            sql.append(" AND ORGANIZATION_ID IN :ORGIDS ");
            sql.append(" and (LAST_UPDATE_DATE > :lastRan)");

            Date hostRecordDate = null;
            Date currentDate = null;
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if(!isNull(sessionFactoryORA)) {
                Session sessionORA = null;
                try {

                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Inventory agent Error: " + mainViewName + " not found");
                        return false;
                    }
                    sessionORA= sessionFactoryORA.openSession();
                    SQLQuery query = sessionORA.createSQLQuery(sql.toString());
                    query.setParameterList("SUBINVETORIES", agentOptions.subInventories.split(";"));
                    List<String> organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    if (organizationIds.isEmpty()) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "SnTransaction agent Error: 'Organization ID' is null ");
                        return false;
                    }
                    query.setParameterList("ORGIDS",organizationIds);
                    query.setParameter("lastRan", lastRan);
                    currentDate = lastRan;
                    List<Object[]> hostSnTransactions = query.list();
                    for(Object[] queryResult : hostSnTransactions) {

                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }

                        String logMessage = String.format("SN Transaction Record: Part Number: %s, Quantity: %s, " +
                                "Serial Number : %s, Lot Expiration Date: %s, Warehouse: %s, " +
                                "Subinventory: %s",String.valueOf(queryResult[3]), String.valueOf(queryResult[24]),String.valueOf(queryResult[18]),
                                String.valueOf(queryResult[20]), String.valueOf(queryResult[2]), String.valueOf(queryResult[8]));
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, logMessage , logs);

                        int index = 0;
                        hostRecordDate = (Date) queryResult[index++];
                        StgSnTransactions snTransactions = new StgSnTransactions();
                        snTransactions.setHostLastModifiedDate(hostRecordDate);
                        BigDecimal hostOrganization = (BigDecimal) queryResult[index++];
                        snTransactions.setHostOrganization(hostOrganization.toString());
                        snTransactions.setWarehouse((String) queryResult[index++]);
                        snTransactions.setPartNumber((String) queryResult[index++]);
                        snTransactions.setUnitOfMeasure((String) queryResult[index++]);
                        index++;
                        snTransactions.setPartDesc((String) queryResult[index]);
                        snTransactions.setPartDesc2((String) queryResult[index++]);
                        snTransactions.setPartRevision((String) queryResult[index++]);
                        snTransactions.setSubinventory((String) queryResult[index++]);
                        BigDecimal locatorId = (BigDecimal) queryResult[index++];
                        snTransactions.setLocatorId(isNull(locatorId) ? null : locatorId.longValue());
                        snTransactions.setLocationDescription((String) queryResult[index++]);
                        snTransactions.setRow((String) queryResult[index++]);
                        snTransactions.setRack((String) queryResult[index++]);
                        snTransactions.setBin((String) queryResult[index++]);
                        snTransactions.setProjectId(isNull(queryResult[index]) ? null : Long.valueOf(queryResult[index].toString()));
                        index++;
                        snTransactions.setTaskId(isNull(queryResult[index]) ? null :  Long.valueOf(queryResult[index].toString()));
                        index++;
                        snTransactions.setDelimiter((String) queryResult[index++]);
                        snTransactions.setLocator((String) queryResult[index++]);
                        snTransactions.setSerialnum((String) queryResult[index++]);
                        snTransactions.setLotNumber((String) queryResult[index++]);
                        index++;
                        BigDecimal currentStatus = (BigDecimal) queryResult[index++];
                        if(!isNull(currentDate) && currentStatus.longValue() == 3) {
                            snTransactions.setTransType("A");
                        } else {
                            snTransactions.setTransType("D");
                        }
                        index++;
                        snTransactions.setPlanningGroup((String) queryResult[index++]);
                        BigDecimal transactionQuantity = (BigDecimal) queryResult[index];
                        snTransactions.setTransactionQuantity(transactionQuantity);
                        snTransactions.setBusinessUnit(agentInfo.getBusinessUnit());
                        snTransactions.setHostLastImportDate(dateUtils.getDateTime());
                        snTransactions.setHostMrpType(agentInfo.getMrpType());
                        snTransactions.setrStatus("A");

                        response = stgSnTransactionsDAO.saveSnTransaction(snTransactions,true,logId, agentInfo, logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (sessionORA != null) {
                        sessionORA.close();
                    }
                }
            }
        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processSnTransaction Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceOracleToTipQaDAO.processSnTransaction Exception[4727] ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed StgSnTransactions");
        }
        return  response;
    }

    private Boolean processInventoryTransaction(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Inventory Transactions");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;

            if (StringHelper.isNullorEmpty(agentOptions.subInventories)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Available Subinventories in the agent options tab is blank or empty.");
                return false;
            }
            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "INVENTORY_TRANSACTION", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();
            StringBuilder sql = new StringBuilder(1024);
            String mainViewName = "TIPQA_INVENTORY_TRANSACTIONS_V";
            sql.append("SELECT " +
                    "LAST_UPDATE_DATE, " +
                    "ORGANIZATION_ID, " +
                    "WAREHOUSE, " +
                    "PART_NUMBER, " +
                    "UNIT_OF_MEASURE, " +
                    "INVENTORY_ITEM_ID, " +
                    "PART_DESCRIPTION, " +
                    "PART_REVISION, " +
                    "SUBINVENTORY_CODE, " +
                    "LOCATOR_ID, " +
                    "LOCATION_DESCRIPTION, " +
                    "ROWORSHELF, " +
                    "RACK, " +
                    "BIN, " +
                    "PROJECT_ID, " +
                    "TASK_ID, " +
                    "SERIAL_NUMBER, " +
                    "LOT_IN_SN_TABLE, " +
                    //"SN_CURRENT_STATUS_NUM, " +
                    "SN_CURRENT_STATUS_DESC, " +
                    "LOT_NUMBER, " +
                    "LOT_EXPIRATION_DATE, " +
                    "PLANNING_GROUP, " +
                    "TRANSACTION_QUANTITY, " +
                    "CREATE_TRANSACTION_ID, " +
                    "UPDATE_TRANSACTION_ID " +
                    "FROM ");
            sql.append(mainViewName);
            sql.append(" WHERE ");
            sql.append(" SUBINVENTORY_CODE IN :SUBINVENTORIES ");
            sql.append(" AND ORGANIZATION_ID IN :ORGIDS ");
            sql.append(" and (LAST_UPDATE_DATE > :lastRan)");

            Date hostRecordDate = null;
            Date currentDate = null;
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            if(!isNull(sessionFactoryORA)) {
                Session sessionORA = null;
                try {
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Inventory agent Error: " + mainViewName + " not found");
                        return false;
                    }
                    List<String> organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    if (organizationIds.isEmpty()) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Inventory agent Error: 'Organization Id' cannot be null or blank ");
                        return false;
                    }

                    sessionORA = sessionFactoryORA.openSession();
                    SQLQuery query = sessionORA.createSQLQuery(sql.toString());
                    query.setParameterList("ORGIDS",organizationIds);

                    query.setParameterList("SUBINVENTORIES", agentOptions.subInventories.split(";"));
                    query.setParameter("lastRan", lastRan);
                    currentDate = lastRan;
                    List<Object[]> inventoryTransactions = query.list();
                    STGInventoryTransaction stgInventoryTransaction = null;
                    //TreeMap<STGInventoryTransaction, BigDecimal> consolidatedInventoryTransactionMap = new TreeMap<>();
                    STGInventoryTransaction consolidatedInventoryTransaction = null;
//                    Long previousProcessedCreateTransactionId = null;
//                    int prevStgInvTransactionHashCode = Integer.MIN_VALUE;
                    for(Object[] queryResult : inventoryTransactions) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        stgInventoryTransaction = new STGInventoryTransaction();
                        int index = 0;
                        stgInventoryTransaction.setTransType("A");
                        stgInventoryTransaction.setBusinessUnit(agentInfo.getBusinessUnit());
                        stgInventoryTransaction.setHostLastImportDate(dateUtils.getDateTime());
                        stgInventoryTransaction.setHostMrpType(agentInfo.getMrpType());
                        stgInventoryTransaction.setrStatus("A");
                        stgInventoryTransaction.setHostLastModifiedDate((Date) queryResult[index++]);
                        hostRecordDate = stgInventoryTransaction.getHostLastModifiedDate();
                        stgInventoryTransaction.setOrganizationId(queryResult[index++].toString());
                        stgInventoryTransaction.setWarehouse((String) queryResult[index++]);
                        stgInventoryTransaction.setPartNumber((String) queryResult[index++]);
                        stgInventoryTransaction.setUnitOfMeasure((String) queryResult[index++]);
                        Number queryColumnValue = (Number) queryResult[index++];
                        stgInventoryTransaction.setInventoryItemId(queryColumnValue.toString());
                        stgInventoryTransaction.setPartDescription((String) queryResult[index++]);
                        stgInventoryTransaction.setPartRevision((String) queryResult[index++]);
                        stgInventoryTransaction.setSubinventoryCode((String) queryResult[index++]);
                        queryColumnValue = (Number) queryResult[index++];
                        stgInventoryTransaction.setLocatorId(isNull(queryColumnValue) ? null : Long.toString(queryColumnValue.longValue()));
                        stgInventoryTransaction.setLocationDescription((String) queryResult[index++]);
                        stgInventoryTransaction.setRowOrShelf((String) queryResult[index++]);
                        stgInventoryTransaction.setRack((String) queryResult[index++]);
                        stgInventoryTransaction.setBin((String) queryResult[index++]);
                        String  queryColumnValueStr = (String) queryResult[index++];
                        stgInventoryTransaction.setProjectId(queryColumnValueStr != null ? Long.valueOf(queryColumnValueStr) : null);
                        queryColumnValueStr = (String) queryResult[index++];
                        stgInventoryTransaction.setTaskId(queryColumnValueStr != null ? Long.valueOf(queryColumnValueStr) : null);
                        stgInventoryTransaction.setSerialNumber((String) queryResult[index++]);
                        stgInventoryTransaction.setSnProvidedLotNumber((String) queryResult[index++]);
                        stgInventoryTransaction.setSnCurrentStatusDescription((String) queryResult[index++]);
                        stgInventoryTransaction.setLotNumber((String) queryResult[index++]);
                        stgInventoryTransaction.setLotExpirationDate((Date) queryResult[index++]);
                        stgInventoryTransaction.setPlanningGroup((String) queryResult[index++]);
                        queryColumnValue = (Number) queryResult[index++];
                        stgInventoryTransaction.setTransactionQuantity(new BigDecimal(queryColumnValue.toString()));
                        queryColumnValue = (Number) queryResult[index++];
                        stgInventoryTransaction.setCreateTransactionId(isNull(queryColumnValue) ? null : queryColumnValue.longValue());
                        queryColumnValue = (Number) queryResult[index++];
                        stgInventoryTransaction.setLastUpdateTransactionId(isNull(queryColumnValue) ? null : queryColumnValue.longValue());

                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, stgInventoryTransaction.toString() , logs);
                        if (consolidatedInventoryTransaction == null) {
                            consolidatedInventoryTransaction = stgInventoryTransaction;
                            //continue;
                        } else if (consolidatedInventoryTransaction.equals(stgInventoryTransaction)) {
                            BigDecimal transactionQtyToConsolidate = consolidatedInventoryTransaction.getTransactionQuantity();
                            transactionQtyToConsolidate.add(stgInventoryTransaction.getTransactionQuantity());
                            consolidatedInventoryTransaction.setLastUpdateTransactionId(stgInventoryTransaction.getLastUpdateTransactionId());
                            consolidatedInventoryTransaction.setTransactionQuantity(transactionQtyToConsolidate);
                        } else {
                            //We are done accounting for all Create and Update transactions since this is a sorted list
                            response = stgInventoryTransactionsDAO.saveInventoryTransaction(consolidatedInventoryTransaction, true, logId,agentInfo,logs);
                            consolidatedInventoryTransaction = stgInventoryTransaction;
                        }
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                    if(consolidatedInventoryTransaction != null) {
                        //Last Object to account for
                        response = stgInventoryTransactionsDAO.saveInventoryTransaction(consolidatedInventoryTransaction, true, logId,agentInfo,logs);
                        consolidatedInventoryTransaction = null;
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (sessionORA != null) {
                        sessionORA.close();
                    }
                }
            }

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processInventoryTransaction", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("StgInvTransactions", interfaceAgentLogDTO);
        }
        return  response;

    }
    public Boolean processLotTransaction(AgentInfoDTO agentInfo, long logId) throws Exception {
        List<AgentLogDTO> logs = new ArrayList<>();
        Boolean response = false;
        try {
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Lot Transactions");
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            if(isNull(agentOptions.subInventories) || agentOptions.subInventories.isEmpty() ) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Lot Transaction Filter 'Sub Inventory' is empty");
                return false;
            }
            Date lastRan = null;
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "LOT_TRANSACTION", interfaceTimeZoneId);
            lastRan = hostDateObj.getDateModified();
            StringBuilder sql = new StringBuilder(1024);
            String mainViewName =  "TIPQA_LOT_TRANSACTIONS_V";
            sql.append("SELECT " +
                    "LAST_UPDATE_DATE, " +
                    "ORGANIZATION_ID, " +
                    "WAREHOUSE, " +
                    "PART_NUMBER, " +
                    "UNIT_OF_MEASURE, " +
                    "INVENTORY_ITEM_ID, " +
                    "PART_DESCRIPTION, " +
                    "PART_REVISION, " +
                    "SUBINVENTORY_CODE, " +
                    "LOCATOR_ID, " +
                    "LOCATION_DESCRIPTION, " +
                    "\"ROW\", " +
                    "RACK, " +
                    "BIN, " +
                    "PROJECT_ID, " +
                    "TASK_ID, " +
                    "DELIMITER, " +
                    "\"LOCATOR\", " +
                    "SERIAL_NUMBER, " +
                    "LOT_NUMBER, " +
                    "EXPIRATION_DATE, " +
                    "CURRENT_STATUS, " +
                    "CURRENT_STATUS_DESC, " +
                    "PLANNING_GROUP, " +
                    "TRANSACTION_QUANTITY " +
                    "FROM ");
            sql.append(mainViewName);
            sql.append(" WHERE ");
            sql.append(" SUBINVENTORY_CODE IN :SUBINVETORIES ");
            sql.append(" AND TRANSACTION_QUANTITY > 0 "); // 42241: as per JMW, not pulling record with 0 or negative quantity
            sql.append(" AND ORGANIZATION_ID IN :ORGIDS ");
            sql.append(" and (LAST_UPDATE_DATE > :lastRan)");

            Date hostRecordDate = null;
            Date currentDate = null;
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            if(!isNull(sessionFactoryORA)) {
                Session sessionORA = null;
                try {
                    boolean mainViewPresent = isViewPresent(sessionFactoryORA, mainViewName, agentInfo);
                    if (!mainViewPresent) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "Inventory agent Error: " + mainViewName + " not found");
                        return false;
                    }
                    sessionORA = sessionFactoryORA.openSession();
                    SQLQuery query = sessionORA.createSQLQuery(sql.toString());
                    query.setParameterList("SUBINVETORIES", agentOptions.subInventories.split(";"));
                    List<String> organizationIds = getOrganizationIds(sessionFactoryORA, agentOptions.organizationID.split(";"));
                    if (organizationIds.isEmpty()) {
                        agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "LotTransaction agent Error: 'Organization Id' is null ");
                        return false;
                    }
                    query.setParameterList("ORGIDS",organizationIds);
                    query.setParameter("lastRan", lastRan);
                    currentDate = lastRan;
                    List<Object[]> hostLotTransactions = query.list();
                    for(Object[] queryResult : hostLotTransactions) {
                        if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                            break;
                        }
                        String logMessage = String.format("Lot Transaction Record: Part Number: %s, Quantity: %s, " +
                                "Lot Code: %s, Lot Expiration Date: %s, Warehouse: %s, " +
                                "Subinventory: %s",String.valueOf(queryResult[3]), String.valueOf(queryResult[24]),String.valueOf(queryResult[19]),
                                String.valueOf(queryResult[20]), String.valueOf(queryResult[2]), String.valueOf(queryResult[8]));
                        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, logMessage , logs);
                        StgLotTransactions lotTransactions = stgLotTransactionsDAO.getLotTransactions(queryResult, agentInfo.getBusinessUnit());
                        Boolean newRecord = false;
                        int index = 0;
                        hostRecordDate = (Date) queryResult[index++];
                        if(lotTransactions != null) {
                            BigDecimal transactionQuality = (BigDecimal) queryResult[24];
                            lotTransactions.setTransactionQuantity(transactionQuality);
                        }else {
                            lotTransactions = new StgLotTransactions();
                            newRecord = true;
                            lotTransactions.setHostLastModifiedDate(hostRecordDate);
                            lotTransactions.setHostOrganization(queryResult[index++].toString());
                            lotTransactions.setWarehouse((String) queryResult[index++]);
                            lotTransactions.setPartNumber((String) queryResult[index++]);
                            lotTransactions.setUnitOfMeasure((String) queryResult[index++]);
                            index++;
                            lotTransactions.setPartDesc((String) queryResult[index]);
                            lotTransactions.setPartDesc2((String) queryResult[index++]);
                            lotTransactions.setPartRevision((String) queryResult[index++]);
                            lotTransactions.setSubinventory((String) queryResult[index++]);
                            BigDecimal locatorId = (BigDecimal) queryResult[index++];
                            lotTransactions.setLocatorId(isNull(locatorId) ? null : locatorId.longValue());
                            lotTransactions.setLocationDescription((String) queryResult[index++]);
                            lotTransactions.setRow((String) queryResult[index++]);
                            lotTransactions.setRack((String) queryResult[index++]);
                            lotTransactions.setBin((String) queryResult[index++]);
                            lotTransactions.setProjectId(isNull(queryResult[index]) ? null : Long.valueOf(queryResult[index].toString()));
                            index++;
                            lotTransactions.setTaskId(isNull(queryResult[index]) ? null : Long.valueOf(queryResult[index].toString()));
                            index++;
                            lotTransactions.setDelimiter((String) queryResult[index++]);
                            lotTransactions.setLocator((String) queryResult[index++]);
                            index++;
                            lotTransactions.setLotNumber((String) queryResult[index++]);
                            lotTransactions.setExpirationDate((Date) queryResult[index++]);
                            index++;
                            index++;
                            lotTransactions.setPlanningGroup((String) queryResult[index++]);
                            BigDecimal transactionQuality = (BigDecimal) queryResult[index++];
                            lotTransactions.setTransactionQuantity(transactionQuality);
                            lotTransactions.setTransType("A");
                            lotTransactions.setBusinessUnit(agentInfo.getBusinessUnit());
                            lotTransactions.setHostLastImportDate(dateUtils.getDateTime());
                            lotTransactions.setHostMrpType(agentInfo.getMrpType());
                            lotTransactions.setrStatus("A");
                        }

                        response = stgLotTransactionsDAO.saveLotTransaction(lotTransactions,newRecord,logId,agentInfo,logs);
                        if (hostRecordDate.after(currentDate)) {
                            currentDate = hostRecordDate;
                        }
                    }
                } finally {
                    interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan, interfaceTimeZoneId);
                    if (sessionORA != null) {
                        sessionORA.close();
                    }
                }
            }

        } catch (Exception e) {
            String stackTrace =  AgentUtil.getStackTraceMessage(e);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceOracleToTipQaDAO.processLotTransaction Exception: " + e.getMessage(), logs, stackTrace);
            logger.error("InterfaceOracleToTipQaDAO.processLotTransaction Exception[4875] ", e);

        } finally {
            agentLog.pushAgentLog(logs, true);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed StgLotTransactions");
        }
        return  response;
    }

    private SQLQuery getProjectQuery(OracleToQAOptions agentOptions, Session session, Long taskId, String viewName){
        StringBuilder projectSql = new StringBuilder(1024);
        projectSql.append(String.format("select PROJECT from %s ", viewName));
        projectSql.append("where PROJECT_ID = :projectId ");
        if (!agentOptions.organizationID.isEmpty()) {
            projectSql.append("and ORGANIZATION_ID in (:orgIds) ");
        }
        if (!isNull(taskId)) {
            projectSql.append("and TASK_ID = :taskId ");
        }
        projectSql.append(" ORDER BY PROJECT DESC");

        SQLQuery projectQuery = session.createSQLQuery(projectSql.toString());
        return projectQuery;
    }

    public Boolean processAgentPoClause(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try{
            OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
            SessionFactory sessionFactoryORA = HostConnectionUtils.getHostConnectionFactory(agentInfo);

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Po Clause");

            //quality Clause
            response = processSubAgentPoQualityClause(sessionFactoryORA, agentOptions, agentInfo, logId);

            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Po Clause");

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceOracleToTipQaDAO.processAgentPoClause", interfaceAgentLogDTO);
        }
        return response;
    }

    public List<String> autoGenerateSerialNumber(GItemMaster itemMasterForGeneration, int targetNumberOfSerials,
                                                 String workOrder, long logId, AgentInfoDTO agentInfo) throws IOException, SQLException {
        List<String> serialList = new ArrayList<>();
        boolean removeStarting = false;
        String startingSerial = "";
        String endingSerial = "";
        String serialPattern = "";

        GItemMasterExt gItemMasterExt = itemDAO.getItemMasterExt(itemMasterForGeneration.getPartNumber(), itemMasterForGeneration.getBusinessUnit());

        if (gItemMasterExt != null && "T".equals(gItemMasterExt.getAutoGenSnWorkOrder())) {
            if(targetNumberOfSerials == 1) {
                serialPattern = workOrder;
                endingSerial = workOrder;
            } else if(targetNumberOfSerials > 1){
                serialPattern = workOrder + "-" + gItemMasterExt.getWoSnSuffPattern();
                startingSerial = workOrder + "-" + getWoFirstSn(gItemMasterExt.getWoSnSuffPattern());
            }
        } else if (!StringHelper.isNullorEmpty(itemMasterForGeneration.getLastSerialNumberUsed())) {
            startingSerial = itemMasterForGeneration.getLastSerialNumberUsed();
            removeStarting = true;
            targetNumberOfSerials += 1;
            serialPattern = itemMasterForGeneration.getPatternNumber();
        } else if (!StringHelper.isNullorEmpty(itemMasterForGeneration.getStartingSerialNumber())) {
            startingSerial = itemMasterForGeneration.getStartingSerialNumber();
            serialPattern = itemMasterForGeneration.getPatternNumber();
        }

        if(serialPatternMatch(serialPattern,startingSerial) || serialPatternMatch(serialPattern,endingSerial)){
            SerialNumberRangeRequestDTO serialNumberRangeRequestDTO = new SerialNumberRangeRequestDTO();
            serialNumberRangeRequestDTO.setStartingSerial(startingSerial);
            //skipping setting ending serial number as it creates issue with generation
            /*if(!StringHelper.isNullorEmpty(itemMasterForGeneration.getEndingSerialNumber())) {
                serialNumberRangeRequestDTO.setEndingSerial(itemMasterForGeneration.getEndingSerialNumber());
            }*/
            serialNumberRangeRequestDTO.setBusinessUnit(itemMasterForGeneration.getBusinessUnit());
            serialNumberRangeRequestDTO.setPartNumber(itemMasterForGeneration.getPartNumber());
            serialNumberRangeRequestDTO.setSerialPattern(serialPattern);
            serialNumberRangeRequestDTO.setQuantity(targetNumberOfSerials);
            serialNumberRangeRequestDTO.setRemoveStarting(removeStarting);
            serialNumberRangeRequestDTO.setCheckDupPnSn("P");
            serialNumberRangeRequestDTO.setModuleType("G");
            serialNumberRangeRequestDTO.setSnUniqueOrSnPn("P");
            serialNumberRangeRequestDTO.setEndingSerial(endingSerial);

            SerialNumberRangeResponseDTO responseDTO = getSerialNumberRangeAuto(serialNumberRangeRequestDTO);
            if(!StringHelper.isNullorEmpty(responseDTO.getMessage())){
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        String.format("(Work Order: %s) Unable to auto assign work order serial numbers because %s",
                                workOrder, responseDTO.getMessage()));
            }else{
                serialList = responseDTO.getSerialNumbers();
            }
        }
        return serialList;
    }

    //The serial number generation methods below are originally added from SerialNumberRangeService for usage purpose. If the oracle
    //erp is moved to service then these codes can be removed from here. A similar implementation  exists for Deltek ERP
    //We will not need to pass the variables: boolean[] isSuccessful, String[] errMessage, Integer[] messageCode, String[] messageText
    //These variables are global in SerialNumberRangeService

    public boolean serialPatternMatch ( String snPattern, String serialNumber ) {
        boolean serialPassed = true;
        int pos = 0;
        char[] pattern = snPattern.toUpperCase().toCharArray();
        char[] serial = serialNumber.toUpperCase().toCharArray();

        if(serialNumber.length() != snPattern.length() && !snPattern.contains("?") && !snPattern.contains("\\")) {
            serialPassed = false;
        }
        else{
            OUTER:
            for ( int i = 0; i <= pattern.length - 1; i++ ) {
                if ( serial.length < pos ) {
                    serialPassed = false;
                    break;
                }

                switch ( pattern[i] ) {
                    case '#': // numeric character expected
                        if ( !Character.isDigit( serial[pos] ) ) {
                            serialPassed = false;
                            break OUTER;
                        }
                        break;
                    case '^': // alpha character expected
                        if ( !Character.isLetter( serial[pos] ) ) {
                            serialPassed = false;
                            break OUTER;
                        }
                        break;
                    case '?': // numeric range 1-n expected
                        if ( !Character.isDigit( serial[pos] ) ) {
                            serialPassed = false;
                            break OUTER;
                        } else {
                            for ( int x = pos; x <= serial.length - 1; x++ ) {
                                if ( ( serial.length <= pos + 1 ) || !Character.isDigit( serial[pos + 1] ) ) {
                                    break;
                                }
                                pos++;
                            }
                        }
                        break;
                    case '\\':
                        if (i + 2 < pattern.length) {
                            if (pos + 1 >= serial.length) {
                                serialPassed = false;
                                break OUTER;
                            }
                            if (pattern[i + 1] == 'M' && pattern[i + 2] == 'M') {
                                if(serial[pos] == '0') {
                                    if(serial[pos + 1] == '0' || !Character.isDigit(serial[pos + 1])) {
                                        serialPassed = false;
                                        break OUTER;
                                    } else {
                                        pos++;
                                        i += 2;
                                    }
                                } else if(serial[pos] == '1') {
                                    if(serial[pos + 1] != '0' && serial[pos + 1] != '1' && serial[pos + 1] != '2') {
                                        serialPassed = false;
                                        break OUTER;
                                    } else {
                                        pos++;
                                        i += 2;
                                    }
                                } else {
                                    serialPassed = false;
                                    break OUTER;
                                }
                            } else if (pattern[i + 1] == 'Y' && pattern[i + 2] == 'Y') {
                                if(i + 4 < pattern.length) {
                                    if(pos + 3 >= serial.length) {
                                        serialPassed = false;
                                        break OUTER;
                                    }
                                    if (pattern[i + 3] == 'Y' && pattern[i + 4] == 'Y') {
                                        if (Character.isDigit(serial[pos]) && serial[pos] != '0' &&
                                                Character.isDigit(serial[pos + 1]) &&
                                                Character.isDigit(serial[pos + 2]) &&
                                                Character.isDigit(serial[pos + 3])) {
                                            pos += 3;
                                            i += 4;
                                        }
                                    } else {
                                        if(Character.isDigit(serial[pos]) && Character.isDigit(serial[pos + 1])) {
                                            pos++;
                                            i += 2;
                                        } else {
                                            serialPassed = false;
                                            break OUTER;
                                        }
                                    }
                                } else {
                                    if(Character.isDigit(serial[pos]) && Character.isDigit(serial[pos + 1])) {
                                        pos++;
                                        i += 2;
                                    } else {
                                        serialPassed = false;
                                        break OUTER;
                                    }
                                }
                            } else {
                                if ( pattern[i] != serial[pos] ) {
                                    serialPassed = false;
                                    break OUTER;
                                }
                            }
                        } else {
                            if ( pattern[i] != serial[pos] ) {
                                serialPassed = false;
                                break OUTER;
                            }
                        }
                        break;
                    default: // liternal match expected
                        if ( pattern[i] != serial[pos] ) {
                            serialPassed = false;
                            break OUTER;
                        }
                        break;
                }
                pos++;
            }
        }



        return serialPassed;
    }

    @Transactional
    public SerialNumberRangeResponseDTO getSerialNumberRangeAuto ( SerialNumberRangeRequestDTO requestDTO ) {
        Session session = null;
        try{
            session = sessionFactory.openSession();
            return getSerialNumberRange(session, requestDTO, true);
        }catch (Exception e){
            throw e;
        }finally {
            if(session != null){
                session.close();
            }
        }
    }

    public SerialNumberRangeResponseDTO getSerialNumberRange ( Session session, SerialNumberRangeRequestDTO requestDTO, boolean isAutoGenerateSerial ) {
        boolean [] isSuccessful = new boolean[]{true};
        String[] errMessage = new String[]{""};
        Integer[] messageCode = new Integer[]{0};
        String[] messageText = new String[]{""};

        List<String> serials = new ArrayList<>();
        SerialNumberRangeResponseDTO responseDTO = new SerialNumberRangeResponseDTO();

        // get special character handling, if any
        String busUnit = requestDTO.getBusinessUnit();
        GBusinessUnit gBusUnit = null;
        if ( businessUnitDAO != null ) {
            gBusUnit = businessUnitDAO.getGBusinessUnit( busUnit, session );
        }
        Pattern specialPat = null;
        String specialChars = null;

        if ( gBusUnit != null && "T".equals( gBusUnit.getActivateSnSpecialChars() ) && org.apache.commons.lang3.StringUtils.isNotEmpty( gBusUnit.getSpecialCharacters() ) ) {
            boolean specialCheck = true;
            if ( org.apache.commons.lang3.StringUtils.isNotEmpty( requestDTO.getPartNumber() ) ) {
                List<String> buList = businessUnitDAO.getChildBusinessUnits( session, busUnit );
                GItemMaster part = itemDAO.getItemMaster( requestDTO.getPartNumber(), buList, session );
                if ( part != null && "T".equals( part.getAllowSnSpecialChars() ) ) {
                    specialCheck = false;
                }
            }
            if ( specialCheck ) {
                specialChars = gBusUnit.getSpecialCharacters();
                specialPat = getRegexFromCommaString( specialChars );
            }
        }

        //
        if ( StringHelper.isNullorEmpty( requestDTO.getStartingSerial() ) && StringHelper.isNullorEmpty( requestDTO.getEndingSerial() ) ) {
            isSuccessful[0] = false;
            messageCode[0] = 5;
            errMessage[0] = "Invalid SerialRange request : no Starting or Ending Serial";
        } else {
            getUniqueSerials(session, serials, requestDTO, specialPat, isAutoGenerateSerial,
                    isSuccessful, errMessage, messageCode, messageText);
        }

        if ( isSuccessful[0] ) {
            responseDTO.setSerialNumbers( serials );
        } else {
            responseDTO.setMessageType( EnumTypes.MESSAGE_TYPE.ERROR );
            responseDTO.setMessage( errMessage[0] );
            responseDTO.setMessageCode( messageCode[0] );
            responseDTO.setMessageText( messageText[0] );
        }

        return responseDTO;
    }

    public void getUniqueSerials(Session session, List<String> serials, SerialNumberRangeRequestDTO requestDTO,
                                 Pattern specialPat, boolean isAutoGenerateSerial,
                                 boolean[] isSuccessful, String[] errMessage, Integer[] messageCode, String[] messageText) {
        if ( StringHelper.isNullorEmpty( requestDTO.getSerialPattern() ) ) {
            List<String> tempSerials = getSerialNoPattern( requestDTO.getStartingSerial(), requestDTO.getEndingSerial(),
                    requestDTO.getQuantity(), isSuccessful, errMessage, messageCode, messageText );
            serials.addAll(tempSerials);
        } else {
            List<String> tempSerials = getSerialWithPattern( requestDTO.getSerialPattern(), requestDTO.getStartingSerial(),
                    requestDTO.getEndingSerial(), requestDTO.getQuantity(), isSuccessful, errMessage, messageCode, messageText );
            serials.addAll(tempSerials);
        }

        // serial special char check
        if ( specialPat != null ) {
            List<String> res = checkSpecialCharacters( specialPat, serials );
            if ( !res.isEmpty() ) {
                for ( String s : res ) {
                    serials.remove( s );
                }
            }
        }

        if (serials.size() > 1 && requestDTO.isRemoveStarting()) {
            serials.remove(0);
        }

        if ( isSuccessful[0] && !"N".equals( requestDTO.getCheckDupPnSn() ) && !StringHelper.isNullorEmpty( requestDTO.getModuleType() ) ) {
            List<String> duplicateSerials = new ArrayList<>();
            validateDuplicateSerial( session, serials, requestDTO, duplicateSerials,
                    isSuccessful, errMessage, messageCode );

            if(isAutoGenerateSerial && !duplicateSerials.isEmpty()) {
                requestDTO.setStartingSerial(serials.get(serials.size() - 1));
                requestDTO.setRemoveStarting(true);
                requestDTO.setQuantity(duplicateSerials.size()+1);

                serials.removeAll(duplicateSerials);
                List<String> newSerialsToReplace = new ArrayList<>();

                isSuccessful[0] = true;
                errMessage[0] = "";
                messageCode[0] = 0;
                messageText[0] = "";
                getUniqueSerials(session, newSerialsToReplace, requestDTO, specialPat, isAutoGenerateSerial,
                        isSuccessful, errMessage, messageCode, messageText);
                serials.addAll(newSerialsToReplace);
            }

        }
    }

    public Pattern getRegexFromCommaString ( String cs ) {
        if ( org.apache.commons.lang.StringUtils.isEmpty( cs ) ) {
            return null;
        }
        StringBuilder sb = new StringBuilder( 100 );
        String arr[] = cs.split( "," );
        for ( String item : arr ) {
            if ( sb.length() > 0 ) {
                sb.append( "|" );
            }
            sb.append( Pattern.quote( item ) );
        }
        Pattern pat = Pattern.compile( sb.toString() );
        logger.debug( "getSerialDisallowRegex :" + pat.pattern() + ":" );
        return pat;
    }

    public List<String> checkSpecialCharacters( Pattern specialPat, List<String> serials ) {
        List<String> rejects = new ArrayList<>();
        for ( String sn : serials ) {
            Matcher m = specialPat.matcher( sn );
            if ( m.find() ) {
                rejects.add(sn);
            }
        }
        return rejects;
    }

    private void validateDuplicateSerial ( Session session, List<String> serials, SerialNumberRangeRequestDTO requestDTO, List<String> duplicateSerials,
                                           boolean[] isSuccessful, String[] errMessage, Integer[] messageCode ) {

        boolean serialExists;
        Set<String> newSerials = new HashSet<>( serials );

        List<String> buList = getRelatedBusinessUnits(session, requestDTO.getBusinessUnit());

        switch ( requestDTO.getModuleType() ) {
            case "SI":
                List<RiSerial> riSerials = riSerialsDAO.getRiSerialsByBU( session, requestDTO.getBusinessUnit() );
                for ( RiSerial serial : riSerials ) {
                    serialExists = newSerials.contains( serial );
                    if ( serialExists ) {
                        isSuccessful[0] = false;
                        messageCode[0] = 4;
                        errMessage[0] = "Duplicate serial number.";
                        return;
                    }
                }
                break;
            case "G":
                List<String> duplicateSerialTemp = gSerialAssignDAO.checkForDuplicateSerials( session, serials, requestDTO.getSnUniqueOrSnPn(), requestDTO.getPartNumber(), requestDTO.getBusinessUnit() );
                duplicateSerials.addAll(duplicateSerialTemp);
                if ( !duplicateSerials.isEmpty() ) {
                    isSuccessful[0] = false;
                    messageCode[0] = 4;
                    errMessage[0] = "SERIAL_ALREADY_EXISTS";
                    return;
                }
                break;
            case "GCUST":
                serialExists = gSerialAssignDAO.checkForDuplicateCustSerials( session, serials, requestDTO.getSnUniqueOrSnPn(), requestDTO.getPartNumber(), buList );
            default:
                break;
        }
    }

    public List<String> getRelatedBusinessUnits(Session session, String businessUnit) {
        Set<String> bus = new HashSet<>();

        GBusinessUnit bu = businessUnitDAO.getGBusinessUnit(businessUnit, session);


        if(bu != null) {
            bus.add(bu.getBusinessUnit());
            List<String> res = businessUnitDAO.getChildBusinessUnits(session, businessUnit);
            bus.addAll(res);
            String parent = bu.getParentBu();
            if(StringUtils.isNotEmpty(parent) ) {
                res = businessUnitDAO.getChildBusinessUnits(session, parent);
                bus.addAll(res);
            }
        }

        List<String> response = new ArrayList<>();
        response.addAll(bus);

        return response;
    }


    private List<String> getSerialNoPattern ( String startingSn, String endingSn, Integer quantity,
                                              boolean[] isSuccessful, String[] errMessage, Integer[] messageCode, String[] messageText) {
        List<String> serials = new ArrayList<>();
        StringBuilder patternEnd = new StringBuilder();
        char s;

        // Only 1 SN and no pattern, ignore qty and return the SN
        if ( org.apache.commons.lang3.StringUtils.isNotEmpty( startingSn ) && org.apache.commons.lang3.StringUtils.isEmpty( endingSn ) ) {
            serials.add( startingSn );
        } else if ( org.apache.commons.lang3.StringUtils.isEmpty( startingSn ) && org.apache.commons.lang3.StringUtils.isNotEmpty( endingSn ) ) {
            serials.add(endingSn);
        } else if (startingSn.length() != endingSn.length()) {
            errMessage[0] = "START_END_SERIAL_LENGTH_NOT_MATCH";
            isSuccessful[0] = false;
            messageCode[0] = 0;
        } else {
            // We need to figure out ending commonality and create a psuedo pattern to increment numeric
            for ( int i = startingSn.length() - 1; i > 0; i-- ) {
                s = startingSn.charAt( i );
                if ( s == endingSn.charAt( i ) && !Character.isDigit( s ) ) {
                    patternEnd.insert( 0, s );
                } else {
                    break;
                }
            }

            if ( patternEnd.length() > 0 ) {
                startingSn = startingSn.substring( 0, ( startingSn.length() - patternEnd.length() ) );
            }

            boolean intRange = false;
            if ( StringHelper.isValidInteger(startingSn) && StringHelper.isValidInteger(endingSn) && startingSn.length() != endingSn.length()) {
                intRange = true;
            }

            serials = getSerialNumbers( startingSn, endingSn, quantity, "", patternEnd.toString(), intRange );

            String lastSn = serials.get( serials.size() - 1 );
            if (!StringHelper.isNullorEmpty( endingSn ) && !lastSn.equals( endingSn ) ) {
                isSuccessful[0] = false;
                if ( serials.size() == 1000) {
                    errMessage[0] = "START_END_SERIAL_INVALID";
                    messageCode[0] = 0;
                } else {
                    messageCode[0] = 1;
                    messageText[0] = lastSn;
                    errMessage[0] = "Ending Serial Number does not match expected value of " + lastSn;
                }
                serials.clear();
            }
        }

        return serials;
    }

    private List<String> getSerialWithPattern ( String snPattern, String startingSn, String endingSn, Integer quantity,
                                                boolean[] isSuccessful, String[] errMessage, Integer[] messageCode, String[] messageText) {
        List<String> serials = new ArrayList<>();
        String prefix;
        String suffix;
        String midstr;
        int s;
        int e = 0;
        boolean intRange = false;

        if ( !StringHelper.isNullorEmpty( startingSn ) && !serialPatternMatch( snPattern, startingSn ) ) {
            isSuccessful[0] = false;
            messageCode[0] = 2;
            errMessage[0] = "Starting Serial does not match pattern. ";
            return serials;
        }

        if ( !StringHelper.isNullorEmpty( endingSn ) && !serialPatternMatch( snPattern, endingSn ) ) {
            isSuccessful[0] = false;
            messageCode[0] = 3;
            errMessage[0] = "Ending Serial does not match pattern. ";
            return serials;
        }

        if ( !StringHelper.isNullorEmpty( startingSn ) && StringHelper.isNullorEmpty( endingSn ) && quantity <= 0 ) {
            // Only Stargin SN and pattern passed, return the SN
            serials.add( startingSn );
        } else if ( StringHelper.isNullorEmpty( startingSn ) && !StringHelper.isNullorEmpty( endingSn ) ) {
            // Only Ending SN and pattern passed, ignore qty and return the SN
            serials.add( endingSn );
        } else {
            // We need to remove pattern prefix & suffix, and increment remainder
            //  To do this we need to:
            //   - find the 1st and last instance of pattern variables,
            //   - remove the prefix & suffix from the starting serial
            //   - increment the remaining value
            //   - add prefix & suffix back to the range of SN's
            //   - compare # returned to ensure we found the correct quantity
//            System.out.println(" Search: " + snPattern);

            Triple<String, String, String> snPatternAndSns = insertDates(snPattern, startingSn, endingSn, dateUtils.getCurrentUTCDate());
            snPattern = snPatternAndSns.getLeft();
            startingSn = snPatternAndSns.getMiddle();
            endingSn = snPatternAndSns.getRight();

            // need to deal with the ? pattern, which means a range of numbers.. ie. ? = 1 to 999 etc
            // if found we can exclude other items. using variable length numbers makes the rest of the pattern options useless
            s = snPattern.indexOf( "?" );
            if ( s > -1 ) {
                e = ( startingSn.length() - snPattern.length() ) + ( s + 1 ); // SN could be longer than pattern, need the offset
                intRange = true;
            } else {
                Matcher matcher = Pattern.compile( "[\\^#]" ).matcher( snPattern );
                while ( matcher.find() ) {
                    s = ( s > -1 ) ? Integer.min( s, matcher.start() ) : matcher.start();
                    e = Integer.max( s, matcher.end() );
                }
            }

            prefix = startingSn.substring( 0, s );
            suffix = startingSn.substring( e, startingSn.length() );
            midstr = startingSn.substring( s, e );

            serials = getSerialNumbers( midstr, endingSn, quantity, prefix, suffix, intRange );

            String lastSn = serials.get( serials.size() - 1 );
            if ( !StringHelper.isNullorEmpty( endingSn ) && !lastSn.equals( endingSn ) ) {
                serials.clear();
                isSuccessful[0] = false;
                messageCode[0] = 1;
                messageText[0] = lastSn;
                errMessage[0] = "Ending Serial Number does not match expected value of " + lastSn;
            }
        }

        return serials;
    }

    private List<String> getSerialNumbers ( String startingSn, String endingSn, Integer quantity, String prefix, String suffix, boolean useIntRange ) {
        List<String> response = new ArrayList<>();
        String nextSn = startingSn;
        String thisSn = "";
        int i;

        if ( quantity > 0 ) {
            for ( i = 0; i < quantity; i++ ) {
                thisSn = prefix + nextSn + suffix;
                response.add( thisSn );
                nextSn = increment( nextSn, useIntRange );
                if ( thisSn.equals( endingSn ) ) {
                    break;
                }
            }
        } else if ( !"".equals( endingSn ) ) {
            for ( i = 0; i < 1000; i++ ) {  // Sanity check so we don't go into an infinite loop if ending SN will never match due to a pattern issue
                thisSn = prefix + nextSn + suffix;
                response.add( thisSn );
                nextSn = increment( nextSn, useIntRange );
                if ( thisSn.equals( endingSn ) ) {
                    break;
                }
            }
        }

        return response;
    }

    private String increment ( String number, boolean useIntRange ) {
        if ( useIntRange ) {
            // should be safe to cast as int, we've already verified from pattern that it's a number
            int s = Integer.parseInt( number );
            return Integer.toString( s + 1 );
        } else {
            char[] cars = number.toUpperCase().toCharArray();
            OUTER:
            for ( int i = cars.length - 1; i >= 0; i-- ) {
                switch ( cars[i] ) {
                    case 'Z':
                        cars[i] = 'A';
                        break;
                    case '9':
                        cars[i] = '0';
                        break;
                    default:
                        if ( Character.isLetterOrDigit( cars[i] ) ) {
                            cars[i]++;
                            break OUTER;
                        }
                        break;
                }
            }
            return String.valueOf( cars );
        }
    }

    public Triple<String, String, String> insertDates(String snPattern, String startingSn, String endingSn, Date now) {
        StringBuilder sbSnPattern = new StringBuilder();
        StringBuilder sbStartingSn = new StringBuilder();
        StringBuilder sbEndingSn = !isNull(endingSn) ? new StringBuilder() : null;
        int index;
        while((index = snPattern.indexOf("\\")) != -1) {
            if (index > startingSn.length() || (!isNull(endingSn) && index > endingSn.length())) {
                break;
            }
            sbSnPattern.append(snPattern.substring(0, index));
            sbStartingSn.append(startingSn.substring(0, index));
            snPattern = snPattern.substring(index);
            startingSn = startingSn.substring(index);
            if(!isNull(endingSn)) {
                sbEndingSn.append(endingSn.substring(0, index));
                endingSn = endingSn.substring(index);
            }
            boolean found = false;
            if(snPattern.length() >= 5 && "\\YYYY".equals(snPattern.substring(0, 5))) {
                DateFormat df = new SimpleDateFormat("yyyy");
                String year = df.format(now);
                sbSnPattern.append(year);
                sbStartingSn.append(year);
                snPattern = snPattern.substring(5);
                startingSn = startingSn.substring(4);
                if(!isNull(endingSn)) {
                    sbEndingSn.append(year);
                    endingSn = endingSn.substring(4);
                }
                found = true;
            }
            if(!found && snPattern.length() >= 3) {
                if("\\YY".equals(snPattern.substring(0, 3))) {
                    DateFormat df = new SimpleDateFormat("yy");
                    String year = df.format(now);
                    sbSnPattern.append(year);
                    sbStartingSn.append(year);
                    snPattern = snPattern.substring(3);
                    startingSn = startingSn.substring(2);
                    if(!isNull(endingSn)) {
                        sbEndingSn.append(year);
                        endingSn = endingSn.substring(2);
                    }
                    found = true;
                } else if("\\MM".equals(snPattern.substring(0, 3))) {
                    DateFormat df = new SimpleDateFormat("MM");
                    String month = df.format(now);
                    sbSnPattern.append(month);
                    sbStartingSn.append(month);
                    snPattern = snPattern.substring(3);
                    startingSn = startingSn.substring(2);
                    if(!isNull(endingSn)) {
                        sbEndingSn.append(month);
                        endingSn = endingSn.substring(2);
                    }
                    found = true;
                }
            }
            if(!found) {
                sbSnPattern.append("\\");
                sbStartingSn.append("\\");
                snPattern = snPattern.substring(1);
                startingSn = startingSn.substring(1);
                if(!isNull(endingSn)) {
                    sbEndingSn.append("\\");
                    endingSn = endingSn.substring(1);
                }
            }
        }
        sbSnPattern.append(snPattern);
        sbStartingSn.append(startingSn);
        if(!isNull(endingSn)) {
            sbEndingSn.append(endingSn);
        }
        return new ImmutableTriple<String, String, String>(sbSnPattern.toString(), sbStartingSn.toString(), !isNull(sbEndingSn) ? sbEndingSn.toString() : null);
    }

    private void logExceptionForAgent(Exception ex, String functionName, InterfaceAgentLogDTO logDTO) throws Exception {
        String stackTrace =  AgentUtil.getStackTraceMessage(ex);
        String errorMessage = functionName + " Exception: " + ex.getMessage();
        agentLog.addAgentLogDetails(logDTO.getAgentInfo(), logDTO.getLogId(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, errorMessage, logDTO.getLogs(), stackTrace);
        handleAgentNotifications(errorMessage, null, logDTO.getAgentNotifications());
        logger.error(errorMessage, ex);
    }

    private void completeAgentLogForAgent(String agentName, InterfaceAgentLogDTO logDTO) throws Exception {
        agentLog.pushAgentLog(logDTO.getLogs(), true);
        agentLog.pushAgentLogDetail(logDTO.getLogId(), logDTO.getAgentInfo(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed " + agentName);
    }

    private void handleAgentNotifications(String errorMessage, String identifier, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        InterfaceAgentNotificationDTO agentNotificationDTO = new InterfaceAgentNotificationDTO();
        agentNotificationDTO.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
        agentNotificationDTO.setErrorMsg(errorMessage);
        agentNotificationDTO.setRecordIdentifier(identifier);
        agentNotifications.add(agentNotificationDTO);
    }

    public String getWoFirstSn(String pattern) {
        char[] charPattern = pattern.toCharArray();
        for (int i=0; i<pattern.length(); i++) {
            if(charPattern[i] == '#' && i < pattern.length()-1){
                charPattern[i] = '0';
            } else if (charPattern[i] == '#' && i == pattern.length()-1) {
                charPattern[i] = '1';
            }
        }
        return String.valueOf(charPattern);
    }
}
