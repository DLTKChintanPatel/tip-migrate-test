// LINT_TAG B0FF3B2A0E7A0C234EDFDDD9C0C34BEAA2A1C476A99A7302A362E1B831BCAF57
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GHostTransDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.SrPartNumberStatusDAO;
import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
import com.tiptech.tipqadatamodel.domain.GHostVendorPartStatus;
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.QAToDeltekOptions;
import com.tiptech.tipqadatamodel.domain.TipQaAslOut;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.TipcpintfxsServiceClientBaseResponseDTO;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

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
    
    public Boolean processAgent(AgentProcessRequestDTO request) throws Exception {
        return super.processAgent(request);
    }
    
    @Override
    Boolean processAgentVendorApproval(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = true;
        
        List<AgentLogDTO> logs = new ArrayList<>();
        
        agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Fetching Host Vendor Status Records.", logs);
        
        try {
            QAToDeltekOptions deltekOptions = agentInfo.getInterfaceOptions().qAToDeltekOptions;

            if(deltekOptions.companyID == null || deltekOptions.companyID.isEmpty()) {
                agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Vendor Approval filter 'companyID' is empty");
                return false;
            }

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
                    .getTipQAASLRecords(agentInfo.getBusinessUnit(), deltekOptions.companyID, EnumTypes.MRP_TYPE.DELTEK);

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

    public Boolean testSoapConnection(String companyId, String systemName, String vendorId, AgentInfoDTO agentInfo) throws Exception {
        Boolean isConnectionEstablished = false;

        try {
            TipcpintfxsServiceClientBaseResponseDTO soapResponse = tipcpintfxsServiceClient.testSoapConnection(
                    companyId, systemName, vendorId, agentInfo);

            switch(soapResponse.getSeverity()) {
                case WARNING:
                case SUCCESS:
                case ERROR:
                    isConnectionEstablished = true;
                    break;
                default:
                    break;
            }
        } catch (Exception ex) {
            throw ex;
        }

        return isConnectionEstablished;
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
                    tipQaAslOut.setErrorMsg(shortenMsg(soapResponse.getMessage()));
                    agentLog.addAgentLogDetails(agentInfo, logId, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Deltek server throws Info/Warning message: " + soapResponse.getMessage(), logs);
                case SUCCESS:
                    tipQaAslOut.setTranstat("C");
                    break;
                case ERROR:
                    tipQaAslOut.setTranstat("E");
                    tipQaAslOut.setErrorMsg(shortenMsg(soapResponse.getMessage()));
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

    private  String shortenMsg(String msg){
        return msg.substring(0, 97) + "...";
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
}
