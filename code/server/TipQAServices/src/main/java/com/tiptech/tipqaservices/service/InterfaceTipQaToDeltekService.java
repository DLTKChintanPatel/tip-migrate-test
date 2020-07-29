// LINT_TAG A63395A3B81113D4856153A90E089825B59D313BBC5500DB332C19D9B7B49D60
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GHostTransDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDispDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDeltekToTipQaDAO;
import com.tiptech.tipqadatamodel.dao.RiTransactDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.SrPartNumberStatusDAO;
import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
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
import com.tiptech.tipqaservices.dto.TipcpintfxsServiceClientBaseResponseDTO;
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
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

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
    private TipcpintfxsServiceClient tipcpintfxsServiceClient;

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
    private InterfaceDeltekToTipQaDAO interfaceDeltekToTipQaDAO;

    @Autowired
    private DateUtils dateUtils;
    
    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {
        return super.processAgentOnce(request);
    }
    
    @Override
    Boolean processAgentVendorApproval(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = true;
        
        List<AgentLogDTO> logs = new ArrayList<>();
        
        try {
            QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;

            if(deltekOptions.companyID == null || deltekOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Vendor Approval filter 'companyID' is empty");
                return false;
            }

            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Fetching Host Vendor Status Records.", logs);

            List<GHostVendorStatus> vendorApprovalList = supplierStatusCodesDAO
                    .getVendorApprovalRecords(agentInfo.getBusinessUnit(), deltekOptions.companyID);

            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Found "+vendorApprovalList.size()+" records.", logs);

            for(GHostVendorStatus vendorApproval: vendorApprovalList) {

                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, 
                        "Processing vendor approval record: (VNumber= " + vendorApproval.getVNumber() +
                                ", VStatus= " + vendorApproval.getVStatus() + ")", logs);
                processSingleVendorApprovalRecord(vendorApproval, agentInfo, logId, logs);
            }
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                                "InterfaceTipQaToDeltekService.processAgentVendorApproval Exception: " + e.getMessage(), logs,
                                AgentUtil.getStackTraceMessage(e));
            logger.error("InterfaceTipQaToDeltekService.processAgentVendorApproval Exception ", e);
            response = false;
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
        return response;
    }

    @Override
    Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = true;

        List<AgentLogDTO> logs = new ArrayList<>();

        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Fetching Host TipQA ASL Status Records.", logs);

        try {
            QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;

            if (deltekOptions.companyID == null || deltekOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "TipQA ASL Approval filter 'companyID' is empty");
                return false;
            }

            List<TipQaAslOut> tipQaASLRecords = srPartNumberStatusDAO
                    .getTipQAASLRecords(agentInfo.getBusinessUnit(), deltekOptions.companyID, agentInfo.getMrpType());

            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Found " + tipQaASLRecords.size() + " records.", logs);

            for (TipQaAslOut tipQaAslOut : tipQaASLRecords) {

                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Processing TipQA ASL record: (TransId= " + tipQaAslOut.getTransId() +
                                ", PartNumber= " + tipQaAslOut.getPartNumber() + ", supplierNumber= " + tipQaAslOut.getSupplierNumber() +
                                ", TransType= " + tipQaAslOut.getTransType() + ")", logs);
                processSingleTipQaAslRecord(tipQaAslOut, agentInfo, logId, logs);
            }
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceTipQaToDeltekService.processAgentASL Exception: " + e.getMessage(), logs,
                    AgentUtil.getStackTraceMessage(e));
            logger.error("InterfaceTipQaToDeltekService.processAgentASL Exception ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
        return response;
    }

    public TipcpintfxsServiceClientBaseResponseDTO testSoapMethod(String companyId, String systemName, String wsTokenUserName,
                                                                  String wsTokenPassword, String vendorId, String soapMethodXml, AgentInfoDTO agentInfo) throws Exception {
        TipcpintfxsServiceClientBaseResponseDTO soapResponse = null;
        try {
            soapResponse = tipcpintfxsServiceClient.testSoapMethod(
                    companyId, systemName, wsTokenUserName, wsTokenPassword, vendorId, soapMethodXml, agentInfo);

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
            soapResponse = new TipcpintfxsServiceClientBaseResponseDTO();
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
            response.setMessage(TipcpintfxsServiceClient.processXMLStringForDocumentOfTestSoapConnection("TESTVENDOR"));
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        } catch (Exception ex) {
            throw ex;
        }

        return response;
    }

    private void processSingleVendorApprovalRecord(GHostVendorStatus vendorApproval,
                                                   AgentInfoDTO agentInfo,
                                                   long logId,
                                                   List<AgentLogDTO> logs) {
        boolean deltekRequestComplete = false;
        try {
            TipcpintfxsServiceClientBaseResponseDTO soapResponse = tipcpintfxsServiceClient.updateVendorApproval(
                    vendorApproval.getVNumber(), vendorApproval.getVStatus(), vendorApproval.getHostOrganization(), agentInfo);
            switch(soapResponse.getSeverity()) {
                case WARNING:
                    vendorApproval.setErrorMsg(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                case SUCCESS:
                    vendorApproval.setTranstat("C");
                    break;
                case ERROR:
                    vendorApproval.setTranstat("E");
                    vendorApproval.setErrorMsg(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    break;
                default:
                    break;
            }
            deltekRequestComplete = true;
            supplierStatusCodesDAO.updateGHostVendorStatus(vendorApproval);
        } catch (Exception ex) {
            if(deltekRequestComplete == false) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceTipQaToDeltekService.processSingleVendorApprovalRecord Exception(while making soap request): " + ex.getMessage(), logs,
                        AgentUtil.getStackTraceMessage(ex));
            } else {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceTipQaToDeltekService.processSingleVendorApprovalRecord Exception(while saving data in TIPQA): " + ex.getMessage(), logs,
                        AgentUtil.getStackTraceMessage(ex));
            }
            logger.error("InterfaceTipQaToDeltekService.processSingleVendorApprovalRecord Exception "
                    + (deltekRequestComplete ? "(while saving data in TIPQA)" : "(while making soap request)"), ex);
        }
    }

    private void processSingleTipQaAslRecord(TipQaAslOut tipQaAslOut, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        boolean deltekRequestComplete = false;
        try {
            TipcpintfxsServiceClientBaseResponseDTO soapResponse = tipcpintfxsServiceClient.updateTipQaAsl(
                    tipQaAslOut.getPartNumber(), tipQaAslOut.getPartRevision(), tipQaAslOut.getPnAslStatus(), tipQaAslOut.getSupplierNumber(), tipQaAslOut.getTransType(), tipQaAslOut.getHostOrganizationAsl(), agentInfo);
            switch (soapResponse.getSeverity()) {
                case WARNING:
                    tipQaAslOut.setErrorMsg(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                case SUCCESS:
                    tipQaAslOut.setTranstat("C");
                    break;
                case ERROR:
                    tipQaAslOut.setTranstat("E");
                    tipQaAslOut.setErrorMsg(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    break;
                default:
                    break;
            }
            deltekRequestComplete = true;

            GHostVendorPartStatus gHostVendorPartStatus = new GHostVendorPartStatus();
            PropertyHelper.copyProperties(tipQaAslOut, gHostVendorPartStatus);
            srPartNumberStatusDAO.updateGHostVendorPartStatus(gHostVendorPartStatus);
        } catch (Exception ex) {
            if (deltekRequestComplete == false) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceTipQaToDeltekService.processSingleTipQaAslRecord Exception(while making soap request): " + ex.getMessage(), logs,
                        AgentUtil.getStackTraceMessage(ex));
            } else {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceTipQaToDeltekService.processSingleTipQaAslRecord Exception(while saving data in TIPQA): " + ex.getMessage(), logs,
                        AgentUtil.getStackTraceMessage(ex));
            }
            logger.error("InterfaceTipQaToDeltekService.processSingleTipQaAslRecord Exception "
                    + (deltekRequestComplete ? "(while saving data in TIPQA)" : "(while making soap request)"), ex);
        }
    }
    
    @Override
    Boolean processAgentManufacturing(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = true;

        List<AgentLogDTO> logs = new ArrayList<>();

        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Fetching Host Manufacturing Records.", logs);

        try {
            QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;

            if (deltekOptions.companyID == null || deltekOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Manufacturing filter 'companyID' is empty");
                return false;
            }

            List<GHostTrans> manufacturingRecordsList = gHostTransDAO.getGHostTransListForManufacturingOutbound(agentInfo.getBusinessUnit(), deltekOptions.companyID);

            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Found " + manufacturingRecordsList.size() + " records.", logs);

            for (GHostTrans manufacturingRecord : manufacturingRecordsList) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Processing Manufacturing Record: (Operation Code = " + manufacturingRecord.getOperationCode()
                                + ", Operation Status= " + manufacturingRecord.getOperationStatus() + ")", logs);
                processSingleManufacturingRecord(manufacturingRecord, agentInfo, logId, logs);
            }
        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceTipQaToDeltekService.processAgentManufacturing Exception: " + e.getMessage(), logs,
                    AgentUtil.getStackTraceMessage(e));
            response = false;
            logger.error(e);
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
        return response;
    }

    private void processSingleManufacturingRecord(GHostTrans manufacturingRecord, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        boolean deltekRequestComplete = false;
        try {
            TipcpintfxsServiceClientBaseResponseDTO soapResponse = tipcpintfxsServiceClient.updateManufacturing(manufacturingRecord, agentInfo);
            switch (soapResponse.getSeverity()) {
                case WARNING:
                    manufacturingRecord.setErrorMsg(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                case SUCCESS:
                    manufacturingRecord.setTranstat("C");
                    break;
                case ERROR:
                    manufacturingRecord.setTranstat("E");
                    manufacturingRecord.setErrorMsg(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    break;
                default:
                    break;
            }
            deltekRequestComplete = true;
            gHostTransDAO.updateGHostTrans(manufacturingRecord);
        } catch (Exception ex) {
            if (!deltekRequestComplete) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceTipQaToDeltekService.processSingleManufacturingRecord Exception(while making soap request): " + ex.getMessage(), logs,
                        AgentUtil.getStackTraceMessage(ex));
            } else {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceTipQaToDeltekService.processSingleManufacturingRecord Exception(while saving data in TIPQA): " + ex.getMessage(), logs,
                        AgentUtil.getStackTraceMessage(ex));
            }
            logger.error("InterfaceTipQaToDeltekService.processSingleManufacturingRecord Exception "
                    + (deltekRequestComplete ? "(while saving data in TIPQA)" : "(while making soap request)"), ex);
        }
    }

    @Override
    public Boolean processAgentOperation(AgentInfoDTO agentInfo, long logId) throws Exception {
        List<AgentLogDTO> logs = new ArrayList<>();
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Fetching Host Operation Records.", logs);
        try {
            QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;
            if (StringHelper.isNullorEmpty(deltekOptions.companyID)) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Operation filter 'companyID' is empty");
                return false;
            }
            List<GHostTrans> operationInspectionList = gHostTransDAO.getGHostTransListForOperationOutbound(agentInfo.getBusinessUnit(), deltekOptions.companyID);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    "Found " + operationInspectionList.size() + " records.", logs);
            for(GHostTrans operationInspection : operationInspectionList) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Processing Operation record: (QA Order Number = " + operationInspection.getQaOrderNumber() +
                                ", Operation Code = " + operationInspection.getOperationCode() + ")", logs);

                processSingleOperationRecord(operationInspection, agentInfo, logId, logs);
            }

        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceTipQaToDeltekService.processAgentOperation Exception: " + e.getMessage(), logs, AgentUtil.getStackTraceMessage(e));
            logger.error("InterfaceTipQaToDeltekService.processAgentOperation Exception ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
        return true;
    }

    private void processSingleOperationRecord(GHostTrans operationInsp, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        boolean deltekRequestComplete = false;
        try {
            TipcpintfxsServiceClientBaseResponseDTO soapResponse = tipcpintfxsServiceClient.insertOperationInspection(operationInsp, agentInfo);
            switch (soapResponse.getSeverity()) {
                case WARNING:
                    operationInsp.setErrorMsg(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                case SUCCESS:
                    operationInsp.setTranstat("C");
                    break;
                case ERROR:
                    operationInsp.setTranstat("E");
                    operationInsp.setErrorMsg(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    break;
                default:
                    break;
            }
            deltekRequestComplete = true;
            gHostTransDAO.saveOrUpdateGHostTrans(operationInsp, false);
        } catch (Exception ex) {
            if (!deltekRequestComplete) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceTipQaToDeltekService.processSingleOperationRecord Exception(while making soap request): " + ex.getMessage(), logs,
                        AgentUtil.getStackTraceMessage(ex));
            } else {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceTipQaToDeltekService.processSingleOperationRecord Exception(while saving data in TIPQA): " + ex.getMessage(), logs,
                        AgentUtil.getStackTraceMessage(ex));
            }
            logger.error("InterfaceTipQaToDeltekService.processSingleOperationRecord Exception "
                    + (deltekRequestComplete ? "(while saving data in TIPQA)" : "(while making soap request)"), ex);
        }
    }

    @Override
    Boolean processAgentSnAssignOut(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = true;
        List<AgentLogDTO> logs = new ArrayList<>();
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Fetching Serial Assign Records.", logs);

        try {
            QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;

            if(deltekOptions.companyID == null || deltekOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Host Serial Assign filter 'companyID' is empty");
                return false;
            }

            SnSetup snSetup = snProcDAO.getSnSetup(agentInfo.getBusinessUnit());
            List<GHostSerialAssignments> hostSerialAssignmentsList = snProcDAO.getGHostSerialAssignList(agentInfo.getBusinessUnit(),
                    deltekOptions.companyID, snSetup.getDfltLabelOpCode());
            List<GHostSerialAssignments> hostSnAssignmentsQueue = new ArrayList<>();

            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Found " + hostSerialAssignmentsList.size() + " records.", logs);

            for( int index = 0; index < hostSerialAssignmentsList.size(); index++){
                hostSnAssignmentsQueue.add(hostSerialAssignmentsList.get(index));
                if(shouldSendSnAssignmentRecords(index, hostSerialAssignmentsList)){
                    processSerialAssignRecords(hostSnAssignmentsQueue, agentInfo, logId, logs);
                    hostSnAssignmentsQueue.clear();
                }
            }

        } catch (Exception e) {
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    "InterfaceTipQaToDeltekService.processAgentSnAssignOut Exception: " + e.getMessage(), logs,
                    AgentUtil.getStackTraceMessage(e));
            logger.error("InterfaceTipQaToDeltekService.processAgentSnAssignOut Exception ", e);
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
        return response;
    }

    private void processSerialAssignRecords(List<GHostSerialAssignments> hostSerialAssignments,
                                                 AgentInfoDTO agentInfo,
                                                 long logId,
                                                 List<AgentLogDTO> logs) {
        boolean deltekRequestComplete = false;
        try {
            List<String> serialIds = hostSerialAssignments.stream().map(item -> item.getSerialnum()).collect(Collectors.toList());
            String workOrder = hostSerialAssignments.get(0).getWorkOrder();
            String hostOrg = hostSerialAssignments.get(0).getHostOrganization();
            TipcpintfxsServiceClientBaseResponseDTO soapResponse = tipcpintfxsServiceClient.insertSnAssignOut(serialIds, workOrder, hostOrg, agentInfo);
            String transStatTobeSaved = "";

            switch(soapResponse.getSeverity()) {
                case WARNING:
                    transStatTobeSaved = "R";
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                    logger.error(soapResponse.getMessage());
                    break;
                case SUCCESS:
                    transStatTobeSaved = "C";
                    break;
                case ERROR:
                    transStatTobeSaved = "E";
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    logger.error(soapResponse.getMessage());
                    break;
                default:
                    break;
            }
            for(GHostSerialAssignments hostSerialAssignmentToBeUpdated: hostSerialAssignments){
                hostSerialAssignmentToBeUpdated.setTranstat(transStatTobeSaved);
                hostSerialAssignmentToBeUpdated.setErrorMsg(soapResponse.getMessage());
                snProcDAO.saveOrUpdateGHostSerialAssignments(hostSerialAssignmentToBeUpdated);
            }
            deltekRequestComplete = true;

        } catch (Exception ex) {
            if(!deltekRequestComplete) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceTipQaToDeltekService.processSingleSerialAssignRecord Exception(while making soap request): " + ex.getMessage(), logs,
                        AgentUtil.getStackTraceMessage(ex));
            } else {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                        "InterfaceTipQaToDeltekService.processSingleSerialAssignRecord Exception(while saving data in TIPQA): " + ex.getMessage(), logs,
                        AgentUtil.getStackTraceMessage(ex));
            }
            logger.error("InterfaceTipQaToDeltekService.processSingleSerialAssignRecord Exception "
                    + (deltekRequestComplete ? "(while saving data in TIPQA)" : "(while making soap request)"), ex);
        }
    }


    private void putExceptionLog(AgentInfoDTO agentInfo,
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

        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                sb.toString() + ex.getMessage(), logs,
                AgentUtil.getStackTraceMessage(ex));
        logger.error(sb.toString(), ex);
    }

    @Override
    public Boolean processAgentReceiverOut(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = true;

        List<AgentLogDTO> logs = new ArrayList<>();

        try {
            QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;

            if(deltekOptions.companyID == null || deltekOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Receiver Out filter 'companyID' is empty");
                return false;
            }

            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Fetching Host Trans Records.", logs);
            List <GHostTrans> hostTransList = gHostTransDAO.getGHostTransListForReceiver(agentInfo);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Found "+ hostTransList.size() + " records.", logs);

            for(GHostTrans hostTrans: hostTransList) {
                hostTrans.setTranstat("P"); // Processing
                gHostTransDAO.saveOrUpdateGHostTrans(hostTrans, false);
            }

            for(GHostTrans hostTrans: hostTransList) {
               try {
                   processSingleReceiverOutHostTrans(agentInfo, logId, logs, hostTrans);
               } catch (Exception processSingleException) {
                   // it might not be possible to come here, still for safety as we are setting transtat to P earlier
                   hostTrans.setTranstat("E");
                   gHostTransDAO.saveOrUpdateGHostTrans(hostTrans, false);
               }
            }
        } catch (Exception e) {
            putExceptionLog(agentInfo, logId, logs, "processAgentReceiverOut", e, null);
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

    private void processSingleReceiverOutHostTrans(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, GHostTrans hostTrans) {
        try {
            String debugMsg = String.format("Processing GHostTrans for (Receiver Number = %s; RISN = %s; HOST_INSP_ID = %s; TRANS_ID = %s)",
                    hostTrans.getQaOrderNumber(),
                    hostTrans.getInspId() == null ? "" : hostTrans.getInspId().toString(),
                    hostTrans.getHostInspId() == null ? "" : hostTrans.getHostInspId().toString(),
                    String.valueOf(hostTrans.getTransId()));
            agentLog.addAgentLogDetails(agentInfo,
                    logId,
                    EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                    debugMsg, logs);
            if (StringHelper.isNullorEmpty(hostTrans.getInspBy())) {
                String errorMsg = String.format("\"Receiving Inspection Disposition: Parameter DELTEK Application Config/Default Personnel Id to be sent to DELTEK for an Automated Receiver Disposition\" is empty. (Receiver Number = %s; RISN = %s; HOST_INSP_ID = %s; TRANS_ID = %s)",
                        hostTrans.getQaOrderNumber(),
                        hostTrans.getInspId() == null ? "" : hostTrans.getInspId().toString(),
                        hostTrans.getHostInspId() == null ? "" : hostTrans.getHostInspId().toString(),
                        String.valueOf(hostTrans.getTransId()));
                agentLog.addAgentLogDetails(agentInfo,
                        logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        errorMsg, logs);
                updateHostTransRecordForReceiverOut(hostTrans, "E", errorMsg);
                return;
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
                agentLog.addAgentLogDetails(agentInfo,
                        logId,
                        EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        errorMsg, logs);
                updateHostTransRecordForReceiverOut(hostTrans, "E", errorMsg);
                return;
            }

            Date currentDate = dateUtils.getCurrentDBDate();
            RcminspInsphdrQcinspections receiverOutSoapRequestDTO = new RcminspInsphdrQcinspections();
            GHostReceiverStatus ghrStatus = inspectionDAO.getGHostReceiverStatus(hostTrans.getBusinessUnit(), hostTrans.getInspId());
            boolean ghrStatusExist = ghrStatus != null;
            setHeaderFieldsOfReceiverOutRootFromHostTrans(receiverOutSoapRequestDTO, hostTrans, ghrStatusExist, currentDate);
            setHeaderFieldsOfReceiverInspectionDetailsFromHostTrans(receiverOutSoapRequestDTO, hostTrans, ghrStatus, inspImplId);
            List<GHostTransDisp> hostTransDispList = gHostTransDispDAO.getGHostTransDispListForReceiver(
                    hostTrans.getQaOrderNumber(),
                    hostTrans.getHostInspId(),
                    hostTrans.getBusinessUnit());
            setCommonInspectionRecordsForReceiverOut(receiverOutSoapRequestDTO, hostTrans, hostTransDispList, agentInfo, logId, logs);
            setRejectionInspectionQtyRecordsForReceiverOut(receiverOutSoapRequestDTO, hostTrans, hostTransDispList, ghrStatusExist);

            TipcpintfxsServiceClientBaseResponseDTO soapResponse = tipcpintfxsServiceClient.updateReceiverOut(receiverOutSoapRequestDTO, hostTrans.getHostOrganization(), agentInfo);
            logger.debug("InterfaceTIipQaToDeltekService.processSingleReceiverOutHostTrans wsRequest: " + soapResponse.getSoapMethodRequest());
            //agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "wsRequest: " + soapResponse.getSoapMethodRequest(), logs);
            switch(soapResponse.getSeverity()) {
                case WARNING:
                    hostTrans.setErrorMsg(soapResponse.getMessage());
                    logger.error(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                case SUCCESS:
                    hostTrans.setTranstat("C");
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Successfully saved in DELTEK Interface", logs);
                    processReceiverOutRecordAfterSuccessfulResponse(
                            hostTrans, receiverOutSoapRequestDTO, ghrStatus, agentInfo, logId, logs, currentDate);
                    break;
                case ERROR:
                    hostTrans.setTranstat("E");
                    hostTrans.setErrorMsg(soapResponse.getMessage());
                    logger.error(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    break;
                default:
                    break;
            }
            gHostTransDAO.updateGHostTrans(hostTrans);
            for(GHostTransDisp transDisp:hostTransDispList) {
                if((!StringHelper.isNullorEmpty(transDisp.getDisposition())) && "ANRS".contains(transDisp.getDisposition())) {
                    transDisp.setTranstat(hostTrans.getTranstat());
                    gHostTransDispDAO.updateGHostTransDisp(transDisp);
                }
            }
        } catch (Exception ex) {
            hostTrans.setTranstat("E");
            gHostTransDAO.saveOrUpdateGHostTrans(hostTrans, false);
            putExceptionLog(agentInfo, logId, logs, "processSingleReceiverOutHostTrans", ex, null);
        }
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
            Date currentDate) {
        receiverOutSoapRequestDTO.setTransType(ghrStatusExist
                ? EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.SELECT
                : EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.INSERT);
        receiverOutSoapRequestDTO.setInspId(hostTrans.getCostpointQcInspectId());
        receiverOutSoapRequestDTO.setInspDate(
                getDateStringForDeltekOutbound(
                        hostTrans.getDateCompleted() == null ? currentDate : hostTrans.getDateCompleted()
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
            String inspImplId) {
        RcminspInsplnInspdetails rcminspInsplnInspdetails = new RcminspInsplnInspdetails();
        rcminspInsplnInspdetails.setTransType(ghrStatus != null
                ? EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.UPDATE
                : EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.INSERT);
        BigDecimal accptQtyInsp = BigDecimal.ZERO; //hostTrans.getHostQtyAccepted();
        if(accptQtyInsp == null || accptQtyInsp.compareTo(BigDecimal.ZERO) == -1) {
            accptQtyInsp = hostTrans.getQtyAccepted();
        }
        BigDecimal qtyMrb = BigDecimal.ZERO; //hostTrans.getHostQtyMrb();
        if(qtyMrb == null || qtyMrb.compareTo(BigDecimal.ZERO) == -1) {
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
            if(rejectQty == null || rejectQty.compareTo(BigDecimal.ZERO) == -1) {
                rejectQty = hostTrans.getQtyRejected();
            }
            BigDecimal scrapQty = BigDecimal.ZERO; //hostTrans.getHostQtyScrap();
            if(scrapQty == null || scrapQty.compareTo(BigDecimal.ZERO) == -1) {
                scrapQty = hostTrans.getQtyScrap();
            }
            BigDecimal destroyedQty = BigDecimal.ZERO; //hostTrans.getHostQtyDestroyed();
            if(destroyedQty == null || destroyedQty.compareTo(BigDecimal.ZERO) == -1) {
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
        rejectionRecord.setTransType(ghrStatusExist
                ? EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.UPDATE
                : EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.INSERT);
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
            try (Session session = sessionFactoryDel.openSession()) {
                String mainViewName = "TIPQA_SERIAL_LOT_SUB_KEY_V";
                Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, mainViewName, agentInfo);
                if (!isMainViewPresent) {
                    agentLog.addAgentLogDetails(
                            agentInfo,
                            logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Serial Lot View: " + mainViewName + " is missing",
                            logs);
                    session.close();
                    sessionFactoryDel = null;
                }
            } catch (Exception ex) {
                putExceptionLog(agentInfo, logId, logs, "getSeseionFactoryToFecthSerialLotSubkey", ex, null);
                sessionFactoryDel = null;
            }
        }
        return sessionFactoryDel;
    }

    private long getMaxLotSerialSubKeyAvailableInView(GHostTrans hostTrans, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        long maxSubKey = 0L;
        SessionFactory sessionFactoryDel = getSeseionFactoryToFecthSerialLotSubkey(agentInfo, logId, logs);
        if(sessionFactoryDel != null) {
            String mainViewName = "TIPQA_SERIAL_LOT_SUB_KEY_V";
            List<Object[]> subKeyList = interfaceDeltekToTipQaDAO.getHostLotSerialSubKey(
                    sessionFactoryDel,
                    mainViewName,
                    hostTrans.getWarehouse(),
                    hostTrans.getQaOrderNumber(),
                    null,
                    null
            );
            if(subKeyList != null && subKeyList.size() > 0) {
                for(Object[] element: subKeyList) {
                    long subkey = element[0] == null ? 0L: ((BigDecimal)element[0]).longValue();
                    maxSubKey = Math.max(maxSubKey, subkey);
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
        Map<String, List<GHostTransDisp>> hostTransDispBySubKey = new HashMap<>();
        for(GHostTransDisp transDisp: hostTransDispList) {
            long subKeyLongValue = transDisp.getHostSerialLotSubKey() == null ? 0L: transDisp.getHostSerialLotSubKey();
            String subKey = objectToString(subKeyLongValue);
            maxSubKey = Math.max(maxSubKey, subKeyLongValue);
            if(!hostTransDispBySubKey.containsKey(subKey)) {
                hostTransDispBySubKey.put(subKey, new ArrayList<>());
            }
            hostTransDispBySubKey.get(subKey).add(transDisp);
        }

        for(Map.Entry<String, List<GHostTransDisp>> entry: hostTransDispBySubKey.entrySet()) {
            if(entry.getKey().equals("0")) {
                for(GHostTransDisp transDisp: entry.getValue()) {
                    MmmsrltInvttrnlnsrltCommon commonRecord = createSingleCommonTraceableRecordForZeroSubKey(transDisp, hostTrans);
                    if(commonRecord != null) {
                        commonRecordList.add(commonRecord);
                    }
                }
            } else {
                BigDecimal acceptedQty = BigDecimal.ZERO;
                BigDecimal rejectQty = BigDecimal.ZERO;
                BigDecimal mrbQty = BigDecimal.ZERO;
                BigDecimal scrapQty = BigDecimal.ZERO;
                GHostTransDisp acceptedRecord = null;
                GHostTransDisp rejectedRecord = null;
                GHostTransDisp scrapedRecord = null;
                for(GHostTransDisp transDisp: entry.getValue()) {
                    if(transDisp.getDisposition() != null && transDisp.getQuantity() != null) {
                        switch(transDisp.getDisposition()) {
                            case "A":
                                acceptedQty = acceptedQty.add(transDisp.getQuantity());
                                acceptedRecord = transDisp;
                                break;
                            case "N":
                                mrbQty = mrbQty.add(transDisp.getQuantity());
                                acceptedRecord = transDisp;
                                break;
                            case "R":
                                rejectQty = rejectQty.add(transDisp.getQuantity());
                                rejectedRecord = transDisp;
                                break;
                            case "S":
                            case "D":
                                scrapQty = scrapQty.add(transDisp.getQuantity());
                                scrapedRecord = transDisp;
                                break;
                            default:
                                break;
                        }
                    }
                }

                if(acceptedRecord == null && rejectedRecord == null && scrapedRecord == null) {
                    continue;
                }

                GHostTransactStatus hostTransactStatus = inspectionDAO.getGHostTransactStatus(
                        acceptedRecord.getBusinessUnit(),
                        hostTrans.getInspId(),
                        acceptedRecord.getHostSerialLotSubKey());
                boolean ghtStatusExist = hostTransactStatus != null;
                if(scrapedRecord == null || rejectedRecord == null) {
                    MmmsrltInvttrnlnsrltCommon commonRecord = createSingleCommonTraceableRecordForReceiverOut(
                            acceptedRecord,
                            acceptedQty,
                            mrbQty,
                            rejectedRecord != null ? rejectQty: scrapQty,
                            rejectedRecord != null ? rejectedRecord: scrapedRecord,
                            hostTrans,
                            entry.getKey(),
                            ghtStatusExist,
                            hostTransactStatus);
                    if(commonRecord != null) {
                        commonRecordList.add(commonRecord);
                    }
                } else {
                    MmmsrltInvttrnlnsrltCommon commonRecord = createSingleCommonTraceableRecordForReceiverOut(
                            acceptedRecord,
                            acceptedQty,
                            mrbQty,
                            rejectQty,
                            rejectedRecord,
                            hostTrans,
                            entry.getKey(),
                            ghtStatusExist,
                            hostTransactStatus);
                    if(commonRecord != null) {
                        commonRecordList.add(commonRecord);
                    }
                    MmmsrltInvttrnlnsrltCommon commonRecordWithScrap = createSingleCommonTraceableRecordForReceiverOut(
                            scrapedRecord,
                            BigDecimal.ZERO,
                            BigDecimal.ZERO,
                            scrapQty,
                            scrapedRecord,
                            hostTrans,
                            objectToString(maxSubKey + 1L),
                            false,
                            null);
                    if(commonRecordWithScrap != null) {
                        commonRecordList.add(commonRecordWithScrap);
                        maxSubKey = maxSubKey + 1L;
                    }
                }
            }
        }

        receiverOutSoapRequestDTO.getRcminspInsplnInspdetails().setMmmsrltInvttrnlnsrltCommonList(commonRecordList);
    }

    private MmmsrltInvttrnlnsrltCommon createSingleCommonTraceableRecordForZeroSubKey(GHostTransDisp transDisp, GHostTrans hostTrans) {
        if(transDisp.getDisposition() != null && transDisp.getQuantity() != null) {
            if(transDisp.getDisposition().equals("A")) {
                return createSingleCommonTraceableRecordForReceiverOut(
                        transDisp,
                        transDisp.getQuantity(),
                        BigDecimal.ZERO,
                        BigDecimal.ZERO,
                        null,
                        hostTrans,
                        "0",
                        false,
                        null);
            } else if(transDisp.getDisposition().equals("N")) {
                return createSingleCommonTraceableRecordForReceiverOut(
                                transDisp,
                                BigDecimal.ZERO,
                                transDisp.getQuantity(),
                                BigDecimal.ZERO,
                                null,
                                hostTrans,
                                "0",
                                false,
                                null);
            } else if(transDisp.getDisposition().equals("R") || transDisp.getDisposition().equals("S")) {
                return createSingleCommonTraceableRecordForReceiverOut(
                                transDisp,
                                BigDecimal.ZERO,
                                BigDecimal.ZERO,
                                transDisp.getQuantity(),
                                transDisp,
                                hostTrans,
                                "0",
                                false,
                                null);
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
            commonRecord.setShelfLifeExpDt(getDateStringForDeltekOutbound(sourceRecord.getShelfLifeExpire()));
        }
        if(ghtStatus == null && hostTrans.getInspId() != null) {
            ghtStatus = new GHostTransactStatus(0, 0, hostTrans.getInspId().longValue(), hostTrans.getBusinessUnit(), Long.valueOf(subKey));
        }
        if(ghtStatus != null) {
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
            ghtStatus.setHostTransQty(transQty);;
        }
        commonRecord.setGhtStatus(ghtStatus);
        return commonRecord;
    }

    private void processReceiverOutRecordAfterSuccessfulResponse(
            GHostTrans hostTrans,
            RcminspInsphdrQcinspections receiverOutSoapRequestDTO,
            GHostReceiverStatus ghrStatus,
            AgentInfoDTO agentInfo,
            long logId,
            List<AgentLogDTO> logs,
            Date currentDate) {

        hostTrans.setHostQtyAccepted(hostTrans.getQtyAccepted());
        hostTrans.setHostQtyMrb(hostTrans.getQtyMrb());
        hostTrans.setHostQtyRejected(hostTrans.getQtyRejected());
        hostTrans.setHostQtyScrap(hostTrans.getQtyScrap());
        hostTrans.setHostQtyDestroyed(hostTrans.getQtyDestroyed());

        agentLog.addAgentLogDetails(
                agentInfo,
                logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Updating RiTransact records' host lot serial sub key",
                logs);
        processRiTransactListForReceiverOut(hostTrans, agentInfo, logId, logs);

        agentLog.addAgentLogDetails(
                agentInfo,
                logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Updating Transact Status",
                logs);
        updateTransactStatusForReceiverOut(hostTrans, receiverOutSoapRequestDTO, agentInfo, logId, logs);
        agentLog.addAgentLogDetails(
                agentInfo,
                logId,
                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG,
                "Updating Receiver Status",
                logs);
        updateReceiverStatusForReceiverOut(hostTrans, receiverOutSoapRequestDTO, ghrStatus, agentInfo, logId, logs, currentDate);
    }

    private boolean processRiTransactListForReceiverOut(GHostTrans hostTrans, AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs) {
        boolean response = true;
        SessionFactory sessionFactoryDel = HostConnectionUtils.getHostConnectionFactory(agentInfo);
        if (!isNull(sessionFactoryDel)) {
            try(Session session = sessionFactoryDel.openSession()) {
                String mainViewName = "TIPQA_SERIAL_LOT_SUB_KEY_V";
                Boolean isMainViewPresent = interfaceDeltekToTipQaDAO.isViewPresent(sessionFactoryDel, mainViewName, agentInfo);
                if(!isMainViewPresent) {
                    agentLog.addAgentLogDetails(
                            agentInfo,
                            logId,
                            EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                            "Serial Lot View: " + mainViewName + " is missing",
                            logs);
                    session.close();
                    return false;
                }
                List<RiTransact> transactList = riTransactDAO.getRiTransactByReceiver(hostTrans.getBusinessUnit(), hostTrans.getQaOrderNumber());
                for(RiTransact transact: transactList) {
                    if(StringHelper.isNullorEmpty(transact.getLotCode())) {
                        continue;
                    }
                    List<Object[]> subKeyList = interfaceDeltekToTipQaDAO.getHostLotSerialSubKey(
                            sessionFactoryDel,
                            mainViewName,
                            hostTrans.getWarehouse(),
                            hostTrans.getQaOrderNumber(),
                            transact.getLotCode(),
                            convertToViewTransTypeFromRiTransactAction(transact.getAction())
                    );
                    if(subKeyList != null && subKeyList.size() > 0) {
                        Long subKey = subKeyList.get(0)[0] == null ? 0: ((BigDecimal)subKeyList.get(0)[0]).longValue();
                        transact.setHostSerialLotSubKey(subKey);
                        riTransactDAO.saveRiTransact(transact);
                    } else {
                        agentLog.addAgentLogDetails(
                                agentInfo,
                                logId,
                                EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                                "No Host Lot Sub Key found for (WAREHOUSE = " + hostTrans.getWarehouse() + ", RISN = " + hostTrans.getQaOrderNumber() + ", Lot Code = " + transact.getLotCode() + ", transType = " + convertToViewTransTypeFromRiTransactAction(transact.getAction()) + ")",
                                logs);
                    }
                }
            } catch (Exception ex) {
                putExceptionLog(agentInfo, logId, logs, "processRiTransactListForReceiverOut", ex, null);
                response = false;
            }
        }

        return response;
    }

    private String convertToViewTransTypeFromRiTransactAction(String action) {
        if(action != null) {
            if("A".equals(action)) {
                return "N";
            } else if ("RSD".contains(action)) {
                return "O";
            } else {
                return "Z";
            }
        }
        return "Z";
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
}
