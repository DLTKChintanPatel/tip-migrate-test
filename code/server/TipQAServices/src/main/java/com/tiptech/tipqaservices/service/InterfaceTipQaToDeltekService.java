// LINT_TAG EBD7482A787FF27636BF59964813FE7F95355390A5F3E1ED9EC3FE6C66667362
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GHostTransDAO;
import com.tiptech.tipqadatamodel.dao.GHostTransDispDAO;
import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.SrPartNumberStatusDAO;
import com.tiptech.tipqadatamodel.dao.SnProcDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDeltekToTipQaDAO;
import com.tiptech.tipqadatamodel.dao.RiTransactDAO;
import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
import com.tiptech.tipqadatamodel.domain.GHostVendorPartStatus;
import com.tiptech.tipqadatamodel.domain.GHostReceiverStatus;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostSerialAssignments;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GHostTransactStatus;
import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.QAToDeltekOptions;
import com.tiptech.tipqadatamodel.domain.TipQaAslOut;
import com.tiptech.tipqadatamodel.domain.RiTransact;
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
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

@Service(value = "InterfaceTipQaToDeltekService")
@Scope("singleton")
public class InterfaceTipQaToDeltekService extends InterfaceDeltekService {
    final static Logger logger = LogManager.getLogger(InterfaceTipQaToOracleService.class);
    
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

            List<GHostSerialAssignments> hostSerialAssignmentsList = snProcDAO.getGHostSerialAssignList(agentInfo.getBusinessUnit(), deltekOptions.companyID);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Found" + hostSerialAssignmentsList.size() + " records.", logs);

            for(GHostSerialAssignments hostSerialAssignment : hostSerialAssignmentsList) {
                agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL,
                        "Processing serial Assign record: (SerialId= " + hostSerialAssignment.getSerialnum() + ")", logs);

                processSingleSerialAssignRecord(hostSerialAssignment, agentInfo, logId, logs);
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

    private void processSingleSerialAssignRecord(GHostSerialAssignments hostSerialAssignment,
                                                 AgentInfoDTO agentInfo,
                                                 long logId,
                                                 List<AgentLogDTO> logs) {
        boolean deltekRequestComplete = false;
        try {
            TipcpintfxsServiceClientBaseResponseDTO soapResponse = tipcpintfxsServiceClient.insertSnAssignOut(hostSerialAssignment.getSerialnum(),
                    hostSerialAssignment.getWorkOrder(),
                    hostSerialAssignment.getHostOrganization(),
                    agentInfo);

            switch(soapResponse.getSeverity()) {
                case WARNING:
                    hostSerialAssignment.setErrorMsg(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                case SUCCESS:
                    hostSerialAssignment.setTranstat("C");
                    break;
                case ERROR:
                    hostSerialAssignment.setTranstat("E");
                    hostSerialAssignment.setErrorMsg(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    break;
                default:
                    break;
            }
            deltekRequestComplete = true;
            snProcDAO.saveOrUpdateGHostSerialAssignments(hostSerialAssignment);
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

            Map<String, List<GHostTrans>> similarHostTransMap = new HashMap<>();
            hostTransList = combineSimilarHostTransIntoSingleHostTrans(hostTransList, similarHostTransMap);
            agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Found "+ hostTransList.size() + " records after combining records.", logs);

            for(GHostTrans hostTrans: hostTransList) {
                processSingleReceiverOutHostTrans(agentInfo, logId, logs, hostTrans, similarHostTransMap);
            }
        } catch (Exception e) {
            putExceptionLog(agentInfo, logId, logs, "processAgentReceiverOut", e, null);
            response = false;
        } finally {
            agentLog.pushAgentLog(logs, true);
        }
        return response;
    }

    private String generateKeyForHostTrans(String qaOrderNumber, Long hostInspId) {
        return qaOrderNumber + "#" + hostInspId; // as hostInspId is of Long, we can create key by just joining them with # delimiter
    }

    private List<GHostTrans> combineSimilarHostTransIntoSingleHostTrans(List<GHostTrans> hostTransList, Map<String, List<GHostTrans>> similarHostTransMap) {
        Map<String, GHostTrans> combinedHostTransMap = new HashMap<>();

        for(GHostTrans hostTrans: hostTransList) {
            String hostTransKey = generateKeyForHostTrans(hostTrans.getQaOrderNumber(), hostTrans.getHostInspId());
            processHostTransQuantityFields(hostTrans); // setting null quantity as 0
            GHostTrans combinedHostTrans;
            if(combinedHostTransMap.containsKey(hostTransKey)) {
                combinedHostTrans = combinedHostTransMap.get(hostTransKey);
                mergeAllQuantityField(hostTrans, combinedHostTrans);
                combinedHostTrans.setTransId(hostTrans.getTransId());
            } else {
                combinedHostTrans = new GHostTrans();
                PropertyHelper.copyProperties(hostTrans, combinedHostTrans);
                similarHostTransMap.put(hostTransKey, new ArrayList<>());
            }
            combinedHostTransMap.put(hostTransKey, combinedHostTrans);
            similarHostTransMap.get(hostTransKey).add(hostTrans);
        }
        List<GHostTrans> hostTransListWithCombinedInfo = combinedHostTransMap
                .values()
                .stream()
                .sorted(Comparator.comparing(GHostTrans::getTransId))
                .collect(Collectors.toList());

        return hostTransListWithCombinedInfo;
    }


    private void processHostTransQuantityFields(GHostTrans hostTrans) {
        if(hostTrans.getQtyAccepted() == null) {
            hostTrans.setQtyAccepted(BigDecimal.ZERO);
        }
        if(hostTrans.getQtyRejected() == null) {
            hostTrans.setQtyRejected(BigDecimal.ZERO);
        }
        if(hostTrans.getQtyMrb() == null) {
            hostTrans.setQtyMrb(BigDecimal.ZERO);
        }
        if(hostTrans.getQtyScrap() == null) {
            hostTrans.setQtyScrap(BigDecimal.ZERO);
        }
        if(hostTrans.getQtyDestroyed() == null) {
            hostTrans.setQtyDestroyed(BigDecimal.ZERO);
        }
    }

    /**
     * will add all qty fields value from sourceHostTrans to targetHostTrans
     * @param sourceHostTrans from host trans
     * @param targetHostTrans to host trans
     */
    private void mergeAllQuantityField(GHostTrans sourceHostTrans, GHostTrans targetHostTrans) {
        targetHostTrans.setQtyAccepted(targetHostTrans.getQtyAccepted().add(sourceHostTrans.getQtyAccepted()));
        targetHostTrans.setQtyRejected(targetHostTrans.getQtyRejected().add(sourceHostTrans.getQtyRejected()));
        targetHostTrans.setQtyMrb(targetHostTrans.getQtyMrb().add(sourceHostTrans.getQtyMrb()));
        targetHostTrans.setQtyScrap(targetHostTrans.getQtyScrap().add(sourceHostTrans.getQtyScrap()));
        targetHostTrans.setQtyDestroyed(targetHostTrans.getQtyDestroyed().add(sourceHostTrans.getQtyDestroyed()));

        // This addition can be moved to a generic function
        if(targetHostTrans.getHostQtyAccepted() == null || sourceHostTrans.getHostQtyAccepted() == null) {
            targetHostTrans.setHostQtyAccepted(targetHostTrans.getHostQtyAccepted() == null ? sourceHostTrans.getHostQtyAccepted() : targetHostTrans.getHostQtyAccepted());
        } else {
            targetHostTrans.setHostQtyAccepted(targetHostTrans.getHostQtyAccepted().add(sourceHostTrans.getHostQtyAccepted()));
        }
        if(targetHostTrans.getHostQtyRejected() == null || sourceHostTrans.getHostQtyRejected() == null) {
            targetHostTrans.setHostQtyRejected(targetHostTrans.getHostQtyRejected() == null ? sourceHostTrans.getHostQtyRejected() : targetHostTrans.getHostQtyRejected());
        } else {
            targetHostTrans.setHostQtyRejected(targetHostTrans.getHostQtyRejected().add(sourceHostTrans.getHostQtyRejected()));
        }
        if(targetHostTrans.getHostQtyMrb() == null || sourceHostTrans.getHostQtyMrb() == null) {
            targetHostTrans.setHostQtyMrb(targetHostTrans.getHostQtyMrb() == null ? sourceHostTrans.getHostQtyMrb() : targetHostTrans.getHostQtyMrb());
        } else {
            targetHostTrans.setHostQtyMrb(targetHostTrans.getHostQtyMrb().add(sourceHostTrans.getHostQtyMrb()));
        }
        if(targetHostTrans.getHostQtyScrap() == null || sourceHostTrans.getHostQtyScrap() == null) {
            targetHostTrans.setHostQtyScrap(targetHostTrans.getHostQtyScrap() == null ? sourceHostTrans.getHostQtyScrap() : targetHostTrans.getHostQtyScrap());
        } else {
            targetHostTrans.setHostQtyScrap(targetHostTrans.getHostQtyScrap().add(sourceHostTrans.getHostQtyScrap()));
        }
        if(targetHostTrans.getHostQtyDestroyed() == null || sourceHostTrans.getHostQtyDestroyed() == null) {
            targetHostTrans.setHostQtyDestroyed(targetHostTrans.getHostQtyDestroyed() == null ? sourceHostTrans.getHostQtyDestroyed() : targetHostTrans.getHostQtyDestroyed());
        } else {
            targetHostTrans.setHostQtyDestroyed(targetHostTrans.getHostQtyDestroyed().add(sourceHostTrans.getHostQtyDestroyed()));
        }
    }

    private String getDateStringForDeltekOutbound(Date date) {
        SimpleDateFormat deltekDateFormatter = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss");
        return deltekDateFormatter.format(date);
    }

    private void processSingleReceiverOutHostTrans(AgentInfoDTO agentInfo, long logId, List<AgentLogDTO> logs, GHostTrans hostTrans, Map<String, List<GHostTrans>> similarHostTransMap) {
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
                updateHostTransRecordForReceiverOut(hostTrans, "E", errorMsg, similarHostTransMap);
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
                updateHostTransRecordForReceiverOut(hostTrans, "E", errorMsg, similarHostTransMap);
                return;
            }

            Date currentDate = dateUtils.getCurrentDBDate();
            RcminspInsphdrQcinspections receiverOutSoapRequestDTO = new RcminspInsphdrQcinspections();
            GHostReceiverStatus ghrStatus = inspectionDAO.getGHostReceiverStatus(hostTrans.getBusinessUnit(), hostTrans.getInspId());
            boolean ghrStatusExist = ghrStatus != null;
            setHeaderFieldsOfReceiverOutRootFromHostTrans(receiverOutSoapRequestDTO, hostTrans, ghrStatusExist, currentDate);
            setHeaderFieldsOfReceiverInspectionDetailsFromHostTrans(receiverOutSoapRequestDTO, hostTrans, ghrStatusExist, inspImplId);
            setRejectionInspectionQtyRecordsForReceiverOut(receiverOutSoapRequestDTO, hostTrans, ghrStatusExist);
            List<GHostTransDisp> hostTransDispList = gHostTransDispDAO.getGHostTransDispListForReceiver(
                    hostTrans.getQaOrderNumber(),
                    hostTrans.getHostInspId(),
                    hostTrans.getBusinessUnit());
            setCommonInspectionRecordsForReceiverOut(receiverOutSoapRequestDTO, hostTrans, hostTransDispList);

            TipcpintfxsServiceClientBaseResponseDTO soapResponse = tipcpintfxsServiceClient.updateReceiverOut(receiverOutSoapRequestDTO, hostTrans.getHostOrganization(), agentInfo);
            logger.debug("InterfaceTIipQaToDeltekService.processSingleReceiverOutHostTrans wsRequest: " + soapResponse.getSoapMethodRequest());
            //agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "wsRequest: " + soapResponse.getSoapMethodRequest(), logs);
            String transtat = "R";
            String errorMsg = "";
            switch(soapResponse.getSeverity()) {
                case WARNING:
                    errorMsg = soapResponse.getMessage();
                    logger.error(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                case SUCCESS:
                    transtat = "C";
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Successfully saved in DELTEK Interface", logs);
                    processReceiverOutRecordAfterSuccessfulResponse(
                            hostTrans, receiverOutSoapRequestDTO, ghrStatus, agentInfo, logId, logs, currentDate);
                    break;
                case ERROR:
                    transtat = "E";
                    errorMsg = soapResponse.getMessage();
                    logger.error(soapResponse.getMessage());
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Error message: " + soapResponse.getMessage(), logs);
                    break;
                default:
                    break;
            }
            hostTrans.setTranstat(transtat);
            updateHostTransRecordForReceiverOut(hostTrans, transtat, errorMsg, similarHostTransMap);
            for(GHostTransDisp transDisp:hostTransDispList) {
                if((!StringHelper.isNullorEmpty(transDisp.getDisposition())) && "ANRS".contains(transDisp.getDisposition())) {
                    transDisp.setTranstat(hostTrans.getTranstat());
                    gHostTransDispDAO.updateGHostTransDisp(transDisp);
                }
            }
        } catch (Exception ex) {
            putExceptionLog(agentInfo, logId, logs, "processSingleReceiverOutHostTrans", ex, null);
        }
    }

    private void updateHostTransRecordForReceiverOut(GHostTrans combinedHostTrans, String transtat, String errorMsg, Map<String, List<GHostTrans>> similarHostTransMap){
        List<GHostTrans> hostTransList = similarHostTransMap.get(generateKeyForHostTrans(combinedHostTrans.getQaOrderNumber(), combinedHostTrans.getHostInspId()));
        for(GHostTrans hostTrans: hostTransList) {
            hostTrans.setTranstat(transtat);
            if (!StringHelper.isNullorEmpty(errorMsg)) {
                hostTrans.setErrorMsg(errorMsg);
            }
            gHostTransDAO.saveOrUpdateGHostTrans(hostTrans, false);
        }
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
        if (receiverOutSoapRequestDTO.getTransType() == EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.INSERT) {
            receiverOutSoapRequestDTO.setRecptId(hostTrans.getHostOrderNumber());
            receiverOutSoapRequestDTO.setWhseId(hostTrans.getWarehouse());
        }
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
            boolean ghrStatusExist,
            String inspImplId) {
        RcminspInsplnInspdetails rcminspInsplnInspdetails = new RcminspInsplnInspdetails();
        rcminspInsplnInspdetails.setTransType(ghrStatusExist
                ? EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.UPDATE
                : EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.INSERT);
        BigDecimal accptQtyInsp = hostTrans.getHostQtyAccepted();
        if(accptQtyInsp == null || accptQtyInsp.compareTo(BigDecimal.ZERO) == -1) {
            accptQtyInsp = hostTrans.getQtyAccepted();
        }
        BigDecimal qtyMrb = hostTrans.getHostQtyMrb();
        if(qtyMrb == null || qtyMrb.compareTo(BigDecimal.ZERO) == -1) {
            qtyMrb = hostTrans.getQtyMrb();
        }
        if(accptQtyInsp.compareTo(BigDecimal.ZERO) > 0) {
            rcminspInsplnInspdetails.setAccptLocId(hostTrans.getLocationAccept());
            rcminspInsplnInspdetails.setAccptQtyInsp(objectToString(accptQtyInsp));
        }

        rcminspInsplnInspdetails.setInspEmplId(inspImplId);

        if(qtyMrb.compareTo(BigDecimal.ZERO) > 0) {
            rcminspInsplnInspdetails.setMrbLocId(hostTrans.getLocationMrb());
            rcminspInsplnInspdetails.setMrbQtyInsp(objectToString(qtyMrb));
        }
        rcminspInsplnInspdetails.setPoLnNo(objectToString(hostTrans.getLineNumber()));
        rcminspInsplnInspdetails.setSubLnKey(objectToString(hostTrans.getReceiptLine()));
        receiverOutSoapRequestDTO.setRcminspInsplnInspdetails(rcminspInsplnInspdetails);
    }

    private void setRejectionInspectionQtyRecordsForReceiverOut(
            RcminspInsphdrQcinspections receiverOutSoapRequestDTO,
            GHostTrans hostTrans,
            boolean ghrStatusExist) {
        List<RcminspInsplnrejRejectioninf> rcminspInsplnrejRejectioninfList = new ArrayList<>();
        BigDecimal rejectQty = hostTrans.getHostQtyRejected();
        if(rejectQty == null || rejectQty.compareTo(BigDecimal.ZERO) == -1) {
            rejectQty = hostTrans.getQtyRejected();
        }
        BigDecimal scrapQty = hostTrans.getHostQtyScrap();
        if(scrapQty == null || scrapQty.compareTo(BigDecimal.ZERO) == -1) {
            scrapQty = hostTrans.getQtyScrap();
        }
        if(rejectQty != null && rejectQty.compareTo(BigDecimal.ZERO) > 0) {
            rcminspInsplnrejRejectioninfList.add(
                    createSingleRejectionInspectionQtyRecordForReceiverOut(
                            hostTrans, "R", objectToString(rejectQty), ghrStatusExist
                    ));
        }
        if(scrapQty != null && scrapQty.compareTo(BigDecimal.ZERO) > 0) {
            rcminspInsplnrejRejectioninfList.add(
                    createSingleRejectionInspectionQtyRecordForReceiverOut(
                            hostTrans, "S", objectToString(scrapQty), ghrStatusExist
                    ));
        }
        receiverOutSoapRequestDTO.getRcminspInsplnInspdetails()
                .setRcminspInsplnrejRejectioninfList(rcminspInsplnrejRejectioninfList);
    }

    private RcminspInsplnrejRejectioninf createSingleRejectionInspectionQtyRecordForReceiverOut(
            GHostTrans hostTrans,
            String type,
            String quantity,
            boolean ghrStatusExist) {
        RcminspInsplnrejRejectioninf rejectionRecord = new RcminspInsplnrejRejectioninf();
        rejectionRecord.setTransType(ghrStatusExist
                ? EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.UPDATE
                : EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.INSERT);
        rejectionRecord.setRcminspInsplnrejRejectioninfRejQty(quantity);
        rejectionRecord.setsOpRejDispnCd(hostTrans.getPaymentDisp());
        rejectionRecord.setsRejDispnCd(type);
        rejectionRecord.setRejLocId(hostTrans.getLocationReject());
        rejectionRecord.setRejRsnCd(hostTrans.getReasonCdReject());
        if("S".equals(type)) {
            rejectionRecord.setScrpRsnCd(objectToString(hostTrans.getReasonCdScrap()));
        }
        return rejectionRecord;
    }

    private void setCommonInspectionRecordsForReceiverOut(
            RcminspInsphdrQcinspections receiverOutSoapRequestDTO,
            GHostTrans hostTrans,
            List<GHostTransDisp> hostTransDispList) {
        List<MmmsrltInvttrnlnsrltCommon> commonRecordList = new ArrayList<>();
        Map<String, List<GHostTransDisp>> hostTransDispBySubKey = new HashMap<>();
        for(GHostTransDisp transDisp: hostTransDispList) {
            String subKey = objectToString(transDisp.getHostSerialLotSubKey());
            if(StringHelper.isNullorEmpty(subKey)) {
                subKey = "0";
            }
            if(!hostTransDispBySubKey.containsKey(subKey)) {
                hostTransDispBySubKey.put(subKey, new ArrayList<>());
            }
            hostTransDispBySubKey.get(subKey).add(transDisp);
        }

        for(Map.Entry<String, List<GHostTransDisp>> entry: hostTransDispBySubKey.entrySet()) {
            if(entry.getKey().equals("0")) {
                GHostTransactStatus hostTransactStatus = inspectionDAO.getGHostTransactStatus(
                        hostTrans.getBusinessUnit(),
                        hostTrans.getInspId(),
                        0);
                for(GHostTransDisp transDisp: entry.getValue()) {
                    if(transDisp.getDisposition() != null && transDisp.getQuantity() != null) {
                        if(transDisp.getDisposition().equals("A")) {
                            commonRecordList.add(
                                    createSingleCommonTraceableRecordForReceiverOut(
                                            transDisp,
                                            transDisp.getQuantity(),
                                            BigDecimal.ZERO,
                                            BigDecimal.ZERO,
                                            null,
                                            hostTrans,
                                            "0",
                                            false,
                                            hostTransactStatus));
                        } else if(transDisp.getDisposition().equals("N")) {
                            commonRecordList.add(
                                    createSingleCommonTraceableRecordForReceiverOut(
                                            transDisp,
                                            BigDecimal.ZERO,
                                            transDisp.getQuantity(),
                                            BigDecimal.ZERO,
                                            null,
                                            hostTrans,
                                            "0",
                                            false,
                                            hostTransactStatus));
                        } else if(transDisp.getDisposition().equals("R") || transDisp.getDisposition().equals("S")) {
                            commonRecordList.add(
                                    createSingleCommonTraceableRecordForReceiverOut(
                                            transDisp,
                                            BigDecimal.ZERO,
                                            BigDecimal.ZERO,
                                            transDisp.getQuantity(),
                                            transDisp,
                                            hostTrans,
                                            "0",
                                            false,
                                            hostTransactStatus));
                        }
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
                        if(transDisp.getDisposition().equals("A")) {
                            acceptedQty = acceptedQty.add(transDisp.getQuantity());
                            acceptedRecord = transDisp;
                        } else if(transDisp.getDisposition().equals("N")) {
                            mrbQty = mrbQty.add(transDisp.getQuantity());
                            acceptedRecord = transDisp;
                        } else if(transDisp.getDisposition().equals("R")) {
                            rejectQty = rejectQty.add(transDisp.getQuantity());
                            rejectedRecord = transDisp;
                        } else if(transDisp.getDisposition().equals("S")) {
                            scrapQty = scrapQty.add(transDisp.getQuantity());
                            scrapedRecord = transDisp;
                        }
                    }
                }
                if(acceptedRecord == null && rejectedRecord == null && scrapedRecord == null) {
                    continue;
                }
                if(acceptedRecord == null) {
                    acceptedRecord = rejectedRecord != null ? rejectedRecord: scrapedRecord;
                }
                GHostTransactStatus hostTransactStatus = inspectionDAO.getGHostTransactStatus(
                        acceptedRecord.getBusinessUnit(),
                        hostTrans.getInspId(),
                        acceptedRecord.getHostSerialLotSubKey());
                boolean ghtStatusExist = hostTransactStatus != null;
                if(acceptedRecord == null && rejectedRecord == null) {
                    commonRecordList.add(
                            createSingleCommonTraceableRecordForReceiverOut(
                                    acceptedRecord,
                                    acceptedQty,
                                    mrbQty,
                                    rejectQty,
                                    null,
                                    hostTrans,
                                    entry.getKey(),
                                    ghtStatusExist,
                                    hostTransactStatus));
                } else if(acceptedRecord == null || rejectedRecord == null) {
                    commonRecordList.add(
                            createSingleCommonTraceableRecordForReceiverOut(
                                    acceptedRecord,
                                    acceptedQty,
                                    mrbQty,
                                    rejectedRecord != null ? rejectQty: scrapQty,
                                    rejectedRecord != null ? rejectedRecord: scrapedRecord,
                                    hostTrans,
                                    entry.getKey(),
                                    ghtStatusExist,
                                    hostTransactStatus));
                } else {
                    commonRecordList.add(
                            createSingleCommonTraceableRecordForReceiverOut(
                                    acceptedRecord,
                                    acceptedQty,
                                    mrbQty,
                                    rejectQty,
                                    rejectedRecord,
                                    hostTrans,
                                    entry.getKey(),
                                    ghtStatusExist,
                                    hostTransactStatus));
                    commonRecordList.add(
                            createSingleCommonTraceableRecordForReceiverOut(
                                    scrapedRecord,
                                    BigDecimal.ZERO,
                                    BigDecimal.ZERO,
                                    scrapQty,
                                    scrapedRecord,
                                    hostTrans,
                                    "0",
                                    ghtStatusExist,
                                    hostTransactStatus));
                }
            }
        }

        receiverOutSoapRequestDTO.getRcminspInsplnInspdetails().setMmmsrltInvttrnlnsrltCommonList(commonRecordList);
    }

    private MmmsrltInvttrnlnsrltCommon createSingleCommonTraceableRecordForReceiverOut(
            GHostTransDisp acceptedRecord,
            BigDecimal acceptedQty,
            BigDecimal mrbQty,
            BigDecimal rejectQty,
            GHostTransDisp rejectedRecord,
            GHostTrans hostTrans,
            String subKey,
            boolean ghtStatusExist,
            GHostTransactStatus ghtStatus
    ) {
        MmmsrltInvttrnlnsrltCommon commonRecord = new MmmsrltInvttrnlnsrltCommon();
        commonRecord.setTransType(ghtStatusExist
                ? EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.UPDATE
                : EnumTypes.DELTEK_OUTBOUND_OBJECT_TRANS_TYPE.INSERT);
        commonRecord.setSubKey(subKey);
        commonRecord.setTrnQty(objectToString(acceptedQty.add(mrbQty).add(rejectQty)));
        commonRecord.setLotId(acceptedRecord != null ? acceptedRecord.getLotCode() : null);
        if(acceptedQty.compareTo(BigDecimal.ZERO) > 0) {
            commonRecord.setMmmsrltInvttrnlnsrltCommonAccptQty(objectToString(acceptedQty));
        }
        if(mrbQty.compareTo(BigDecimal.ZERO) > 0) {
            commonRecord.setMmmsrltInvttrnlnsrltCommonMrbQty(objectToString(mrbQty));
        }
        if(rejectedRecord != null) {
            commonRecord.setRejectionDisposition(rejectedRecord.getDisposition());
            commonRecord.setRejectionLocation(hostTrans.getLocationReject());
            commonRecord.setRejectionQty(objectToString(rejectedRecord.getQuantity()));
            commonRecord.setRejectionReason(objectToString(hostTrans.getReasonCdReject()));
        }
        if(acceptedRecord != null && !StringHelper.isNullorEmpty(acceptedRecord.getSerialNum())) {
            commonRecord.setSerialId(acceptedRecord.getSerialNum());
        }
        if(acceptedRecord != null && acceptedRecord.getShelfLifeExpire() != null) {
            commonRecord.setShelfLifeExpDt(getDateStringForDeltekOutbound(acceptedRecord.getShelfLifeExpire()));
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
            } else if ("R".equals(action)) {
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
            PropertyHelper.copyProperties(ghrStatus, receiverStatus);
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
}
