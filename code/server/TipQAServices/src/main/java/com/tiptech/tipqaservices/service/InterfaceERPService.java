// LINT_TAG B75BEB45C0B22A00BA74C2C4C6C1D39732545ADCD579C25D6FED9E76C87AF52E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.tiptech.tipqadatamodel.dao.AgentStatusDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceOracleToTipQaDAO;
import com.tiptech.tipqadatamodel.domain.GAgentStatus;
import com.tiptech.tipqadatamodel.domain.GInterfaceProfile;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.JsonHelper;
import com.tiptech.tipqaservices.dto.LicenseRequestDTO;
import com.tiptech.tipqaservices.dto.LicenseResponseDTO;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagKeys;
import com.tiptech.tipqaservices.service.featureflag.FeatureFlagService;
import com.tiptech.tipqaservices.util.AgentUtil;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import jakarta.servlet.ServletContext;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;

/**
 * @author muntasir
 */
@Service(value = "InterfaceERPService")
@Scope("singleton")
public class InterfaceERPService extends BaseBackgroundService {

    @Autowired
    InterfaceDAO interfaceDAO;

    @Autowired
    InterfaceOracleToTipQaDAO interfaceOracleToTipQaDAO;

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

    @Autowired
    private InterfacePurgeRecordService interfacePurgeRecordService;

    @Autowired
    private InterfaceService interfaceService;

    @Autowired
    private InterfaceAgentNotificationService interfaceAgentNotificationService;

    @Autowired
    private VersionInfoService versionInfoService;

    @Autowired
    private FeatureFlagService featureFlagService;

    final static Logger logger = LogManager.getLogger(InterfaceERPService.class);

    private static final ConcurrentHashMap<String, Long> hostFailureTimestamps = new ConcurrentHashMap<>();
    private static final long HOST_FAILURE_COOLDOWN_MS = 5 * 60 * 1000L; // 5 minutes

    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {

        Boolean response = false;
        AgentInfoDTO agentInfo = interfaceDAO.getAgentInfo(request.getBusinessUnit(),
                request.getMrpType(), request.getAgentType(), request.getInterfaceType());
        if ((EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue().equals(agentInfo.getAgentStatus()))) {
            GAgentStatus status;
            try {
                status = agentStatusDAO.getStatusByPK(agentInfo.getAgentStatusPk());
                status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.RUNONCE.getValue());
                agentStatusDAO.update(status);

                response = processAgent(request, agentInfo);
            } finally {
                status = agentStatusDAO.getStatusByPK(agentInfo.getAgentStatusPk());

                status.setLastRunTime(dateUtils.getCurrentUTCDate());
                status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue());
                agentStatusDAO.update(status);

            }

        } else {
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    agentInfo.getAgentType() + " is already in RunOnce state. Previous one should be stopped before running again.");
        }

        return response;
    }

    public Boolean processScheduledAgent(AgentProcessRequestDTO request) throws Exception {
        Boolean response = false;
        AgentInfoDTO agentInfo = null;
        try {
            agentInfo = interfaceDAO.getAgentInfo(request.getBusinessUnit(),
                    request.getMrpType(), request.getAgentType(), request.getInterfaceType());
            if(agentInfo != null && "F".equals(agentInfo.getEnableAgent())) {
                logger.log(Level.DEBUG, " The AGENT INFORMATION is : " + agentInfo);
                logger.log(Level.DEBUG, "Agent is disabled.");
                return response;
            }
            if(agentInfo != null) {
                logger.log(Level.DEBUG, " The AGENT INFORMATION is : " + agentInfo);
                response = processAgent(request, agentInfo);
            }

        } catch (Exception ex) {
            logger.error("InterfaceERPService.processScheduledAgent Exception ", ex);
            if (agentInfo != null) {
                String stackTraceMessage = "";
                stackTraceMessage = com.tiptech.tipqadatamodel.util.AgentUtil.getStackTraceMessage(ex);
                agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "Failed to process Agent " + agentInfo.getAgentType(), stackTraceMessage);
            }

        } finally {

        }

        return response;
    }

    private Boolean tryToConnectHost(AgentInfoDTO agentInfo) throws Exception {
        if(!updateConnectionIfNecessary(agentInfo)) {
            return false;
        };

        Boolean noNeedToTestConnection = (agentInfo.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.CRONS.getValue()))
                || (agentInfo.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.REPORTS.getValue()))
                || (agentInfo.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.HOSTTOQA.getValue()));

        if (noNeedToTestConnection) {
            return true;
        }

        String hostKey = agentInfo.getBusinessUnit() + "_" + agentInfo.getMrpType();
        Long lastFailure = hostFailureTimestamps.get(hostKey);
        if (lastFailure != null && (System.currentTimeMillis() - lastFailure) < HOST_FAILURE_COOLDOWN_MS) {
            logger.log(Level.DEBUG, "Host recently unreachable, skipping connection attempt: " + hostKey);
            return false;
        }

        // 3 time while loop, how to determine connection is not available, and how to reconnect
        int reConnectTry = 0;
        boolean canOpen = false;
        while (reConnectTry < 3) {
            if(com.tiptech.tipqadatamodel.util.AgentUtil.isAgentUsingRestService(agentInfo.getMrpType(), agentInfo.getMrpVersion())) {
                canOpen = checkRestConnection(agentInfo);
            } else {
                canOpen = checkDbConnection(agentInfo);
            }
            if(canOpen){
                break;
            }
            Thread.sleep(5000);
            reConnectTry++;
        }

        if (!canOpen) {
            hostFailureTimestamps.put(hostKey, System.currentTimeMillis());
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Can not Connect to host. Tried 3 times");
        } else {
            hostFailureTimestamps.remove(hostKey);
        }

        return canOpen;
    }

    private boolean checkRestConnection(AgentInfoDTO agentInfo) throws Exception {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        if(interfaceProfile == null) {
            return false;
        }
        boolean response = false;
        switch (agentInfo.getMrpType()) {
            case "SAP":
                response = checkRestConnectionForSAP(agentInfo, interfaceProfile);
                break;
            case "DELTEK":
                response = checkRestConnectionForDeltek(agentInfo, interfaceProfile);
                break;
            case "D365":
                response = checkRestConnectionForD365(agentInfo, interfaceProfile);
                break;
            default:
                break;

        }
        return response;
    }

    private Boolean checkRestConnectionForDeltek(AgentInfoDTO agentInfo, InterfaceProfileToBuDTO interfaceProfile) throws Exception {
        DeltekRestConnectionRequestDTO restConnectionRequestDTO = new DeltekRestConnectionRequestDTO();
        restConnectionRequestDTO.setUsername(interfaceProfile.getSchemaName());
        restConnectionRequestDTO.setPassword(interfaceProfile.getSchemaPassword());
        restConnectionRequestDTO.setWebServiceUrl(interfaceProfile.getDbConnUrl());

// we are not using rest service for now.
//        JsonNode erpProperties = JsonHelper.stringToJSON(interfaceProfile.getErpPropertiesString());
//        if(!erpProperties.isNull()) {
//            restConnectionRequestDTO.setAuthorizationType(erpProperties.has("authorizationType") ?  erpProperties.get("authorizationType").asText() : null);
//            restConnectionRequestDTO.setSessionTokenRequestUrl(erpProperties.has("sessionTokenRequestUrl") ? erpProperties.get("sessionTokenRequestUrl").asText() : null);
//            restConnectionRequestDTO.setSamlTokenRequestUrl(erpProperties.has("samlTokenRequestUrl") ?  erpProperties.get("samlTokenRequestUrl").asText() : null);
//            restConnectionRequestDTO.setRedirectUrl( erpProperties.has("redirectUrl") ? erpProperties.get("redirectUrl").asText() : null);
//        }
        BaseDTO response = interfaceService.testRestConnection(restConnectionRequestDTO);
        if(!"Connection Success!".equals(response.getMessage())) {
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Can not connect to host :" + response.getMessage()+"\n Trying To Reconnect ");
            return false;
        }
        return true;
    }

    private boolean checkRestConnectionForSAP(AgentInfoDTO agentInfo, InterfaceProfileToBuDTO interfaceProfile) throws Exception {

        RestConnectionRequestDTO restConnectionRequestDTO = new RestConnectionRequestDTO();
        restConnectionRequestDTO.setUsername(interfaceProfile.getSchemaName());
        restConnectionRequestDTO.setPassword(interfaceProfile.getSchemaPassword());
        restConnectionRequestDTO.setWebServiceUrl(interfaceProfile.getDbConnUrl());
        if(agentInfo.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.SAPTOQA.getValue()) || agentInfo.getInterfaceType().equals(EnumTypes.INTERFACE_TYPE.QATOSAP.getValue())) {
            JsonNode erpProperties = JsonHelper.stringToJSON(interfaceProfile.getErpPropertiesString());
            // Bug 2701716: same leading-zero trimming defect as InterfaceSAPService — asLong()
            // silently drops leading zeros (e.g. "040" -> "40"), so the pre-flight connection
            // test pings the wrong SAP client. Use the exact configured string when the flag is on.
            String sapClientIdForPing = featureFlagService.isEnabled(FeatureFlagKeys.SAP_CLIENT_ID_LEADING_ZERO_FIX)
                    ? erpProperties.get("sapClientId").asText()
                    : String.valueOf(erpProperties.get("sapClientId").asLong());
            restConnectionRequestDTO.setTestUrl("/sap/bc/ping?sap-client=" + sapClientIdForPing);
        }
        BaseDTO response = interfaceService.testRestConnection(restConnectionRequestDTO);
        if(!"Connection Success!".equals(response.getMessage())) {
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Can not connect to host :" + response.getMessage()+"\n Trying To Reconnect ");
            return false;
        }
        return true;
    }
    
    private boolean checkRestConnectionForD365(AgentInfoDTO agentInfo, InterfaceProfileToBuDTO interfaceProfile) throws Exception {
    
        D365RestConnectionRequestDTO restConnectionRequestDTO = new D365RestConnectionRequestDTO();
        restConnectionRequestDTO.setWebServiceUrl(interfaceProfile.getDbConnUrl());
        restConnectionRequestDTO.setErpProperties(interfaceProfile.getErpPropertiesString());
        
        BaseDTO response = interfaceService.testD365RestConnection(restConnectionRequestDTO);
        if(!"Connection Success!".equals(response.getMessage())) {
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Can not connect to host :" + response.getMessage()+"\n Trying To Reconnect ");
            return false;
        }
        return true;
    }

    private boolean checkDbConnection(AgentInfoDTO agentInfo) throws Exception {
        SessionFactory sessionFactory = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        if(sessionFactory == null) {
            return false;
        }
        boolean canOpen = canConnectionOpen(sessionFactory, agentInfo);
        if (canOpen) {
            return true;
        }
        agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                "Can not Connect to host database. Trying To Reconnect");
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
            case "D365":
                mrpType = "ID365";
                break;
            default :
                break;
        }

        licenseRequestDTO.setModuleId(mrpType);
        String absoluteContextPath = context.getRealPath("");
        LicenseResponseDTO licenseResponseDTO = licenseService.verifyLicense(licenseRequestDTO, absoluteContextPath, null);
        response = isValidLicense(agentInfo, licenseResponseDTO);

        return response;
    }
    private Boolean isValidLicense(AgentInfoDTO agentInfo,LicenseResponseDTO licenseResponseDTO ) throws Exception {
        if(agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.D365.getValue())) {
            return true; // TODO : Complete License.
        }
        if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.ORACLE.getValue())  && (!licenseResponseDTO.isiOracle() || licenseResponseDTO.getMessage()!=null)) {
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "This TIPQA Instance is not licensed for the ORACLE Interface. Please contact Tip Technologies Customer Support");
            return false;
        } else if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.DELTEK.getValue()) && (!licenseResponseDTO.isiDeltek() || licenseResponseDTO.getMessage()!=null)) {
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "This TIPQA Instance is not licensed for the DELTEK Interface. Please contact Tip Technologies Customer Support");
            return false;
        } else if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.SAP.getValue()) && (!licenseResponseDTO.isiSAP() || licenseResponseDTO.getMessage()!=null)) {
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "This TIPQA Instance is not licensed for the SAP Interface. Please contact Tip Technologies Customer Support");
            return false;
        } else if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.TIPQA.getValue()) && (!licenseResponseDTO.isiGeneric() || licenseResponseDTO.getMessage()!=null)) {
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "This TIPQA Instance is not licensed for the GENERIC Interface. Please contact Tip Technologies Customer Support");
            return false;
        } else if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.MANUGISTICS.getValue()) && (!licenseResponseDTO.isiManu() || licenseResponseDTO.getMessage()!=null)) {
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "This TIPQA Instance is not licensed for the MANUGISTICS Interface. Please contact Tip Technologies Customer Support");
            return false;
        } else if (agentInfo.getMrpType().equals(EnumTypes.MRP_TYPE.INFOR.getValue()) && (!licenseResponseDTO.isiInfor() || licenseResponseDTO.getMessage()!=null)) {
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "This TIPQA Instance is not licensed for the INFOR Interface. Please contact Tip Technologies Customer Support");
            return false;
        }

        return true;
    }

    @Override
    public Boolean processAgent(AgentProcessRequestDTO agentProcessRequest, AgentInfoDTO agentInfo) throws Exception {
        Boolean response = false;
        GAgentStatus status = null;

        try {
            status = agentStatusDAO.getStatusByPK(agentInfo.getAgentStatusPk());

            boolean canOpenHostConnection = tryToConnectHost(agentInfo);
            if (!canOpenHostConnection) {
                logger.log(Level.DEBUG, "UNABLE TO OPEN HOST CONNECTION. Returning");
                agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        EnumTypes.ERROR_CODE.HOST_CONNECTION_FAILED.getErrorMsg());
                return false;
            }

            if (EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue().equals(status.getAgentStatus()) ||
                    EnumTypes.BACKGROUND_AGENT_STATUS.STOPPED.getValue().equals(status.getAgentStatus())) {

                String message = AgentUtil.getAgentStatusMessage(status,agentInfo);
                agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    message);
                logger.log(Level.DEBUG, "THE AGENT STATUS IS RUNNING OR STOPPED.");
                return false;
            }
            if (!licenseVerification(agentInfo)) {
                logger.log(Level.DEBUG, "LICENSE VERIFICATION FAILED");
                return false;
            }

            if (EnumTypes.BACKGROUND_AGENT_STATUS.ACTIVE.getValue().equals(status.getAgentStatus())) {
                logger.log(Level.DEBUG, "THE AGENT STATUS IS ACTIVE.");
                status.setNextStartTime(null);
                status.setAgentStatus(EnumTypes.BACKGROUND_AGENT_STATUS.RUNNING.getValue());
                agentStatusDAO.update(status);
            }

            // purge record only for Inbound Agents
            if(shouldPurgeRecords(agentInfo)) {
                logger.log(Level.DEBUG, "ABOUT TO PURGE INTERFACE RECORDS");
                purgeInterfaceRecords(agentInfo);
                logger.log(Level.DEBUG, "DONE PURGING INTERFACE RECORDS");
            }



            logger.log(Level.DEBUG, "ABOUT TO PROCESS AGENT. :"+agentInfo);
            List<InterfaceAgentNotificationDTO> agentNotifications = new ArrayList<>();

            response = processSpecificAgent(agentInfo, agentNotifications);

            if (shouldRunInterfaceToTipQA(agentProcessRequest.getInterfaceType(), agentInfo)) {
                logger.log(Level.DEBUG, "CALLING INTERFACE TO QA SERVICe. :"+agentInfo);
                response = (interfaceToTipQaService.processSpecificAgent(agentInfo, agentNotifications) && ((response != null) ? response:Boolean.FALSE));
            }
            com.tiptech.tipqadatamodel.util.AgentUtil.removeAgentToForceStop(agentInfo);
            interfaceAgentNotificationService.sendAgentNotifications(agentInfo, agentNotifications);

        } catch (Exception e) {
            logger.error("InterfaceERPService.processAgent Exception ", e);
            String stackTraceMessage = "";
            stackTraceMessage = com.tiptech.tipqadatamodel.util.AgentUtil.getStackTraceMessage(e);
            agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "Failed to process Agent " + agentInfo.getAgentType(), stackTraceMessage);
        } finally {
            interfaceService.updateAgentsStatus(agentInfo,false);
        }
        return response;
    }

    private boolean updateConnectionIfNecessary(AgentInfoDTO agentInfo) throws Exception{
        boolean response = true;
        if (agentInfo.getMrpDateRevised() == null) {
            // Skipping the process for CRONS and REPORTS
            return response;
        }
        InterfaceProfileToBuDTO mappedProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        if (mappedProfile == null || agentInfo.getMrpDateRevised().after(mappedProfile.getDateRevised())) {
            //interface profile has been updated since last connection settings
            // needs to create new connection
            try {
                GInterfaceProfile fetched = interfaceDAO.getInterfaceProfileByMrp(agentInfo.getBusinessUnit(),
                        EnumTypes.MRP_TYPE.getType(agentInfo.getMrpType()), agentInfo.getMrpVersion());
                InterfaceProfileToBuDTO updatedProfile = new InterfaceProfileToBuDTO();
                BeanUtils.copyProperties(fetched, updatedProfile);
                updatedProfile.setBusinessUnit(agentInfo.getBusinessUnit());
                response = HostConnectionUtils.generateConnectionFactories(updatedProfile, true);
            } catch (Exception ex) {
                logger.error("InterfaceERPService.updateConnectionIfNecessary Exception ", ex);
                agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Failed to Create connection using latest connection configuration");
                throw ex;
            }
        }
        return response;
    }

    private Boolean shouldRunInterfaceToTipQA(String interfaceType, AgentInfoDTO agentInfo) {
        if (com.tiptech.tipqadatamodel.util.AgentUtil.shouldForceStopAgent(agentInfo)) {
            return false;
        }
        List<String> interfaceToTipQAList = new ArrayList<String>();
        interfaceToTipQAList.add(EnumTypes.INTERFACE_TYPE.DELTEKTOQA.getValue());
        interfaceToTipQAList.add(EnumTypes.INTERFACE_TYPE.ORACLETOQA.getValue());
        interfaceToTipQAList.add(EnumTypes.INTERFACE_TYPE.SAPTOQA.getValue());
        interfaceToTipQAList.add(EnumTypes.INTERFACE_TYPE.INFORTOQA.getValue());
        interfaceToTipQAList.add(EnumTypes.INTERFACE_TYPE.D365TOQA.getValue());

        if (interfaceToTipQAList.contains(interfaceType)) {
            logger.log(Level.DEBUG, "INTERFACE TO QA LIST CONTAINS interface type :"+interfaceType);
            return true;
        }
        return false;
    }


    public Boolean processSpecificAgent(AgentInfoDTO agentInfo, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {

        Boolean response = false;
        long logId = 0L;

        String agentType = agentInfo.getAgentType();

        try {

            String startingLog = AgentUtil.getStartingLog(agentInfo);

            logId = agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, startingLog,true);
            // Get view version from Manifest
            VersionInfoResponse versionInfoResponse = new VersionInfoResponse();
            String warPath = context.getRealPath("");
            String manifestOracleViewVersion = null;
            String manifestCostpointViewVersion = null;
            versionInfoResponse = versionInfoService.getVersionInfo(warPath);
            if (versionInfoResponse.getOracleViewVersion() != null) {
                manifestOracleViewVersion = versionInfoResponse.getOracleViewVersion();
            }
            if (versionInfoResponse.getCostpointViewVersion() != null) {
                manifestCostpointViewVersion = versionInfoResponse.getCostpointViewVersion();
            }
            InterfaceAgentLogDTO interfaceAgentLogDTO = new InterfaceAgentLogDTO(agentInfo, logId, agentNotifications);
            interfaceAgentLogDTO.setManifestOracleViewVersion(manifestOracleViewVersion);
            interfaceAgentLogDTO.setManifestCostpointViewVersion(manifestCostpointViewVersion);
            switch (EnumTypes.BACKGROUND_AGENT.getType(agentType)) {
                case ASL:
                case ASL_OUT:
                    response = processAgentASL(interfaceAgentLogDTO);
                    break;
                case RCEIVER_OUT:
                    response = processAgentReceiverOut(interfaceAgentLogDTO);
                    break;
                case BOM:
                    response = processAgentBom(interfaceAgentLogDTO);
                    break;
                case COMMODITY:
                    response = processAgentCommodity(interfaceAgentLogDTO);
                    break;
                case CONTRACT:
                    response = processAgentProject(interfaceAgentLogDTO);
                    break;
                case CUSTOMER:
                    response = processAgentCustomer(interfaceAgentLogDTO);
                    break;
                case ITEM_MASTER:
                    response = processAgentItemMaster(interfaceAgentLogDTO);
                    break;
                case PO_LINE:
                    response = processAgentPoLine(interfaceAgentLogDTO);
                    break;
                case RI_ROUTINGS:
                    response = processAgentRiROutings(agentInfo, logId);
                    break;
                case RECEIVER:
                    response = processAgentReceiver(interfaceAgentLogDTO);
                    break;
                case REPAIR_ORDER:
                    response = processAgentRepairOrder(interfaceAgentLogDTO);
                    break;
                case ROUTING:
                    response = processAgentRouting(interfaceAgentLogDTO);
                    break;
                case VENDOR:
                    response = processAgentVendor(interfaceAgentLogDTO);
                    break;
                case WORK_ORDER:
                    response = processAgentWorkOrder(interfaceAgentLogDTO);
                    break;
                case DEPARTMENT:
                    response = processAgentDepartment(interfaceAgentLogDTO);
                    break;
		        case OPERATION:
                    response = processAgentOperation(interfaceAgentLogDTO);
                    break;
                case WORK_CENTER:
                    response = processAgentWorkCenter(interfaceAgentLogDTO);
                    break;
                case PERSONNEL:
                    response = processAgentPersonnel(interfaceAgentLogDTO);
                case ESCALATION:
                    response = processAgentEscalation(agentInfo, logId);
                    break;
                case RIWARNING:
                    response = processAgentRiWarning(agentInfo, logId);
                    break;
                case SR_MONTHLY_RESULT:
                    response = processAgentSrMonthlyResult(agentInfo, logId);
                    break;
                case SR_LETTER_DISTRIBUTION:
                    response = processAgentSrLetterDistribution(agentInfo, logId);
                    break;
                case DPM_RESULTS:
                    response = processAgentDpmResults(agentInfo, logId);
                    break;
                case PODETAIL:
                    response = processAgentPODetail(agentInfo, logId);
                    break;
                case INVENTORY:
                    response = processAgentInventory(interfaceAgentLogDTO);
                    break;
                case MATERIAL_TRANSACTIONS:
                    response = processAgentMaterialTransactions(interfaceAgentLogDTO);
                    break;
                case AUTOSAMP:
                    response = processAgentAutoSamp(agentInfo, logId);
                    break;
                case VENDOR_APPROVAL:
                    response = processAgentVendorApproval(interfaceAgentLogDTO);
                    break;
                case SN_ASSIGN:
                    response = processAgentSnAssign(interfaceAgentLogDTO);
		        case SN_ASSING_OUT:
                    response = processAgentSnAssignOut(interfaceAgentLogDTO);
                    break;
                case PO_CLAUSE:
                    response = processAgentPoClause(interfaceAgentLogDTO);
                    break;
                case LABOR_DATA_SYNC:
                    response = processAgentLaborDataSync(agentInfo, logId);
                    break;
                case RECEIVER_STOCK:
                    response = processAgentReceiverStock(interfaceAgentLogDTO);
                    break;
                default:
                    logger.error(agentInfo.getAgentType() + ": Invalid Agent Type!");
                    break;
            }
            addAgentCompletionLogAndSummaryLog(agentInfo, interfaceAgentLogDTO, logId);
        } catch (Exception e) {
            String exceptionMessage = AgentUtil.getErrorLog(agentInfo) ;
            String stackTraceMessage = "";
            stackTraceMessage = com.tiptech.tipqadatamodel.util.AgentUtil.getStackTraceMessage(e);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, exceptionMessage + "Exception: " + e.getMessage(), stackTraceMessage);
            logger.error(e);
        }
        return response;
    }

    private void addAgentCompletionLogAndSummaryLog(AgentInfoDTO agentInfo, InterfaceAgentLogDTO agentLogDto, long logId) throws Exception {
        String completionLog = AgentUtil.getCompletionLog (agentInfo);
        agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, completionLog, true);
        List<AgentLogDTO> logs = new ArrayList<>();
        for(ProcessedStgRecordCountDTO stgRecordCount: agentLogDto.getProcessedStgRecordCountList()) {
            if(stgRecordCount.getTotalProcessedRecord() > 0) {
                String summaryLogForAgent = generateSummaryLog(stgRecordCount.getAgentName(), stgRecordCount.getTotalProcessedRecord());
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING, summaryLogForAgent, logs);
            }
        }
        if(logs.size() > 0) {
            agentLog.pushAgentLog(logs, true);
        }
        return;
    }

    private String generateSummaryLog(String agentName, int recordCount) {
        return agentName + ": Staged " + recordCount + " Records";
    }

    private void purgeInterfaceRecords(AgentInfoDTO agentInfo) throws Exception {
        long logId = 0L;
        try {
            logId = agentLog.pushFirstAgentLog(agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Started Purging Record");
            interfacePurgeRecordService.purgeRecordsForAgent(agentInfo, logId);
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,  "Completed Purging Record");
        } catch (Exception e) {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceERPService.purgeInterfaceRecords Exception: " + e.getMessage());
            logger.error("InterfaceERPService.purgeInterfaceRecords Exception ", e);
        }
    }

    public void logExceptionForAgent(Exception ex, String functionName, InterfaceAgentLogDTO logDTO) throws Exception {
        String stackTrace =  com.tiptech.tipqadatamodel.util.AgentUtil.getStackTraceMessage(ex);
        String errorMessage = functionName + " Exception: " + ex.getMessage();
        agentLog.addNextAgentLog(logDTO.getAgentInfo(), logDTO.getLogId(), EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, errorMessage, logDTO.getLogs(), stackTrace);
        interfaceAgentNotificationService.handleAgentNotifications(errorMessage, null, logDTO.getAgentNotifications());
        logger.error(functionName + " Exception: ", ex);
    }

    public String getInterfaceTimeZoneId(AgentInfoDTO agentInfo) {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        return interfaceProfile.getTimeZoneId();
    }

    public void completeAgentLogForAgent(String AgentName, InterfaceAgentLogDTO logDTO) throws Exception {
        agentLog.pushAgentLog(logDTO.getLogs(), true);
        agentLog.pushNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed " + AgentName);
    }


    Boolean processAgentASL(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentBom(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentCommodity(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentCustomer(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentItemMaster(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentPoLine(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentProject(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentRepairOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentReceiver(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentRiROutings(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentRouting(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentVendor(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentWorkOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentDepartment(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentOperation(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentWorkCenter(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentPersonnel(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentReceiverOut(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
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

    Boolean processAgentSrLetterDistribution(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentDpmResults(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentPODetail(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentInventory(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentMaterialTransactions(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentAutoSamp(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentVendorApproval(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentSnAssign(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception{
        return true;

    }

    Boolean processAgentManufacturing(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentSnAssignOut(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentPoClause(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    Boolean processAgentLaborDataSync(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }

    Boolean processAgentReceiverStock(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        return true;
    }

    private Boolean shouldPurgeRecords(AgentInfoDTO agentInfo) {
        return agentInfo.getInterfaceType().contains("TOQA")
                || (agentInfo.getInterfaceType().equals("CRONS")
                && EnumTypes.BACKGROUND_AGENT.getType(agentInfo.getAgentType()) == EnumTypes.BACKGROUND_AGENT.ESCALATION);
    }

}
