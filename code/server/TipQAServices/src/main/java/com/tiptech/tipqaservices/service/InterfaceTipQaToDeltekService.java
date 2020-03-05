// LINT_TAG DE041989FBA7DD4385343020BB0C04168AAAEC01F53580D02DC5587C00EDB18B
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dao.SupplierStatusCodesDAO;
import com.tiptech.tipqadatamodel.domain.GHostVendorStatus;
import com.tiptech.tipqadatamodel.domain.QAToDeltekOptions;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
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
    private TipcpintfxsServiceClient tipcpintfxsServiceClient;
    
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
}
