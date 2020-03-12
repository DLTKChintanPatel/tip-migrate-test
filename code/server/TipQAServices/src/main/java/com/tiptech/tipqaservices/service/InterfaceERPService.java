// LINT_TAG 77D3687756CA9CA04C946E0EE239F1C23276A4FB24426081855AD59BAC80DDE9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AgentStatusDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.domain.GAgentStatus;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqaservices.dto.LicenseRequestDTO;
import com.tiptech.tipqaservices.dto.LicenseResponseDTO;
import com.tiptech.tipqaservices.util.AgentUtil;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import java.util.*;
import javax.servlet.ServletContext;
import org.hibernate.query.NativeQuery;

/**
 * @author muntasir
 */
@Service(value = "InterfaceERPService")
@Scope("singleton")
public class InterfaceERPService extends BaseBackgroundService {

    @Autowired
    InterfaceDAO interfaceDAO;

    @Autowired
    InterfaceToTipQaService interfaceToTipQaService;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    AgentStatusDAO agentStatusDAO;
    
    @Autowired
    private LicenseService licenseService;
    
    @Autowired
    private ServletContext context;

    @Autowired
    private DateUtils dateUtils;
    

    final static Logger logger = LogManager.getLogger(InterfaceERPService.class);

    public Boolean processAgent(AgentProcessRequestDTO request) throws Exception {

        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(request.getBusinessUnit(),
                request.getMrpType(), request.getAgentType(), request.getInterfaceType());


        if ((EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue().equals(agentInfo.getAgentStatus()))) {
            GAgentStatus status = agentStatusDAO.getStatusByPK(agentInfo.getAgentStatusPk());
            status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.RUNONCE.getValue());
            agentStatusDAO.update(status);

            response = processAgent(request, agentInfo);
            
            status = agentStatusDAO.getStatusByPK(agentInfo.getAgentStatusPk());

            status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue());
            agentStatusDAO.update(status);
        } else {
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    agentInfo.getAgentType() + " is already in RunOnce state. Previous one should be stopped before running again.");
        }

        return response;
    }

    private Boolean tryToConnectHost(AgentInfoDTO agentInfo) throws Exception {
        Boolean noNeedToTestConnection = (agentInfo.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.CRONS.getValue()))
                || (agentInfo.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.REPORTS.getValue()))
                || (agentInfo.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.HOSTTOQA.getValue()));
        if (noNeedToTestConnection) {
            return true;
        }

        // 3 time while loop, how to determine connection is not available, and how to reconnect
        int reConnectTry = 0;
        boolean canOpen = false;
        while (reConnectTry < 3) {
            SessionFactory sessionFactory = HostConnectionUtils.getHostConnectionFactory(agentInfo);
            canOpen = canConnectionOpen(sessionFactory, agentInfo);
            if (canOpen) {
                break;
            }
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Can not Connect to host database. Trying To Reconnect");
            Thread.sleep(5000);
            reConnectTry++;
        }

        if (!canOpen) {
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Cant not Connect to host database. Tried 3 times");
        }

        return canOpen;
    }

    private Boolean canConnectionOpen(SessionFactory sessionFactory, AgentInfoDTO agentInfo) {
        Session session = null;
        boolean response = false;

        try {
            session = sessionFactory.openSession();
            String queryString = "";

            InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
            if (interfaceProfile.getInterfaceDbType().equals(EnumTypes.INTERFACE_DB_TYPE.ORACLE.getValue())) {
                queryString = "SELECT 1 FROM dual";
            } else if (interfaceProfile.getInterfaceDbType().equals(EnumTypes.INTERFACE_DB_TYPE.MSSQL.getValue())) {
                queryString = "SELECT GETDATE()";
            }

            NativeQuery query = session.createNativeQuery(queryString);

            try {
                response = true;
                query.uniqueResult();
            } catch (Exception e) {
                String errorMessage = e.getMessage();
                if (errorMessage.contains("org.hibernate.exception.JDBCConnectionException")) {
                    response = false;
                }
            }
        } finally {
            if (session != null) {
                session.close();
            }
        }

        return response;
    }
    
    private Boolean licenseVerification (AgentInfoDTO agentInfo) throws Exception {
        
        Boolean response = false;
        LicenseRequestDTO licenseRequestDTO = new LicenseRequestDTO();
        licenseRequestDTO.setBusinessUnit(agentInfo.getBusinessUnit());
        String mrpType = "";
        
        switch (agentInfo.getMrpType()) {
            case "ORACLE" :
                mrpType = "IOracle";
                break;
            case "DELTEK" :
                mrpType = "IDeltek";
                break;
            case "SAP" :
                mrpType = "ISAP";
                break;
            case "TIPQA" :
                mrpType = "IGeneric";
                break;
            case "MANUGISTICS" :
                mrpType = "IManu";
                break;
            case "INFOR" :
                mrpType = "IInfor";
                break;
            default :
                break;
        }
        
        licenseRequestDTO.setModuleId(mrpType);
        String absoluteContextPath = context.getRealPath("");
        LicenseResponseDTO licenseResponseDTO = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath);
        response = isValidLicense(agentInfo, licenseResponseDTO);
        
        return response;
    }
    private Boolean isValidLicense(AgentInfoDTO agentInfo,LicenseResponseDTO licenseResponseDTO ) throws Exception {
        
        if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue())  && (!licenseResponseDTO.isiOracle() || licenseResponseDTO.getMessage()!=null)) {
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "This TIPQA Instance is not licensed for the ORACLE Interface. Please contact Tip Technologies Customer Support");
            return false;
        } else if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue()) && (!licenseResponseDTO.isiDeltek() || licenseResponseDTO.getMessage()!=null)) {
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "This TIPQA Instance is not licensed for the DELTEK Interface. Please contact Tip Technologies Customer Support");
            return false;
        } else if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.SAP.getValue()) && (!licenseResponseDTO.isiSAP() || licenseResponseDTO.getMessage()!=null)) {
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "This TIPQA Instance is not licensed for the SAP Interface. Please contact Tip Technologies Customer Support");
            return false;
        } else if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.TIPQA.getValue()) && (!licenseResponseDTO.isiGeneric() || licenseResponseDTO.getMessage()!=null)) {
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "This TIPQA Instance is not licensed for the GENERIC Interface. Please contact Tip Technologies Customer Support");
            return false;
        } else if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.MANUGISTICS.getValue()) && (!licenseResponseDTO.isiManu() || licenseResponseDTO.getMessage()!=null)) {
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "This TIPQA Instance is not licensed for the MANUGISTICS Interface. Please contact Tip Technologies Customer Support");
            return false;
        } else if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.INFOR.getValue()) && (!licenseResponseDTO.isiInfor() || licenseResponseDTO.getMessage()!=null)) {
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "This TIPQA Instance is not licensed for the INFOR Interface. Please contact Tip Technologies Customer Support");
            return false;
        }
        
        return true;
    }

    @Override
    public Boolean processAgent(AgentProcessRequestDTO agentProcessRequest, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        GAgentStatus status = null;
        //NOTE: This method can be invoked via runOnce or scheduler(from AgentScheduleExecutor)

        try {

            boolean canOpenHostConnection = tryToConnectHost(agentInfo);
            if (!canOpenHostConnection) {
                return false;
            }

            status = agentStatusDAO.getStatusByPK(agentInfo.getAgentStatusPk());
            String scheduleType = AgentUtil.getScheduleType(agentInfo);
            String scheduleInterval = AgentUtil.getScheduleInterval(agentInfo);
            
            if (EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue().equals(status.getAgentStatus()) || EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue().equals(status.getAgentStatus())) {
                String message = AgentUtil.getAgentStatusMessage(status,agentInfo);
                agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    message);
                return false;
            }
            if (!licenseVerification(agentInfo)) {
                return false;
            }

            status.setLastRunTime(dateUtils.getCurrentDBDate());

            if (EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(status.getAgentStatus())) {
                status.setNextStartTime(AgentUtil.calculateNextRunTime(null, scheduleType, scheduleInterval, dateUtils.getCurrentDBDate()));
                status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue());
            }
            agentStatusDAO.update(status);

            purgeRecordsForAgent(agentInfo);
            response = processAgent(agentInfo);

            if (shouldRunInterfaceToTipQA(agentProcessRequest.getInterfaceType())) {
                response = interfaceToTipQaService.processAgent(agentInfo) && response;
            }
        } catch (Exception e) {
            String stackTraceMessage = "";
            stackTraceMessage = com.tiptech.tipqadatamodel.util.AgentUtil.getStackTraceMessage(e);           
            agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Failed to process Agent " + agentInfo.getAgentType(), stackTraceMessage);
        } finally {
            if (status != null && EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue().equals(status.getAgentStatus())) {
                status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue());
                agentStatusDAO.update(status);
            }
        }


        return response;
    }

    private Boolean shouldRunInterfaceToTipQA(String interfaceType) {
        List<String> interfaceToTipQAList = new ArrayList<String>();
        interfaceToTipQAList.add(EnumTypes.INTERFACE_TYPE.DELTEKTOQA.getValue());
        interfaceToTipQAList.add(EnumTypes.INTERFACE_TYPE.ORACLETOQA.getValue());
        interfaceToTipQAList.add(EnumTypes.INTERFACE_TYPE.SAPTOQA.getValue());
        interfaceToTipQAList.add(EnumTypes.INTERFACE_TYPE.INFORTOQA.getValue());

        if (interfaceToTipQAList.contains(interfaceType)) {
            return true;
        }
        return false;
    }


    public Boolean processAgent(AgentInfoDTO agentInfo) throws Exception {

        Boolean response = false;
        long logId = 0L;

        String agentType = agentInfo.getAgentType();

        try {
            
            String startingLog = AgentUtil.getStartingLog(agentInfo); 
           
            logId = agentLog.pushAgentLogHeader(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, startingLog,true);
            switch (EnumTypes.BACKGROUND_AGENT.getType(agentType)) {
                case ASL:
                case ASL_OUT:
                    response = processAgentASL(agentInfo, logId);
                    break;
                case RCEIVER_OUT:
                    response = processAgentReceiverOut(agentInfo, logId);
                    break;
                case BOM:
                    response = processAgentBom(agentInfo, logId);
                    break;
                case COMMODITY:
                    response = processAgentCommodity(agentInfo, logId);
                    break;
                case CONTRACT:
                    response = processAgentProject(agentInfo, logId);
                    break;
                case CUSTOMER:
                    response = processAgentCustomer(agentInfo, logId);
                    break;
                case ITEM_MASTER:
                    response = processAgentItemMaster(agentInfo, logId);
                    break;
                case PO_LINE:
                    response = processAgentPoLine(agentInfo, logId);
                    break;
                case RI_ROUTINGS:
                    response = processAgentRiROutings(agentInfo, logId);
                    break;
                case RECEIVER:
                    response = processAgentReceiver(agentInfo, logId);
                    break;
                case REPAIR_ORDER:
                    response = processAgentRepairOrder(agentInfo, logId);
                    break;
                case ROUTING:
                    response = processAgentRouting(agentInfo, logId);
                    break;
                case VENDOR:
                    response = processAgentVendor(agentInfo, logId);
                    break;
                case WORK_ORDER:
                    response = processAgentWorkOrder(agentInfo, logId);
                    break;
                case DEPARTMENT:
                    response = processAgentDepartment(agentInfo, logId);
                    break;
		        case OPERATION:
                    response = processAgentOperation(agentInfo, logId);
                    break;
                case WORK_CENTER:
                    response = processAgentWorkCenter(agentInfo, logId);
                    break;
                case PERSONNEL:
                    response = processAgentPersonnel(agentInfo, logId);
                case ESCALATION:
                    response = processAgentEscalation(agentInfo, logId);
                    break;
                case RIWARNING:
                    response = processAgentRiWarning(agentInfo, logId);
                    break;
                case SR_MONTHLY_RESULT:
                    response = processAgentSrMonthlyResult(agentInfo, logId);
                    break;
                case DPM_RESULTS:
                    response = processAgentDpmResults(agentInfo, logId);
                    break;
                case PODETAIL:
                    response = processAgentPODetail(agentInfo, logId);
                    break;
                case INVENTORY:
                    response = processAgentInventory(agentInfo,logId);
                    break;
                case MATERIAL_TRANSACTIONS:
                    response = processAgentMaterialTransactions(agentInfo,logId);
                    break;
                case AUTOSAMP:
                    response = processAgentAutoSamp(agentInfo, logId);
                    break;
                case VENDOR_APPROVAL:
                    response = processAgentVendorApproval(agentInfo, logId);
                    break;
                case SN_ASSIGN:
                    response = processAgentSnAssign(agentInfo, logId);
                case MANUFACTURING:
                    response = processAgentManufacturing(agentInfo, logId);
                    break;
		        case SN_ASSING_OUT:
                    response = processAgentSnAssignOut(agentInfo, logId);
                    break;
                default:
                    logger.error(agentInfo.getAgentType() + ": Invalid Agent Type!");
                    break;
            }

            
            String completionLog = AgentUtil.getCompletionLog (agentInfo);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, completionLog,true);

        } catch (Exception e) {
            String exceptionMessage = AgentUtil.getErrorLog(agentInfo) ;
            String stackTraceMessage = "";
            stackTraceMessage = com.tiptech.tipqadatamodel.util.AgentUtil.getStackTraceMessage(e);
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, exceptionMessage + "Exception: " + e.getMessage(), stackTraceMessage);
            logger.error(e);
        }

        return response;
    }

    Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentBom(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentCommodity(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentCustomer(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentItemMaster(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentPoLine(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentProject(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentRepairOrder(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentReceiver(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentRiROutings(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentRouting(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentVendor(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentWorkOrder(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentDepartment(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentOperation(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentWorkCenter(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentPersonnel(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentReceiverOut(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }
    
    Boolean processAgentEscalation(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentRiWarning(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentSrMonthlyResult(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }
    
    Boolean processAgentDpmResults(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentPODetail(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentInventory(AgentInfoDTO agentInfoDTO, long logId) throws Exception {
        return true;
    }
    
    Boolean processAgentMaterialTransactions(AgentInfoDTO agentInfoDTO, long logId) throws Exception {
        return true;
    } 

    Boolean processAgentAutoSamp(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentVendorApproval(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentSnAssign(AgentInfoDTO agentInfoDTO, long logId) throws Exception{
        return true;

    }
    
    Boolean processAgentManufacturing(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentSnAssignOut(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    private void purgeRecordsForAgent(AgentInfoDTO agentInfo) {
        agentInfo.getAgentType();
        List<String> tables = null;  // TODO: get the only the header tables
        for(String table: tables) {
            purgeRecords(table);
        }
    }

    private void purgeRecords(String tableName) {
        StringBuilder sb = new StringBuilder();
        //        Map<String, List<String>> tableRelations = getRelatedTables(tableName);
        sb.append(" DELETE FROM ").append(tableName);
        sb.append(" WHERE R_STATUS = 'C'");
        sb.append(" AND BUSINESS_UNIT = :businessUnit");
        List<String> joinColumns = getJoinColumns(tableName);
        List<String> relatedTables = getChildTables(tableName);
        if(!relatedTables.isEmpty()) {
            sb.append(" AND NOT EXISTS(");
            sb.append(getConcatedChildSql(relatedTables, tableName, joinColumns));
            sb.append(")");
        }

        for(String table : relatedTables) {
            purgeRecords(table);
        }
    }

    private String getWhereClause(String tableName, String parentTableName, List<String> parentJoinColumns) {
        StringBuilder sb = new StringBuilder();
        String firstCol = parentJoinColumns.get(0);
        sb.append(" SELECT ").append(tableName).append(".").append(firstCol).append(" FROM ").append(tableName);
        sb.append(" WHERE BUSINESS_UNIT = :businessUnit");
        parentJoinColumns.forEach(column -> {
            sb.append(" AND ").append(tableName).append(".").append(column);
            sb.append(" = ").append(parentTableName).append(".").append(column);
        });

        List<String> childTables = getChildTables(tableName);
        if(childTables == null || childTables.isEmpty()) {
            sb.append(" AND R_STATUS = 'E'");
        } else {
            sb.append(" AND R_STATUS = 'E' OR EXISTS (");
            List<String> joinColumns = getJoinColumns(tableName);
            sb.append(getConcatedChildSql(childTables, tableName, joinColumns));
            sb.append("))");
        }

        return sb.toString();
    }

    private String getConcatedChildSql(List<String> childTables, String tableName, List<String> joinColumns) {
        List<String> childTableSqls = new ArrayList<>();
        childTables.forEach(table -> {
            childTableSqls.add(getWhereClause(table, tableName, joinColumns));
        });

        return String.join(" Union ", childTableSqls);
    }

    private List<String> getChildTables(String tableName) {
        List<String> tables= new ArrayList<>();
        // todo: add more header/parent tables of the inbound agents
        switch (tableName) {
            case "STG_BOM_UPPER":
                tables.add("STG_BOM_LOWER");
                break;
            case "STG_WORK_ORDER":
                tables.add("STG_BOM_UPPER");
                tables.add("STG_WO_PICK_LIST");
                tables.add("STG_WORK_ORDER_ROUTE_HEADER");
                tables.add("STG_WORK_ORDER_CUSTOMER");
                break;
            case "STG_WORK_ORDER_ROUTE_HEADER":
                tables.add("STG_WORK_ORDER_OPERATION_STEPS");
                break;
            default:
                break;
        }

        return tables;
    }

    private List<String> getJoinColumns(String tableName) {
        List<String> columns = new ArrayList<>();
        // todo: add more header/parent tables of the inbound agents
        switch (tableName) {
            case "STG_BOM_UPPER":
                columns.add("BOM_UPPER_ID");
                break;
            case "STG_WORK_ORDER":
                columns.add("WORK_ORDER");
                columns.add("BUSINESS_UNIT");
                break;
            case "STG_WORK_ORDER_ROUTE_HEADER":
                columns.add("WORK_ORDER_ROUTE_HEADER_ID");
                break;
            default:
                break;
        }

        return columns;
    }
}
