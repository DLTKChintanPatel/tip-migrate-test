// LINT_TAG DF176073B5B68EE9BA180452034E6BC36F69D9E29DAF2E0FF275C72FD007C48E
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDispDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDeltekViewsToTipQaDAO;
import com.tiptech.tipqadatamodel.dao.RiTransactDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.SrPartNumberStatusDAO;
import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
import com.tiptech.tipqadatamodel.domain.DeltekToQAOptions;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GHostReceiverStatus;
import com.tiptech.tipqadatamodel.domain.GHostSerialAssignments;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GHostTransactStatus;
import com.tiptech.tipqadatamodel.domain.GHostVendorPartStatus;
import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.QAToDeltekOptions;
import com.tiptech.tipqadatamodel.domain.RiTransact;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.TipQaAslOut;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.MmmsrltInvttrnlnsrltCommon;
import com.tiptech.tipqaservices.dto.RcminspInsphdrQcinspections;
import com.tiptech.tipqaservices.dto.RcminspInsplnInspdetails;
import com.tiptech.tipqaservices.dto.RcminspInsplnrejRejectioninf;
import com.tiptech.tipqaservices.dto.CpwwsgenericmoduleServiceClientBaseResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import java.net.ConnectException;

import static java.util.Objects.isNull;

@Service(value = "InterfaceTipQaToDeltekService")
@Scope("singleton")
public class InterfaceTipQaToDeltekService extends InterfaceDeltekService {
    final static Logger logger = LogManager.getLogger(InterfaceTipQaToDeltekService.class);

    @Autowired
    InterfaceDAO interfaceDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private SupplierStatusCodesDAO supplierStatusCodesDAO;

    @Autowired
    private SrPartNumberStatusDAO srPartNumberStatusDAO;

    @Autowired
    private CpwwsgenericmoduleServiceClient cpwwsgenericmoduleServiceClient;

    @Autowired
    private GHostTransDAO gHostTransDAO;

    @Autowired
    private SnProcDAO snProcDAO;

    @Autowired
    private GHostTransDispDAO gHostTransDispDAO;

    @Autowired
    private InspectionDAO inspectionDAO;


    @Autowired
    private RiTransactDAO riTransactDAO;

    @Autowired
    private InterfaceDeltekViewsToTipQaDAO interfaceDeltekToTipQaDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private InterfaceAgentNotificationService interfaceAgentNotificationService;

    @Autowired
    private UtilService utilService;

    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {
        return super.processAgentOnce(request);
    }

    @Override
    Boolean processAgentVendorApproval(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = true;

        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;

            if(deltekOptions.companyID == null || deltekOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Vendor Approval filter 'companyID' is empty");
                return false;
            }

            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Fetching Host Vendor Status Records.", logs);

            List<GHostVendorStatus> vendorApprovalList = supplierStatusCodesDAO
                    .getVendorApprovalRecords(agentInfo.getBusinessUnit(), deltekOptions.companyID);

            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Found "+vendorApprovalList.size()+" records.", logs);

            boolean isSuccess = true;

            for(GHostVendorStatus vendorApproval: vendorApprovalList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }

                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Processing vendor approval record: (VNumber= " + vendorApproval.getVNumber() +
                                ", VStatus= " + vendorApproval.getVStatus() + ")", logs);
                isSuccess = processSingleVendorApprovalRecord(vendorApproval, interfaceAgentLogDTO);

                if(!isSuccess) {
                    break;
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceTipQaToDeltekService.processAgentVendorApproval", interfaceAgentLogDTO);
            response = false;
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
        return response;
    }

    @Override
    Boolean processAgentASL(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = true;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();

        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Fetching Host TipQA ASL Status Records.", logs);

        try {
            QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;

            if (deltekOptions.companyID == null || deltekOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "TipQA ASL Approval filter 'companyID' is empty");
                return false;
            }
            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            List<TipQaAslOut> tipQaASLRecords = srPartNumberStatusDAO
                    .getTipQAASLRecords(agentInfo.getBusinessUnit(), deltekOptions.companyID, agentInfo.getMrpType(), interfaceTimeZoneId);

            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Found " + tipQaASLRecords.size() + " records.", logs);

            boolean isSuccess = true;

            for (TipQaAslOut tipQaAslOut : tipQaASLRecords) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }

                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Processing TipQA ASL record: (TransId= " + tipQaAslOut.getTransId() +
                                ", PartNumber= " + tipQaAslOut.getPartNumber() + ", supplierNumber= " + tipQaAslOut.getSupplierNumber() +
                                ", TransType= " + tipQaAslOut.getTransType() + ")", logs);
                isSuccess = processSingleTipQaAslRecord(tipQaAslOut, interfaceAgentLogDTO);
                if(!isSuccess) {
                    break;
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceTipQaToDeltekService.processAgentASL", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("ASL", interfaceAgentLogDTO);
        }
        return response;
    }

    public CpwwsgenericmoduleServiceClientBaseResponseDTO testSoapMethod(String companyId, String systemName, String wsTokenUserName,
                                                                         String wsTokenPassword, String wsTokenType, String vendorId, String soapMethodXml, AgentInfoDTO agentInfo) throws Exception {
        CpwwsgenericmoduleServiceClientBaseResponseDTO soapResponse = null;
        try {
            soapResponse = cpwwsgenericmoduleServiceClient.testSoapMethod(
                    companyId, systemName, wsTokenUserName, wsTokenPassword, wsTokenType, vendorId, soapMethodXml, agentInfo);

            soapResponse.setSuccess(soapResponse.getMessage().toLowerCase().contains("row not found") ? true: false);
            soapResponse.setSoapMethodResponse(soapResponse.getMessage());

//            switch(soapResponse.getSeverity()) {
//                case WARNING:
//                case SUCCESS:
//                case ERROR:
//                    isConnectionEstablished = true;
//                    break;
//                default:
//                    break;
//            }

        } catch (Exception ex) {
            ex.printStackTrace();
            soapResponse = new CpwwsgenericmoduleServiceClientBaseResponseDTO();
            soapResponse.setSuccess(false);
            soapResponse.setSoapMethodResponse(ex.getMessage());
            //throw ex;
        }

        return soapResponse;
    }

    public static BaseDTO fetchSoapMethodXml() throws Exception {
        BaseDTO response = new BaseDTO();
        response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        try {
            response.setMessage(CpwwsgenericmoduleServiceClient.processXMLStringForDocumentOfTestSoapConnection("TESTVENDOR"));
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        } catch (Exception ex) {
            throw ex;
        }

        return response;
    }

    private boolean processSingleVendorApprovalRecord(GHostVendorStatus vendorApproval, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String uniqueIdentifier = "Vendor Approval - VNumber: " + vendorApproval.getVNumber() + ", VStatus: " + vendorApproval.getVStatus();
        boolean deltekRequestComplete = false;
        try {
            CpwwsgenericmoduleServiceClientBaseResponseDTO soapResponse = cpwwsgenericmoduleServiceClient.updateVendorApproval(
                    vendorApproval.getVNumber(), vendorApproval.getVStatus(), vendorApproval.getHostOrganization(), agentInfo);
            switch(soapResponse.getSeverity()) {
                case WARNING:
                    vendorApproval.setErrorMsg(soapResponse.getMessage());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                case SUCCESS:
                    vendorApproval.setTranstat("C");
                    break;
                case ERROR:
                    vendorApproval.setTranstat("E");
                    vendorApproval.setErrorMsg(soapResponse.getMessage());
                    interfaceAgentNotificationService.handleAgentNotifications(vendorApproval.getErrorMsg(), uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    break;
                default:
                    break;
            }
            deltekRequestComplete = true;
        } catch (Exception ex) {
            if (ex instanceof ConnectException || (ex.getCause() != null && ex.getCause() instanceof ConnectException)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "No Host System connectivity detected, skipping record processing. Please have your admin check connectivity before the next run.",
                        logs);
                return false;
            } else {
                String errorMessage = "";
                if (deltekRequestComplete == false) {
                    errorMessage = "InterfaceTipQaToDeltekService.processSingleVendorApprovalRecord Exception(while making soap request): " + ex.getMessage();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, errorMessage, logs, AgentUtil.getStackTraceMessage(ex));
                } else {
                    errorMessage = "InterfaceTipQaToDeltekService.processSingleVendorApprovalRecord Exception(while saving data in TIPQA): " + ex.getMessage();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, errorMessage, logs, AgentUtil.getStackTraceMessage(ex));
                }
                logger.error("InterfaceTipQaToDeltekService.processSingleVendorApprovalRecord Exception "
                        + (deltekRequestComplete ? "(while saving data in TIPQA)" : "(while making soap request)"), ex);
                vendorApproval.setTranstat("E");
                vendorApproval.setErrorMsg(errorMessage);
                interfaceAgentNotificationService.handleAgentNotifications(errorMessage, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
            }
        }
        supplierStatusCodesDAO.updateGHostVendorStatus(vendorApproval);
        return true;
    }

    private boolean processSingleTipQaAslRecord(TipQaAslOut tipQaAslOut, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        long logId = interfaceAgentLogDTO.getLogId();

        String uniqueIdentifier = "TipQA ASL - Part Number: " + tipQaAslOut.getPartNumber()
                + ", Supplier Number: " + tipQaAslOut.getSupplierNumber() + ", Trans Type: " + tipQaAslOut.getTransType();
        try {
            CpwwsgenericmoduleServiceClientBaseResponseDTO soapResponse = cpwwsgenericmoduleServiceClient.updateTipQaAsl(
                    tipQaAslOut.getPartNumber(), tipQaAslOut.getPartRevision(), tipQaAslOut.getPnAslStatus(), tipQaAslOut.getSupplierNumber(), tipQaAslOut.getTransType(), tipQaAslOut.getHostOrganizationAsl(), agentInfo);
            switch (soapResponse.getSeverity()) {
                case WARNING:
                    tipQaAslOut.setErrorMsg(soapResponse.getMessage());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                case SUCCESS:
                    tipQaAslOut.setTranstat("C");
                    break;
                case ERROR:
                    tipQaAslOut.setTranstat("E");
                    tipQaAslOut.setErrorMsg(soapResponse.getMessage());
                    interfaceAgentNotificationService.handleAgentNotifications(tipQaAslOut.getErrorMsg(), uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    break;
                default:
                    break;
            }
        } catch (Exception e) {
            if (e instanceof ConnectException || (e.getCause() != null && e.getCause() instanceof ConnectException)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "No Host System connectivity detected, skipping record processing. Please have your admin check connectivity before the next run.",
                        logs);
                return false;
            } else {
                String errorMsg = "InterfaceTipQaToDeltekService.processAgentASL Exception: " + e.getMessage();
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, errorMsg, logs, AgentUtil.getStackTraceMessage(e));
                logger.error("InterfaceTipQaToDeltekService.processAgentASL Exception ", e);
                tipQaAslOut.setTranstat("E");
                tipQaAslOut.setErrorMsg(errorMsg);
                interfaceAgentNotificationService.handleAgentNotifications(errorMsg, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
            }
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
        GHostVendorPartStatus gHostVendorPartStatus = new GHostVendorPartStatus();
        PropertyHelper.copyProperties(tipQaAslOut, gHostVendorPartStatus);
        srPartNumberStatusDAO.updateGHostVendorPartStatus(gHostVendorPartStatus);

        return true;
    }

    private boolean processSingleManufacturingRecord(GHostTrans manufacturingRecord, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        boolean deltekRequestComplete = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        long logId = interfaceAgentLogDTO.getLogId();
        String uniqueIdentifier = "Manufacturing Record - Operation Code: " + manufacturingRecord.getOperationCode() + ", Operation Status: " + manufacturingRecord.getOperationStatus();
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);

        try {
            CpwwsgenericmoduleServiceClientBaseResponseDTO soapResponse = cpwwsgenericmoduleServiceClient.updateManufacturing(manufacturingRecord, agentInfo, interfaceTimeZoneId);
            switch (soapResponse.getSeverity()) {
                case WARNING:
                    manufacturingRecord.setErrorMsg(soapResponse.getMessage());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                case SUCCESS:
                    manufacturingRecord.setTranstat("C");
                    break;
                case ERROR:
                    manufacturingRecord.setTranstat("E");
                    manufacturingRecord.setErrorMsg(soapResponse.getMessage());
                    interfaceAgentNotificationService.handleAgentNotifications(manufacturingRecord.getErrorMsg(), uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    break;
                default:
                    break;
            }
            deltekRequestComplete = true;
        } catch (Exception ex) {
            if (ex instanceof ConnectException || (ex.getCause() != null && ex.getCause() instanceof ConnectException)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "No Host System connectivity detected, skipping record processing. Please have your admin check connectivity before the next run.",
                        logs);
                return false;
            } else {
                String errorMsg = "";
                if (!deltekRequestComplete) {
                    errorMsg = "InterfaceTipQaToDeltekService.processSingleManufacturingRecord Exception(while making soap request): " + ex.getMessage();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            errorMsg, logs,
                            AgentUtil.getStackTraceMessage(ex));
                } else {
                    errorMsg = "InterfaceTipQaToDeltekService.processSingleManufacturingRecord Exception(while saving data in TIPQA): " + ex.getMessage();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            errorMsg, logs,
                            AgentUtil.getStackTraceMessage(ex));
                }
                manufacturingRecord.setTranstat("E");
                manufacturingRecord.setErrorMsg(errorMsg);
                logger.error("InterfaceTipQaToDeltekService.processSingleManufacturingRecord Exception "
                        + (deltekRequestComplete ? "(while saving data in TIPQA)" : "(while making soap request)"), ex);

                interfaceAgentNotificationService.handleAgentNotifications(errorMsg, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
            }
        }
        gHostTransDAO.updateGHostTrans(manufacturingRecord);
        return true;
    }

    @Override
    public Boolean processAgentOperation(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
            if (StringHelper.isNullorEmpty(deltekOptions.companyID)) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Manufacturing and Operation filter 'companyID' is empty");
                return false;
            }

            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Fetching Host Manufacturing Records.", logs);

            List<GHostTrans> manufacturingRecordsList = gHostTransDAO.getGHostTransListForManufacturingOutbound(agentInfo.getBusinessUnit(), deltekOptions.companyID, Arrays.asList(new String[]{"SFE"}));
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Found " + manufacturingRecordsList.size() + " records.", logs);

            boolean isSuccess = true;

            for (GHostTrans manufacturingRecord : manufacturingRecordsList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Processing Manufacturing Record: (Operation Code = " + manufacturingRecord.getOperationCode()
                                + ", Operation Status= " + manufacturingRecord.getOperationStatus() + ")", logs);
                isSuccess = processSingleManufacturingRecord(manufacturingRecord, interfaceAgentLogDTO);

                if(!isSuccess) {
                    break;
                }
            }


            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Fetching Host Operation Records.", logs);

            List<GHostTrans> operationInspectionList = gHostTransDAO.getGHostTransListForOperationOutbound(agentInfo.getBusinessUnit(), deltekOptions.companyID);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Found " + operationInspectionList.size() + " records.", logs);

            isSuccess = true;
            for(GHostTrans operationInspection : operationInspectionList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Processing Operation record: (QA Order Number = " + operationInspection.getQaOrderNumber() +
                                ", Operation Code = " + operationInspection.getOperationCode() + ")", logs);

                isSuccess = processSingleOperationRecord(operationInspection, interfaceAgentLogDTO);

                if(!isSuccess) {
                    break;
                }
            }

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceTipQaToDeltekService.processAgentOperation", interfaceAgentLogDTO);
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
        return true;
    }

    private boolean processSingleOperationRecord(GHostTrans operationInsp, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        boolean deltekRequestComplete = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
        String uniqueIdentifier = "Operation - QA Order Number: " + operationInsp.getQaOrderNumber() + ", Operation Code: " + operationInsp.getOperationCode();

        try {
            CpwwsgenericmoduleServiceClientBaseResponseDTO soapResponse = cpwwsgenericmoduleServiceClient.insertOperationInspection(operationInsp, agentInfo, interfaceTimeZoneId);
            switch (soapResponse.getSeverity()) {
                case WARNING:
                    operationInsp.setErrorMsg(soapResponse.getMessage());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                case SUCCESS:
                    operationInsp.setTranstat("C");
                    break;
                case ERROR:
                    operationInsp.setTranstat("E");
                    operationInsp.setErrorMsg(soapResponse.getMessage());
                    interfaceAgentNotificationService.handleAgentNotifications(operationInsp.getErrorMsg(), uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    break;
                default:
                    break;
            }
            deltekRequestComplete = true;
        } catch (Exception ex) {
            if (ex instanceof ConnectException || (ex.getCause() != null && ex.getCause() instanceof ConnectException)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "No Host System connectivity detected, skipping record processing. Please have your admin check connectivity before the next run.",
                        logs);
                return false;
            } else {
                String errorMsg = "";
                if (!deltekRequestComplete) {
                    errorMsg = "InterfaceTipQaToDeltekService.processSingleOperationRecord Exception(while making soap request): " + ex.getMessage();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, errorMsg, logs, AgentUtil.getStackTraceMessage(ex));
                } else {
                    errorMsg = "InterfaceTipQaToDeltekService.processSingleOperationRecord Exception(while saving data in TIPQA): " + ex.getMessage();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, errorMsg, logs, AgentUtil.getStackTraceMessage(ex));
                }
                operationInsp.setTranstat("E");
                operationInsp.setErrorMsg(errorMsg);
                logger.error("InterfaceTipQaToDeltekService.processSingleOperationRecord Exception "
                        + (deltekRequestComplete ? "(while saving data in TIPQA)" : "(while making soap request)"), ex);

                interfaceAgentNotificationService.handleAgentNotifications(errorMsg, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
            }
        }
        gHostTransDAO.saveOrUpdateGHostTrans(operationInsp, false);
        return true;
    }

    @Override
    Boolean processAgentSnAssignOut(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = true;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Fetching Serial Assign Records.", logs);

        try {
            QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;

            if(deltekOptions.companyID == null || deltekOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Host Serial Assign filter 'companyID' is empty");
                return false;
            }

            SnSetup snSetup = snProcDAO.getSnSetup(agentInfo.getBusinessUnit());
            List<GHostSerialAssignments> hostSerialAssignmentsList = snProcDAO.getGHostSerialAssignList(agentInfo.getBusinessUnit(),
                    deltekOptions.companyID, snSetup.getDfltLabelOpCode());
            List<GHostSerialAssignments> hostSnAssignmentsQueue = new ArrayList<>();

            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Found " + hostSerialAssignmentsList.size() + " records.", logs);

            boolean isSuccess = true;

            for( int index = 0; index < hostSerialAssignmentsList.size(); index++){
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                hostSnAssignmentsQueue.add(hostSerialAssignmentsList.get(index));
                if(shouldSendSnAssignmentRecords(index, hostSerialAssignmentsList)){
                    isSuccess = processSerialAssignRecords(hostSnAssignmentsQueue, interfaceAgentLogDTO);
                    hostSnAssignmentsQueue.clear();
                }
                if(!isSuccess) {
                    break;
                }
            }

        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceTipQaToDeltekService.processAgentSnAssignOut", interfaceAgentLogDTO);
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
        return response;
    }

    private boolean processSerialAssignRecords(List<GHostSerialAssignments> hostSerialAssignments, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        boolean deltekRequestComplete = false;
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        long logId = interfaceAgentLogDTO.getLogId();

        List<String> serialIds = hostSerialAssignments.stream().map(item -> item.getSerialnum()).collect(Collectors.toList());
        String uniqueIdentifier = "Serial Assigments - Serial Ids: " + String.join(", ", serialIds);
        String errorMsg = "";
        String transStatTobeSaved = "";

        try {
            String workOrder = hostSerialAssignments.get(0).getWorkOrder();
            String hostOrg = hostSerialAssignments.get(0).getHostOrganization();
            CpwwsgenericmoduleServiceClientBaseResponseDTO soapResponse = cpwwsgenericmoduleServiceClient.insertSnAssignOut(serialIds, workOrder, hostOrg, agentInfo);

            switch(soapResponse.getSeverity()) {
                case WARNING:
                    transStatTobeSaved = "R";
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                    errorMsg = soapResponse.getMessage();
                    logger.error(errorMsg);
                    break;
                case SUCCESS:
                    transStatTobeSaved = "C";
                    break;
                case ERROR:
                    transStatTobeSaved = "E";
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    errorMsg = soapResponse.getMessage();
                    logger.error(errorMsg);
                    break;
                default:
                    break;
            }

            deltekRequestComplete = true;

        } catch (Exception ex) {
            if (ex instanceof ConnectException || (ex.getCause() != null && ex.getCause() instanceof ConnectException)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "No Host System connectivity detected, skipping record processing. Please have your admin check connectivity before the next run.",
                        logs);
                return false;
            } else {
                if (!deltekRequestComplete) {
                    errorMsg = "InterfaceTipQaToDeltekService.processSingleSerialAssignRecord Exception(while making soap request): " + ex.getMessage();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            errorMsg, logs,
                            AgentUtil.getStackTraceMessage(ex));
                } else {
                    errorMsg = "InterfaceTipQaToDeltekService.processSingleSerialAssignRecord Exception(while saving data in TIPQA): " + ex.getMessage();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            errorMsg, logs,
                            AgentUtil.getStackTraceMessage(ex));
                }
                transStatTobeSaved = "E";
                logger.error("InterfaceTipQaToDeltekService.processSingleSerialAssignRecord Exception "
                        + (deltekRequestComplete ? "(while saving data in TIPQA)" : "(while making soap request)"), ex);

                interfaceAgentNotificationService.handleAgentNotifications(errorMsg, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
            }
        }
        for(GHostSerialAssignments hostSerialAssignmentToBeUpdated: hostSerialAssignments){
            hostSerialAssignmentToBeUpdated.setTranstat(transStatTobeSaved);
            hostSerialAssignmentToBeUpdated.setErrorMsg(errorMsg);
            snProcDAO.saveOrUpdateGHostSerialAssignments(hostSerialAssignmentToBeUpdated);
        }
        return true;
    }


    private String putExceptionLog(AgentInfoDTO agentInfo,
                                 long logId,
                                 List<AgentLogDTO> logs,
                                 String funcionName,
                                 Exception ex,
                                 Integer lineNumber) {
        StringBuilder sb = new StringBuilder();
        sb.append("InterfaceTipQaToDeltekService.").append(funcionName).append(" Exception");
        if(lineNumber != null) {
            sb.append("[").append(lineNumber).append("]");
        }
        sb.append(": ");

        agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                sb.toString() + ex.getMessage(), logs,
                AgentUtil.getStackTraceMessage(ex));
        logger.error(sb.toString(), ex);
        return sb.toString() + ex.getMessage();
    }

    @Override
    public Boolean processAgentReceiverOut(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = true;

        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;

            if(deltekOptions.companyID == null || deltekOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver Out filter 'companyID' is empty");
                return false;
            }

            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Fetching Host Trans Records.", logs);
            List <GHostTrans> hostTransList = gHostTransDAO.getGHostTransListForReceiver(agentInfo, deltekOptions.companyID);
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Found "+ hostTransList.size() + " records.", logs);

            for(GHostTrans hostTrans: hostTransList) {
                hostTrans.setTranstat("P"); // Processing
                gHostTransDAO.saveOrUpdateGHostTrans(hostTrans, false);
            }

            GBusinessUnit businessUnit = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
            boolean isTipInternalLotSerialAllowed = "Accept".equals(businessUnit.getSerialLotAssignmentAt());

            Boolean isSuccess = true;

            for(GHostTrans hostTrans: hostTransList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
               try {
                   if(isSuccess) {
                       isSuccess = processSingleReceiverOutHostTrans(interfaceAgentLogDTO, hostTrans, isTipInternalLotSerialAllowed);
                   }
                   if(!isSuccess){
                       hostTrans.setTranstat("R"); // Processing
                       gHostTransDAO.saveOrUpdateGHostTrans(hostTrans, false);
                   }
               } catch (Exception processSingleException) {
                   // it might not be possible to come here, still for safety as we are setting transtat to P earlier
                   hostTrans.setTranstat("E");
                   gHostTransDAO.saveOrUpdateGHostTrans(hostTrans, false);
               }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceTipQaToDeltekService.processAgentReceiverOut", interfaceAgentLogDTO);
            response = false;
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
        return response;
    }

    private String getDateStringForDeltekOutbound(Date date) {
        SimpleDateFormat deltekDateFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss");
        return deltekDateFormatter.format(date);
    }

    private Boolean processSingleReceiverOutHostTrans(InterfaceAgentLogDTO interfaceAgentLogDTO, GHostTrans hostTrans, boolean isTipInternalLotSerialAllowed) throws Exception {
        String scopeNameOfTheSourceExceptionOccured = "processSingleReceiverOutHostTrans";
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        List<GHostTransDisp> hostTransDispList = new ArrayList<>();
        String uniqueIdentifier = "Host Transaction - Trans Id: " + hostTrans.getTransId() + ", Receiver Number Number: " + hostTrans.getQaOrderNumber();

        try {
            String debugMsg = String.format("Processing GHostTrans for (Receiver Number = %s; RISN = %s; HOST_INSP_ID = %s; TRANS_ID = %s)",
                    hostTrans.getQaOrderNumber(),
                    hostTrans.getInspId() == null ? "" : hostTrans.getInspId().toString(),
                    hostTrans.getHostInspId() == null ? "" : hostTrans.getHostInspId().toString(),
                    String.valueOf(hostTrans.getTransId()));
            agentLog.addNextAgentLog(agentInfo,
                    logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    debugMsg, logs);
            if (StringHelper.isNullorEmpty(hostTrans.getInspBy())) {
                String errorMsg = String.format("\"Receiving Inspection Disposition: Parameter DELTEK Application Config/Default Personnel Id to be sent to DELTEK for an Automated Receiver Disposition\" is empty. (Receiver Number = %s; RISN = %s; HOST_INSP_ID = %s; TRANS_ID = %s)",
                        hostTrans.getQaOrderNumber(),
                        hostTrans.getInspId() == null ? "" : hostTrans.getInspId().toString(),
                        hostTrans.getHostInspId() == null ? "" : hostTrans.getHostInspId().toString(),
                        String.valueOf(hostTrans.getTransId()));
                agentLog.addNextAgentLog(agentInfo,
                        logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        errorMsg, logs);
                updateHostTransRecordForReceiverOut(hostTrans, "E", errorMsg);
                return true;
            }
            String inspImplId;
            if ("system".equals(hostTrans.getInspBy().toLowerCase())) {
                inspImplId = agentInfo.getInterfaceOptions().qAToDeltekOptions.defaultPIDForAutoRI;
            } else {
                inspImplId = hostTrans.getPersonnelId();
            }

            if(StringHelper.isNullorEmpty(inspImplId)) {
                String errorMsg = String.format("\"Receiving Inspection Disposition: PERSONNEL_ID is empty in G_HOST_TRANS. (Receiver Number = %s; RISN = %s; HOST_INSP_ID = %s; TRANS_ID = %s)",
                        hostTrans.getQaOrderNumber(),
                        hostTrans.getInspId() == null ? "" : hostTrans.getInspId().toString(),
                        hostTrans.getHostInspId() == null ? "" : hostTrans.getHostInspId().toString(),
                        String.valueOf(hostTrans.getTransId()));
                agentLog.addNextAgentLog(agentInfo,
                        logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        errorMsg, logs);
                updateHostTransRecordForReceiverOut(hostTrans, "E", errorMsg);
                interfaceAgentNotificationService.handleAgentNotifications(hostTrans.getErrorMsg(), uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                return true;
            }

            String interfaceTimeZoneId = getInterfaceTimeZoneId(agentInfo);
            Date currentDate = dateUtils.convertTimeZone(dateUtils.getCurrentUTCDate(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId);
            RcminspInsphdrQcinspections receiverOutSoapRequestDTO = new RcminspInsphdrQcinspections();
            GHostReceiverStatus ghrStatus = inspectionDAO.getGHostReceiverStatus(hostTrans.getBusinessUnit(), hostTrans.getInspId());
            boolean ghrStatusExist = ghrStatus != null;

            //Fetch Receiver InBound agent info so that we can get value of "Use Unit of Measure Conversion in Receivers" from InBound Receiver.
            AgentInfoDTO agentInfoForInboundReceiver = interfaceDAO.getAgentInfo(agentInfo.getBusinessUnit(),
                    agentInfo.getMrpType(), "Receiver", "DELTEKTOQA");
            DeltekToQAOptions agentOptions = agentInfoForInboundReceiver.getInterfaceOptions().deltekToQAOptions;
            Boolean unitOfMeasure = agentOptions.unitOfMeasureControl;
            setHeaderFieldsOfReceiverOutRootFromHostTrans(receiverOutSoapRequestDTO, hostTrans, ghrStatusExist, currentDate, interfaceTimeZoneId);
            setHeaderFieldsOfReceiverInspectionDetailsFromHostTrans(receiverOutSoapRequestDTO, hostTrans, ghrStatus, inspImplId, unitOfMeasure);
            hostTransDispList = gHostTransDispDAO.getGHostTransDispListForReceiver(
                    hostTrans.getQaOrderNumber(),
                    hostTrans.getHostInspId(),
                    hostTrans.getBusinessUnit());
            if(!isTipInternalLotSerialAllowed) {
                hostTransDispList = hostTransDispList
                        .stream()
                        .filter(transDisp -> !isTipInternalLotSerial(transDisp))
                        .collect(Collectors.toList());
            }
            // since there is no way to find RiTransact from GHostTransDisp, we are using sorting technique
            // While creating HostTransDisp we first sort the RiTransact based on the pk
            // then for each RiTransact we create a GHostTransDisp synchronously
            // so if the count of RiTransact and GHostTransDisp is same and if we sort GHostTransDisp based on its pk
            // then same index can be used to relate same RiTransact and GHostTransDisp record
            // This is not a good solution and we should create some field in GHostTransDisp to make perfect relation
            // For now continuing with the sorting technique
            GHostTransDispDAO.sortHostTransDispForDeltek(hostTransDispList);
            // store the transDisp subkey in a list so that while error we can revert it back
            Map<Long, Long> oldSubkeyForGHostTransDisp = new HashMap<>();
            if(hostTransDispList != null) {
                for(GHostTransDisp hostTransDisp: hostTransDispList) {
                    oldSubkeyForGHostTransDisp.put(hostTransDisp.getGHostTransDispPk(),hostTransDisp.getHostSerialLotSubKey());
                }
            }
            try {
                setCommonInspectionRecordsForReceiverOut(receiverOutSoapRequestDTO, hostTrans, hostTransDispList, agentInfo, logId, logs);
            } catch (Exception ex) {
                scopeNameOfTheSourceExceptionOccured = "setCommonInspectionRecordsForReceiverOut";
                throw ex;
            }

            try {
                setRejectionInspectionQtyRecordsForReceiverOut(receiverOutSoapRequestDTO, hostTrans, hostTransDispList, ghrStatusExist);
            } catch (Exception ex) {
                scopeNameOfTheSourceExceptionOccured = "setRejectionInspectionQtyRecordsForReceiverOut";
                throw ex;
            }

            CpwwsgenericmoduleServiceClientBaseResponseDTO soapResponse = cpwwsgenericmoduleServiceClient.updateReceiverOut(receiverOutSoapRequestDTO, hostTrans.getHostOrganization(), agentInfo);
            logger.debug("InterfaceTIipQaToDeltekService.processSingleReceiverOutHostTrans wsRequest: " + soapResponse.getSoapMethodRequest());
            boolean hasWarning = false;
            switch(soapResponse.getSeverity()) {
                case WARNING:
                    logger.warn(soapResponse.getMessage());
                    hasWarning = true;
                case SUCCESS:
                    hostTrans.setTranstat("C");
                    agentLog.addNextAgentLog(agentInfo, logId,
                            hasWarning ? EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.WARNING : EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                            "Successfully saved in DELTEK Interface" + (hasWarning ? " with Warning": ""),
                            logs);
                    processReceiverOutRecordAfterSuccessfulResponse(hostTrans, hostTransDispList, receiverOutSoapRequestDTO, ghrStatus, agentInfo, logId, logs, dateUtils.getCurrentUTCDate(), isTipInternalLotSerialAllowed);
                    break;
                case ERROR:
                    hostTrans.setTranstat("E");
                    hostTrans.setErrorMsg(soapResponse.getMessage());
                    logger.error(soapResponse.getMessage());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Error occurred while saving in DELTEK Interface", logs);
                    interfaceAgentNotificationService.handleAgentNotifications(hostTrans.getErrorMsg(), uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    if(hostTransDispList != null) {
                        for(GHostTransDisp hostTransDisp: hostTransDispList) {
                            hostTransDisp.setHostSerialLotSubKey(oldSubkeyForGHostTransDisp.get(hostTransDisp.getGHostTransDispPk()));
                        }
                    }
                default:
                    break;
            }
            setGHostTransErrorMsgFromDeltekResponseForReceiver(soapResponse, hostTrans, agentInfo);
            gHostTransDAO.updateGHostTrans(hostTrans);
            for(GHostTransDisp transDisp:hostTransDispList) {
                if((!StringHelper.isNullorEmpty(transDisp.getDisposition())) && "ANRSD".contains(transDisp.getDisposition())) {
                    transDisp.setTranstat(hostTrans.getTranstat());
                    gHostTransDispDAO.updateGHostTransDisp(transDisp);
                }
            }
        } catch (Exception ex) {
            if (ex instanceof ConnectException || (ex.getCause() != null && ex.getCause() instanceof ConnectException)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                                "No Host System connectivity detected, skipping record processing. Please have your admin check connectivity before the next run.",
                                        logs);
                return false;
            } else {
                String errorMsg = putExceptionLog(agentInfo, logId, logs, scopeNameOfTheSourceExceptionOccured, ex, null);
                updateHostTransRecordForReceiverOut(hostTrans, "E", errorMsg);
                interfaceAgentNotificationService.handleAgentNotifications(hostTrans.getErrorMsg(), uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                for (GHostTransDisp hostTransDisp : hostTransDispList) {
                    hostTransDisp.setTranstat("E");
                    try {
                        gHostTransDispDAO.updateGHostTransDisp(hostTransDisp);
                    } catch (Exception sqlException) {

                    }
                }
                gHostTransDAO.saveOrUpdateGHostTrans(hostTrans, false);
            }
        }

        return true;
    }

    private boolean isTipInternalLotSerial(Object lotSerial) {
        Long hostSerialLotSubKey = null;
        if(lotSerial instanceof GHostTransDisp) {
            hostSerialLotSubKey = ((GHostTransDisp) lotSerial).getHostSerialLotSubKey();
        } else if (lotSerial instanceof RiTransact) {
            hostSerialLotSubKey = ((RiTransact) lotSerial).getHostSerialLotSubKey();
        }
        return hostSerialLotSubKey == null || hostSerialLotSubKey.equals(0L);
    }

    private void setGHostTransErrorMsgFromDeltekResponseForReceiver(CpwwsgenericmoduleServiceClientBaseResponseDTO soapResponse,
                                                                    GHostTrans hostTrans,
                                                                    AgentInfoDTO agentInfo) {

        StringBuilder errorMsgBuilder = new StringBuilder();
        if("Debugging".equals(agentInfo.getAgentOptions().interfaceAgentOptions.errorLoggingName)) {
            errorMsgBuilder.append("WebService Request: ")
                    .append(soapResponse.getSoapMethodRequest());
        }
        switch(soapResponse.getSeverity()) {
            case WARNING:
                if(!"Errors".equals(agentInfo.getAgentOptions().interfaceAgentOptions.errorLoggingName)) {
                    errorMsgBuilder.insert(0, soapResponse.getMessage() +"\n");
                }
                break;
            case ERROR:
                errorMsgBuilder.insert(0, soapResponse.getMessage() +"\n");
                if("Detailed".equals(agentInfo.getAgentOptions().interfaceAgentOptions.errorLoggingName)) {
                    logger.info("WebService Request: " + soapResponse.getSoapMethodRequest());
                    errorMsgBuilder.append("WebService Request: ")
                            .append(soapResponse.getSoapMethodRequest());
                }
                break;
            default:
                break;
        }
        hostTrans.setErrorMsg(errorMsgBuilder.toString());
    }

    private void updateHostTransRecordForReceiverOut(GHostTrans hostTrans, String transtat, String errorMsg){
        hostTrans.setTranstat(transtat);
        if(!StringHelper.isNullorEmpty(errorMsg)) {
            hostTrans.setErrorMsg(errorMsg);
        }
        gHostTransDAO.saveOrUpdateGHostTrans(hostTrans, false);
    }

    private void setHeaderFieldsOfReceiverOutRootFromHostTrans(
            RcminspInsphdrQcinspections receiverOutSoapRequestDTO,
            GHostTrans hostTrans,
            boolean ghrStatusExist,
            Date currentDate,
            String interfaceTimeZoneId) {
        receiverOutSoapRequestDTO.setTransType(ghrStatusExist
                ? EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.SELECT
                : EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.INSERT);
        receiverOutSoapRequestDTO.setInspId(hostTrans.getCostpointQcInspectId());
        receiverOutSoapRequestDTO.setInspDate(
                getDateStringForDeltekOutbound(
                        hostTrans.getDateModified() == null ? currentDate : dateUtils.convertTimeZone(
                                hostTrans.getDateModified(), EnumTypes.TIMEZONE_ID.UTC.getValue(), interfaceTimeZoneId)
                )
        );
//        if (receiverOutSoapRequestDTO.getTransType() == EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.INSERT) {
        receiverOutSoapRequestDTO.setRecptId(hostTrans.getHostOrderNumber());
        receiverOutSoapRequestDTO.setWhseId(hostTrans.getWarehouse());
//        }
    }

    private String objectToString(Object object) {
        if(object == null) {
            return "";
        }
        if(object instanceof BigDecimal) {
            String response =  String.valueOf(object);
            // since soap request accept (22,8) format
            if(response.length() > 22) {
                response = response.substring(0,22);
            }
            return response;
        }
        return String.valueOf(object);
    }

    private void setHeaderFieldsOfReceiverInspectionDetailsFromHostTrans(
            RcminspInsphdrQcinspections receiverOutSoapRequestDTO,
            GHostTrans hostTrans,
            GHostReceiverStatus ghrStatus,
            String inspImplId, boolean unitOfMeasure) {
        RcminspInsplnInspdetails rcminspInsplnInspdetails = new RcminspInsplnInspdetails();
        rcminspInsplnInspdetails.setTransType(ghrStatus != null
                ? EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.UPDATE
                : EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.INSERT);
        BigDecimal accptQtyInsp = BigDecimal.ZERO; //hostTrans.getHostQtyAccepted();
        if(hostTrans.getQtyAccepted() != null) {
            accptQtyInsp = hostTrans.getQtyAccepted();
        }
        BigDecimal qtyMrb = BigDecimal.ZERO; //hostTrans.getHostQtyMrb();
        if(hostTrans.getQtyMrb() != null) {
            qtyMrb = hostTrans.getQtyMrb();
        }
//        if(accptQtyInsp.compareTo(BigDecimal.ZERO) > 0) {
        rcminspInsplnInspdetails.setAccptLocId(hostTrans.getLocationAccept());
        rcminspInsplnInspdetails.setAccptQtyInsp(objectToString(accptQtyInsp));
//        }

        rcminspInsplnInspdetails.setInspEmplId(inspImplId);
        if(qtyMrb.compareTo(BigDecimal.ZERO) > 0 || didSendMrbInPreviousForReceiver(ghrStatus)) { // found the later condition from legacy S/W requirement
            rcminspInsplnInspdetails.setMrbLocId(hostTrans.getLocationMrb());
            rcminspInsplnInspdetails.setMrbQtyInsp(objectToString(qtyMrb));
        }
        rcminspInsplnInspdetails.setPoLnNo(objectToString(hostTrans.getLineNumber()));
        rcminspInsplnInspdetails.setSubLnKey(objectToString(hostTrans.getReceiptLine()));
        receiverOutSoapRequestDTO.setRcminspInsplnInspdetails(rcminspInsplnInspdetails);
        rcminspInsplnInspdetails.setUnitOfMeasure(unitOfMeasure);
    }

    private boolean didSendMrbInPreviousForReceiver(GHostReceiverStatus ghrStatus) {
        return ghrStatus != null && ghrStatus.getQtyMrb() != null && ghrStatus.getQtyMrb().compareTo(BigDecimal.ZERO) > 0;
    }
    private boolean didSendMrbInPreviousForMaterial(GHostTransactStatus ghtStatus) {
        return ghtStatus != null && ghtStatus.getQtyMrb() != null && ghtStatus.getQtyMrb().compareTo(BigDecimal.ZERO) > 0;
    }

    private String getKeyForRejectionInspectionQtyRecord(String disposition, String paymentDisp) {
        if(paymentDisp == null) {
            paymentDisp = "";
        }
        return disposition + " "+ paymentDisp;
    }

    private void putRejectionRecordIntoMap(Map<String, List<RcminspInsplnrejRejectioninf>> rejectionRecordsMap, RcminspInsplnrejRejectioninf rejectRecord) {
        String key = getKeyForRejectionInspectionQtyRecord(rejectRecord.getsRejDispnCd(), rejectRecord.getsOpRejDispnCd());
        if(!rejectionRecordsMap.containsKey(key)) {
            rejectionRecordsMap.put(key, new ArrayList<>());
        }
        rejectionRecordsMap.get(key).add(rejectRecord);
    }

    private void setRejectionInspectionQtyRecordsForReceiverOut(
            RcminspInsphdrQcinspections receiverOutSoapRequestDTO,
            GHostTrans hostTrans,
            List<GHostTransDisp> transDispList,
            boolean ghrStatusExist) {
        List<RcminspInsplnrejRejectioninf> rcminspInsplnrejRejectioninfList = new ArrayList<>();
        Map<String, List<RcminspInsplnrejRejectioninf>> rejectionRecordsMap = new HashMap<>();
        if(transDispList == null || transDispList.isEmpty()) { // non-traceable
            BigDecimal rejectQty = BigDecimal.ZERO; //hostTrans.getHostQtyRejected();
            if(hostTrans.getQtyRejected() != null) {
                rejectQty = hostTrans.getQtyRejected();
            }
            BigDecimal scrapQty = BigDecimal.ZERO; //hostTrans.getHostQtyScrap();
            if(hostTrans.getQtyScrap() != null) {
                scrapQty = hostTrans.getQtyScrap();
            }
            BigDecimal destroyedQty = BigDecimal.ZERO; //hostTrans.getHostQtyDestroyed();
            if(hostTrans.getQtyDestroyed() != null) {
                destroyedQty = hostTrans.getQtyDestroyed();
            }
            if(rejectQty.compareTo(BigDecimal.ZERO) > 0) {
                String disposition = "R";
                String paymentDisp = hostTrans.getPaymentDisp();
                RcminspInsplnrejRejectioninf rejectRecord = createSingleRejectionInspectionQtyRecordForReceiverOut(
                        hostTrans, disposition, rejectQty, paymentDisp, ghrStatusExist
                );
                putRejectionRecordIntoMap(rejectionRecordsMap, rejectRecord);
            }
            if(scrapQty.compareTo(BigDecimal.ZERO) > 0) {
                String disposition = "S";
                String paymentDisp = hostTrans.getPaymentDisp();
                RcminspInsplnrejRejectioninf scrapRecord = createSingleRejectionInspectionQtyRecordForReceiverOut(
                                hostTrans, disposition, scrapQty, paymentDisp, ghrStatusExist
                        );
                putRejectionRecordIntoMap(rejectionRecordsMap, scrapRecord);
            }
            if(destroyedQty.compareTo(BigDecimal.ZERO) > 0) {
                String disposition = "S"; // destroyed as scrap
                String paymentDisp = StringHelper.isNullorEmpty(hostTrans.getPaymentDispDit())
                        ? hostTrans.getPaymentDisp()
                        : hostTrans.getPaymentDispDit();
                RcminspInsplnrejRejectioninf destroyedRecord = createSingleRejectionInspectionQtyRecordForReceiverOut(
                                hostTrans, disposition, destroyedQty, paymentDisp, ghrStatusExist
                        );
                putRejectionRecordIntoMap(rejectionRecordsMap, destroyedRecord);
            }
        } else {
            for(GHostTransDisp transDisp: transDispList) {
                if (transDisp.getDisposition() != null
                        && transDisp.getQuantity() != null
                        && transDisp.getQuantity().compareTo(BigDecimal.ZERO) > 0
                        && "DRS".contains(transDisp.getDisposition())) {
                    String disposition = findDispositionForRejectRecord(transDisp.getDisposition());
                    String paymentDisp = transDisp.getPaymentDisp(); // for DIT, paymentDisp should have been populated with the correct value while creating Host records
                    RcminspInsplnrejRejectioninf rejectRecord = createSingleRejectionInspectionQtyRecordForReceiverOut(
                            hostTrans, disposition, transDisp.getQuantity(), paymentDisp, ghrStatusExist
                    );
                    putRejectionRecordIntoMap(rejectionRecordsMap, rejectRecord);
                }
            }
        }
        for(Map.Entry<String, List<RcminspInsplnrejRejectioninf>> entry: rejectionRecordsMap.entrySet()) {
            RcminspInsplnrejRejectioninf combinedRecord = null;
            for(RcminspInsplnrejRejectioninf rejectRecord: entry.getValue()) {
                if(combinedRecord == null) {
                    combinedRecord = rejectRecord;
                } else {
                    combinedRecord.setQuantity(
                            combinedRecord.getQuantity().add(rejectRecord.getQuantity())
                    );
                }
            }
            if(combinedRecord != null) {
                combinedRecord.setRcminspInsplnrejRejectioninfRejQty(objectToString(combinedRecord.getQuantity()));
                rcminspInsplnrejRejectioninfList.add(combinedRecord);
            }
        }
        receiverOutSoapRequestDTO.getRcminspInsplnInspdetails()
                .setRcminspInsplnrejRejectioninfList(rcminspInsplnrejRejectioninfList);
    }

    private RcminspInsplnrejRejectioninf createSingleRejectionInspectionQtyRecordForReceiverOut(
            GHostTrans hostTrans,
            String type,
            BigDecimal quantity,
            String paymentDisp,
            boolean ghrStatusExist) {
        RcminspInsplnrejRejectioninf rejectionRecord = new RcminspInsplnrejRejectioninf();
        //Reverting TWJ-171 requirement based on Alex's request for TWJ-8408
        rejectionRecord.setTransTypeMergeInsert(ghrStatusExist ? EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.MERGE : EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.INSERT);
        rejectionRecord.setRcminspInsplnrejRejectioninfRejQty(objectToString(quantity));
        rejectionRecord.setsOpRejDispnCd(paymentDisp);
        rejectionRecord.setsRejDispnCd(type);
        rejectionRecord.setRejLocId(hostTrans.getLocationReject());
        rejectionRecord.setRejRsnCd(hostTrans.getReasonCdReject());
        if("S".equals(type)) {
            rejectionRecord.setScrpRsnCd(objectToString(hostTrans.getReasonCdScrap()));
        }
        rejectionRecord.setQuantity(quantity);

        return rejectionRecord;
    }

    private SessionFactory getSeseionFactoryToFecthSerialLotSubkey (AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        if (!isNull(sessionFactoryDel)) {
            Session session = sessionFactoryDel.openSession();
            try {
                String mainViewName = "TIPQA_SERIAL_LOT_SUB_KEY_V";
                String fullyQualifiedView = getFullyQualifiedViewName(mainViewName, getSchemaName(sessionFactoryDel));
                Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, fullyQualifiedView, agentInfo);
                if (!isMainViewPresent) {
                    agentLog.addNextAgentLog(
                            agentInfo,
                            logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Serial Lot View: " + fullyQualifiedView + " is missing",
                            logs);
                    sessionFactoryDel = null;
                }
            } catch (Exception ex) {
                putExceptionLog(agentInfo, logId, logs, "getSeseionFactoryToFecthSerialLotSubkey", ex, null);
                sessionFactoryDel = null;
            } finally {
                if (session != null) {
                    session.close();
                }
            }
        }
        return sessionFactoryDel;
    }

    private long getMaxLotSerialSubKeyAvailableInView(GHostTrans hostTrans, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        long maxSubKey = 0L;
        SessionFactory sessionFactoryDel = getSeseionFactoryToFecthSerialLotSubkey(agentInfo, logId, logs);
        if(sessionFactoryDel != null) {
            String mainViewName = "TIPQA_SERIAL_LOT_SUB_KEY_V";
            String fullyQualifiedView = getFullyQualifiedViewName(mainViewName, getSchemaName(sessionFactoryDel));
            Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, fullyQualifiedView, agentInfo);
            if (!isMainViewPresent) {
                agentLog.addNextAgentLog(
                        agentInfo,
                        logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Serial Lot Sub Key View: " + fullyQualifiedView + " is missing",
                        logs);
                sessionFactoryDel = null;
            } else {
                List<Object[]> subKeyList = interfaceDeltekToTipQaDAO.getHostLotSerialSubKey(
                        sessionFactoryDel,
                        fullyQualifiedView,
                        hostTrans.getWarehouse(),
                        hostTrans.getQaOrderNumber(),
                        null,
                        null
                );
                if (subKeyList != null && subKeyList.size() > 0) {
                    for (Object[] element : subKeyList) {
                        long subkey = element[0] == null ? 0L : ((BigDecimal) element[0]).longValue();
                        maxSubKey = Math.max(maxSubKey, subkey);
                    }
                }
            }
        }
        return maxSubKey;
    }
    private void setCommonInspectionRecordsForReceiverOut(
            RcminspInsphdrQcinspections receiverOutSoapRequestDTO,
            GHostTrans hostTrans,
            List<GHostTransDisp> hostTransDispList,
            AgentInfoDTO agentInfoDTO,
            long logId,
            List<AgentLogDTO> logs) {
        long maxSubKey = getMaxLotSerialSubKeyAvailableInView(hostTrans, agentInfoDTO, logId, logs);
        List<MmmsrltInvttrnlnsrltCommon> commonRecordList = new ArrayList<>();
        Set<Long> subKeySet = new HashSet<>();
        for(GHostTransDisp transDisp: hostTransDispList) {
            long subKeyLongValue = transDisp.getHostSerialLotSubKey() == null ? 0L: transDisp.getHostSerialLotSubKey();
            maxSubKey = Math.max(maxSubKey, subKeyLongValue);
        }

        for(GHostTransDisp hostTransDisp: hostTransDispList) {
            if( hostTransDisp.getQuantity() == null || !"ADNRS".contains(hostTransDisp.getDisposition())) {
                continue;
            }
            if(hostTransDisp.getHostSerialLotSubKey() == null
                    || hostTransDisp.getHostSerialLotSubKey().equals(0L)
                    || subKeySet.contains(hostTransDisp.getHostSerialLotSubKey())
            ) {
                maxSubKey = maxSubKey + 1;
                hostTransDisp.setHostSerialLotSubKey(maxSubKey);
            }
            subKeySet.add(hostTransDisp.getHostSerialLotSubKey());
            GHostTransactStatus hostTransactStatus = inspectionDAO.getGHostTransactStatus(
                    hostTransDisp.getBusinessUnit(),
                    hostTrans.getInspId(),
                    hostTransDisp.getHostSerialLotSubKey());
            MmmsrltInvttrnlnsrltCommon commonRecord = createSingleCommonTraceableRecordFromTransDisp(hostTransDisp, hostTrans, hostTransactStatus);
            if(commonRecord != null) { // common record might not be null as per the current implementation
                commonRecordList.add(commonRecord);
            }
        }

        receiverOutSoapRequestDTO.getRcminspInsplnInspdetails().setMmmsrltInvttrnlnsrltCommonList(commonRecordList);
    }

    private MmmsrltInvttrnlnsrltCommon createSingleCommonTraceableRecordFromTransDisp(GHostTransDisp transDisp, GHostTrans hostTrans, GHostTransactStatus hostTransactStatus) {
        if (transDisp.getDisposition() != null && transDisp.getQuantity() != null) {
            if (transDisp.getDisposition().equals("A")) {
                return createSingleCommonTraceableRecordForReceiverOut(
                        transDisp,
                        transDisp.getQuantity(),
                        BigDecimal.ZERO,
                        BigDecimal.ZERO,
                        null,
                        hostTrans,
                        objectToString(transDisp.getHostSerialLotSubKey()),
                        hostTransactStatus != null,
                        hostTransactStatus);
            } else if (transDisp.getDisposition().equals("N")) {
                return createSingleCommonTraceableRecordForReceiverOut(
                        transDisp,
                        BigDecimal.ZERO,
                        transDisp.getQuantity(),
                        BigDecimal.ZERO,
                        null,
                        hostTrans,
                        objectToString(transDisp.getHostSerialLotSubKey()),
                        hostTransactStatus != null,
                        hostTransactStatus);
            } else if ("RSD".contains(transDisp.getDisposition())) {
                return createSingleCommonTraceableRecordForReceiverOut(
                        transDisp,
                        BigDecimal.ZERO,
                        BigDecimal.ZERO,
                        transDisp.getQuantity(),
                        transDisp,
                        hostTrans,
                        objectToString(transDisp.getHostSerialLotSubKey()),
                        hostTransactStatus != null,
                        hostTransactStatus);
            }
        }
        return null;
    }

    private String findDispositionForRejectRecord(String disposition) {
        return disposition != null && "D".equals(disposition) ? "S": disposition;
    }

    private MmmsrltInvttrnlnsrltCommon createSingleCommonTraceableRecordForReceiverOut(
            GHostTransDisp sourceRecord,
            BigDecimal acceptedQty,
            BigDecimal mrbQty,
            BigDecimal rejectQty,
            GHostTransDisp rejectedRecord,
            GHostTrans hostTrans,
            String subKey,
            boolean ghtStatusExist,
            GHostTransactStatus ghtStatus
    ) {
        if(sourceRecord == null && rejectedRecord == null) {
            return null;
        }
        if(sourceRecord == null) {
            sourceRecord = rejectedRecord;
        }
        MmmsrltInvttrnlnsrltCommon commonRecord = new MmmsrltInvttrnlnsrltCommon();
        commonRecord.setTransType(ghtStatusExist
                ? EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.UPDATE
                : EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.INSERT);
        commonRecord.setSubKey(subKey);
        BigDecimal transQty = acceptedQty.add(mrbQty).add(rejectQty);
        commonRecord.setTrnQty(objectToString(transQty));
        commonRecord.setLotId(sourceRecord != null ? sourceRecord.getLotCode() : null);
//        if(acceptedQty.compareTo(BigDecimal.ZERO) > 0) {
            commonRecord.setMmmsrltInvttrnlnsrltCommonAccptQty(objectToString(acceptedQty));
//        }
        if(mrbQty.compareTo(BigDecimal.ZERO) > 0 || didSendMrbInPreviousForMaterial(ghtStatus)) {
            commonRecord.setMmmsrltInvttrnlnsrltCommonMrbQty(objectToString(mrbQty));
        }
        if(rejectedRecord != null) {
            commonRecord.setRejectionDisposition(findDispositionForRejectRecord(rejectedRecord.getDisposition()));
            commonRecord.setRejectionLocation(hostTrans.getLocationReject());
            commonRecord.setRejectionQty(objectToString(rejectQty));
            commonRecord.setRejectionReason(objectToString(hostTrans.getReasonCdReject()));
        }
        if(sourceRecord != null && !StringHelper.isNullorEmpty(sourceRecord.getSerialNum())) {
            commonRecord.setSerialId(sourceRecord.getSerialNum());
        }
        if(sourceRecord != null && sourceRecord.getShelfLifeExpire() != null) {
            Date expireDate = sourceRecord.getShelfLifeExpire();
            commonRecord.setShelfLifeExpDt(getDateStringForDeltekOutbound(expireDate));
        }
        if(ghtStatus == null && hostTrans.getInspId() != null) {
            ghtStatus = new GHostTransactStatus(0, 0, hostTrans.getInspId().longValue(), hostTrans.getBusinessUnit(), Long.valueOf(subKey));
        }
        if(ghtStatus != null) {
            if(rejectedRecord != null) {
                switch (rejectedRecord.getDisposition()) {
                    case "R":
                        ghtStatus.setQtyReject(rejectQty);
                        break;
                    case "S":
                    case "D":
                        ghtStatus.setQtyScrap(rejectQty);
                        break;
                    default:
                        break;
                }
            }
            ghtStatus.setQtyAccept(acceptedQty);
            ghtStatus.setQtyMrb(mrbQty);
            ghtStatus.setHostTransQty(transQty);
        }
        commonRecord.setGhtStatus(ghtStatus);
        return commonRecord;
    }

    private void processReceiverOutRecordAfterSuccessfulResponse(
            GHostTrans hostTrans,
            List<GHostTransDisp> hostTransDispList,
            RcminspInsphdrQcinspections receiverOutSoapRequestDTO,
            GHostReceiverStatus ghrStatus,
            AgentInfoDTO agentInfo,
            long logId,
            List<AgentLogDTO> logs,
            Date currentDate,
            boolean isTipInternalLotSerialAllowed) {

        hostTrans.setHostQtyAccepted(hostTrans.getQtyAccepted());
        hostTrans.setHostQtyMrb(hostTrans.getQtyMrb());
        hostTrans.setHostQtyRejected(hostTrans.getQtyRejected());
        hostTrans.setHostQtyScrap(hostTrans.getQtyScrap());
        hostTrans.setHostQtyDestroyed(hostTrans.getQtyDestroyed());
        if(hostTransDispList != null && !hostTransDispList.isEmpty()) {
            agentLog.addNextAgentLog(
                    agentInfo,
                    logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Updating RiTransact records' host lot serial sub key",
                    logs);
            processRiTransactListForReceiverOut(hostTrans, hostTransDispList, agentInfo, logId, logs, isTipInternalLotSerialAllowed);
        }
        agentLog.addNextAgentLog(
                agentInfo,
                logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Updating Transact Status",
                logs);
        updateTransactStatusForReceiverOut(hostTrans, receiverOutSoapRequestDTO, agentInfo, logId, logs);
        agentLog.addNextAgentLog(
                agentInfo,
                logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Updating Receiver Status",
                logs);
        updateReceiverStatusForReceiverOut(hostTrans, receiverOutSoapRequestDTO, ghrStatus, agentInfo, logId, logs, currentDate);
    }

    private void processRiTransactListForReceiverOut(GHostTrans hostTrans,
                                                        List<GHostTransDisp> hostTransDispList,
                                                        AgentInfoDTO agentInfo,
                                                        long logId,
                                                        List<AgentLogDTO> logs,
                                                        boolean isTipInternalLotSerialAllowed) {
        List<RiTransact> transactList = riTransactDAO.getRiTransactByReceiver(hostTrans.getBusinessUnit(), hostTrans.getQaOrderNumber());
        if(transactList != null) {
            if(!isTipInternalLotSerialAllowed) {
                transactList = transactList
                        .stream()
                        .filter(transact -> !isTipInternalLotSerial(transact))
                        .collect(Collectors.toList());
            }
            RiTransactDAO.sortRiTransactForDeltek(transactList);
        }
        if(hostTransDispList.size() != transactList.size()) {
            agentLog.addNextAgentLog(
                    agentInfo,
                    logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                    "Cannot populate sub key in RI_TRANSACT. The count of GHostTransDisp records and RiTransact Records does not match.",
                    logs);
            return;
        }
        for(int i=0; i< transactList.size(); i++) {
            RiTransact transact = transactList.get(i);
            GHostTransDisp transDisp = hostTransDispList.get(i);
            transact.setHostSerialLotSubKey(transDisp.getHostSerialLotSubKey());
            riTransactDAO.saveRiTransact(transact);
        }
    }

    private boolean updateTransactStatusForReceiverOut(
            GHostTrans hostTrans,
            RcminspInsphdrQcinspections receiverOutSoapRequestDTO,
            AgentInfoDTO agentInfo,
            long logId,
            List<AgentLogDTO> logs) {
        boolean response = true;
        Map<String, GHostTransactStatus> hostTransStatusBySubKey = new HashMap<>();
        try {
            List<MmmsrltInvttrnlnsrltCommon> commonList = receiverOutSoapRequestDTO
                    .getRcminspInsplnInspdetails().getMmmsrltInvttrnlnsrltCommonList();
            for (MmmsrltInvttrnlnsrltCommon common : commonList) {
                if (!hostTransStatusBySubKey.containsKey(common.getSubKey())) {
                    if (common.getGhtStatus() == null) {
                        common.setGhtStatus(new GHostTransactStatus());
                        common.getGhtStatus().setTransId(0);
                    }
                    GHostTransactStatus transactStatus = new GHostTransactStatus();
                    PropertyHelper.copyProperties(common.getGhtStatus(), transactStatus);
                    transactStatus.setBusinessUnit(hostTrans.getBusinessUnit());
                    transactStatus.setRisn(hostTrans.getInspId());
                    transactStatus.setHostSerialLotSubKey(Long.valueOf(common.getSubKey()));
                    transactStatus.setHostTransQty(BigDecimal.ZERO);
                    transactStatus.setQtyAccept(BigDecimal.ZERO);
                    transactStatus.setQtyMrb(BigDecimal.ZERO);
                    transactStatus.setQtyReject(BigDecimal.ZERO);
                    transactStatus.setQtyScrap(BigDecimal.ZERO);
                    hostTransStatusBySubKey.put(common.getSubKey(), transactStatus);
                }
                GHostTransactStatus transactStatus = hostTransStatusBySubKey.get(common.getSubKey());
                transactStatus.setQtyAccept(addBigDecimalWithNullCheck(transactStatus.getQtyAccept(), common.getMmmsrltInvttrnlnsrltCommonAccptQty()));
                transactStatus.setQtyMrb(addBigDecimalWithNullCheck(transactStatus.getQtyMrb(), common.getMmmsrltInvttrnlnsrltCommonMrbQty()));
                if ("R".equals(common.getRejectionDisposition())) {
                    transactStatus.setQtyReject(addBigDecimalWithNullCheck(transactStatus.getQtyReject(), common.getRejectionQty()));
                } else {
                    transactStatus.setQtyScrap(addBigDecimalWithNullCheck(transactStatus.getQtyScrap(), common.getRejectionQty()));
                }
            }
            for(Map.Entry<String, GHostTransactStatus> entry: hostTransStatusBySubKey.entrySet()) {
                try {
                    GHostTransactStatus transactStatus = entry.getValue();
                    transactStatus.setHostTransQty(transactStatus.getHostTransQty().add(transactStatus.getQtyAccept()));
                    transactStatus.setHostTransQty(transactStatus.getHostTransQty().add(transactStatus.getQtyMrb()));
                    transactStatus.setHostTransQty(transactStatus.getHostTransQty().add(transactStatus.getQtyReject()));
                    transactStatus.setHostTransQty(transactStatus.getHostTransQty().add(transactStatus.getQtyScrap()));
                    inspectionDAO.saveGHostTransactStatus(transactStatus);
                } catch(Exception e) {
                    putExceptionLog(agentInfo, logId, logs, "updateTransactStatusForReceiverOut [while saving GHostTransactStatus in TIPQA]", e, null);
                }
            }
        } catch (Exception ex) {
            putExceptionLog(agentInfo, logId, logs, "updateTransactStatusForReceiverOut [while processing GHostTransactStatus to save in TIPQA]", ex, null);
            response = false;
        }
        return response;
    }

    private boolean updateReceiverStatusForReceiverOut(
            GHostTrans hostTrans,
            RcminspInsphdrQcinspections receiverOutSoapRequestDTO,
            GHostReceiverStatus ghrStatus,
            AgentInfoDTO agentInfo,
            long logId,
            List<AgentLogDTO> logs,
            Date currentDate
    ) {
        boolean response = true;
        GHostReceiverStatus receiverStatus = new GHostReceiverStatus();
        if(ghrStatus != null) {
            PropertyHelper.copyProperties(ghrStatus, receiverStatus); // handling duplicate issue
        }
        receiverStatus.setDateModified(currentDate);
        receiverStatus.setBusinessUnit(hostTrans.getBusinessUnit());
        receiverStatus.setRisn(hostTrans.getInspId());
        receiverStatus.setQtyAccept(getBigDecimalValueFromStringWithNullCheck(receiverOutSoapRequestDTO
                .getRcminspInsplnInspdetails().getAccptQtyInsp()));
        receiverStatus.setQtyMrb(getBigDecimalValueFromStringWithNullCheck(receiverOutSoapRequestDTO
                .getRcminspInsplnInspdetails().getMrbQtyInsp()));
        for(RcminspInsplnrejRejectioninf rejectRecord: receiverOutSoapRequestDTO.getRcminspInsplnInspdetails().getRcminspInsplnrejRejectioninfList()) {
            if("R".equals(rejectRecord.getsRejDispnCd())) {
                receiverStatus.setQtyReject(getBigDecimalValueFromStringWithNullCheck(rejectRecord.getRcminspInsplnrejRejectioninfRejQty()));
            } else {
                receiverStatus.setQtyScrap(getBigDecimalValueFromStringWithNullCheck(rejectRecord.getRcminspInsplnrejRejectioninfRejQty()));
            }
        }
        try {
            inspectionDAO.saveGHostReceiverStatus(receiverStatus);
        } catch (Exception ex) {
            putExceptionLog(agentInfo, logId, logs, "updateReceiverStatusForReceiverOut [while saving GHostReceiverStatus to save in TIPQA]", ex, null);
            response = false;
        }
        return response;
    }

    private BigDecimal addBigDecimalWithNullCheck(BigDecimal root, String value) {
        return root.add(getBigDecimalValueFromStringWithNullCheck(value));
    }

    private BigDecimal getBigDecimalValueFromStringWithNullCheck(String value) {
        if(StringHelper.isNullorEmpty(value)) {
            return BigDecimal.ZERO;
        }
        return new BigDecimal(value);
    }

    private Boolean shouldSendSnAssignmentRecords(int index, List<GHostSerialAssignments> hostSerialAssignmentsList){
        return index+1 == hostSerialAssignmentsList.size()
                || !hostSerialAssignmentsList.get(index).getWorkOrder().equals(hostSerialAssignmentsList.get(index+1).getWorkOrder());
    }


    @Override
    Boolean processAgentMaterialTransactions(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = true;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Material Transaction.", logs);
            QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;

            if (deltekOptions.companyID == null || deltekOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Material Transaction filter 'companyID' is empty");
                return false;
            }

            List<GHostTrans> gHostTransList = gHostTransDAO.getGHostTransRecordsForDeltekOutboundTcm(Arrays.asList("TCM"),
                    "R", agentInfo.getBusinessUnit(), deltekOptions.companyID);

            boolean isSuccess = true;

            for(GHostTrans materialTransactionRecord : gHostTransList) {
                if(AgentUtil.shouldForceStopAgent(agentInfo)) {
                    break;
                }
                GHostTransDisp gHostTransDisp = gHostTransDispDAO.getGHostTransDisp (materialTransactionRecord.getGHostTransPk(), agentInfo);
                GBusinessUnit businessUnitObj = businessUnitDAO.getGBusinessUnit(agentInfo.getBusinessUnit());
                if(gHostTransDisp == null &&
                        !isNull(businessUnitObj) && !isNull(businessUnitObj.getgBusinessUnitExt()) && "T".equals(businessUnitObj.getgBusinessUnitExt().getHostMatConsumption())){
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                            "TCM Material Allocation Record Failed: No G Host Trans Disp record is associated with G HOST TRANS record. G Host Trans Pk :"+ materialTransactionRecord.getGHostTransPk() +
                                    " Transaction Type Id :"+ materialTransactionRecord.getHostOrderNumber() + "  for Work Order " + materialTransactionRecord.getQaOrderNumber() + ", Component Part Number " + materialTransactionRecord.getPartNumber() + " Quantity:  "
                                    + materialTransactionRecord.getQtyAccepted(),logs);
                    continue;
                }
                isSuccess = processMaterialTransaction(materialTransactionRecord, gHostTransDisp, interfaceAgentLogDTO);
                if(!isSuccess) {
                    break;
                }
                gHostTransDAO.saveOrUpdateGHostTrans(materialTransactionRecord, false);
                if(gHostTransDisp != null) {
                    gHostTransDispDAO.saveOrUpdateGHostTrans(gHostTransDisp, false);
                }
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceTipQaToDeltekService.processAgentMaterialTransactions", interfaceAgentLogDTO);
            response = false;
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
        return response;
    }

    private boolean processMaterialTransaction(GHostTrans materialTransactionRecord, GHostTransDisp gHostTransDisp, InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        String uniqueIdentifier = "TCM Material Allocation - G Host Trans Pk :" + materialTransactionRecord.getGHostTransPk() + ", Transaction Type Id :" + materialTransactionRecord.getHostOrderNumber()
                + " Work Order " + materialTransactionRecord.getQaOrderNumber() + ", Component Part Number " + materialTransactionRecord.getPartNumber() + ", Quantity:  " + materialTransactionRecord.getQtyAccepted();
        boolean deltekRequestComplete = false;
        try {
            agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    uniqueIdentifier  ,logs);
            String[] validationFields = {"personnelId", "qaOrderNumber", "wareHouse", "invAbbrev", "partNumber"};
            String validationMessage = utilService.validateNotNullValidation(materialTransactionRecord, validationFields);
            if(!StringHelper.isNullorEmpty(validationMessage)) {
                validationMessage = "Material Transaction Record Validation failed: " + validationMessage;
                materialTransactionRecord.setErrorMsg(validationMessage);
                materialTransactionRecord.setTranstat("E");
                if(gHostTransDisp != null) {
                    gHostTransDisp.setTranstat("E");
                }
                throw new Exception(validationMessage);
            }

            String interfaceTimezoneId = getInterfaceTimeZoneId(agentInfo);
            Date currentDate = dateUtils.convertToBuTimeZone(dateUtils.getCurrentUTCDate(), interfaceTimezoneId);
            CpwwsgenericmoduleServiceClientBaseResponseDTO soapResponse = cpwwsgenericmoduleServiceClient.createMaterialTransaction(materialTransactionRecord, gHostTransDisp, interfaceAgentLogDTO, currentDate);
            switch(soapResponse.getSeverity()) {
                case WARNING:
                    materialTransactionRecord.setErrorMsg(soapResponse.getMessage());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                case SUCCESS:
                    materialTransactionRecord.setTranstat("C");
                    if(gHostTransDisp != null) {
                        gHostTransDisp.setTranstat("C");
                    }
                    break;
                case ERROR:
                    materialTransactionRecord.setTranstat("E");
                    if(gHostTransDisp != null) {
                        gHostTransDisp.setTranstat("E");
                    }
                    materialTransactionRecord.setErrorMsg(soapResponse.getMessage());
                    interfaceAgentNotificationService.handleAgentNotifications(materialTransactionRecord.getErrorMsg(), uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    break;
                default:
                    break;
            }
        } catch (Exception ex) {
            if (ex instanceof ConnectException || (ex.getCause() != null && ex.getCause() instanceof ConnectException)) {
                agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                        "No Host System connectivity detected, skipping record processing. Please have your admin check connectivity before the next run.",
                        logs);
                return false;
            } else {
                String errorMessage = "";
                if (deltekRequestComplete == false) {
                    errorMessage = "InterfaceTipQaToDeltekService.processMaterialTransaction Exception(while making soap request): " + ex.getMessage();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, errorMessage, logs, AgentUtil.getStackTraceMessage(ex));
                } else {
                    errorMessage = "InterfaceTipQaToDeltekService.processMaterialTransaction Exception(while saving data in TIPQA): " + ex.getMessage();
                    agentLog.addNextAgentLog(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION, errorMessage, logs, AgentUtil.getStackTraceMessage(ex));
                }
                materialTransactionRecord.setTranstat("E");
                if (gHostTransDisp != null) {
                    gHostTransDisp.setTranstat("E");
                }
                materialTransactionRecord.setErrorMsg(errorMessage);
                logger.error("InterfaceTipQaToDeltekService.processMaterialTransaction Exception "
                        + (deltekRequestComplete ? "(while saving data in TIPQA)" : "(while making soap request)"), ex);
                interfaceAgentNotificationService.handleAgentNotifications(errorMessage, uniqueIdentifier, interfaceAgentLogDTO.getAgentNotifications());
            }
        }

        return true;
    }
}
