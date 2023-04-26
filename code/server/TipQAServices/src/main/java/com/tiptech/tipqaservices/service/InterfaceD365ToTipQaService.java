package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.*;
import com.tiptech.tipqadatamodel.dto.*;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.AgentUtil;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Repository;

import java.util.Date;
import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "InterfaceD365ToTipQaService")
@Scope("singleton")
public class InterfaceD365ToTipQaService extends InterfaceERPService {

    @Autowired
    private AgentLog agentLog;
    public Boolean processAgentOnce(AgentProcessRequestDTO request) throws Exception {
        return super.processAgentOnce(request);
    }

    @Override
    public Boolean processAgentItemMaster(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processItemMaster(interfaceAgentLogDTO);
            //response = processSubAgentAltItem(interfaceAgentLogDTO) && response;
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processAgentItemMaster", interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processItemMaster(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started ItemMaster");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if(!isNull(agentOptions.companyID) && agentOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Item Master filter 'companyID' is empty");
                return false;
            }

            SessionFactory sessionFactoryDel = null;//HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_ITEM_MASTER_V";
            String viewName = "";

            if(!isNull(sessionFactoryDel)) {
                try{

                } finally {

                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processItemMaster", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Item Master", interfaceAgentLogDTO);
        }
        return response;
    }

    @Override
    public Boolean processAgentProject(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try{
            response = processProject(interfaceAgentLogDTO);
        }catch (Exception e){
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.project", interfaceAgentLogDTO);
        }
        return response;
    }

    public  Boolean processProject(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Project");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if(!isNull(agentOptions.companyID) && agentOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Project filter 'companyID' is empty");
                return false;
            }

            SessionFactory sessionFactoryDel = null;//HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_PROJECT_V";
            String viewName = "";

            if(!isNull(sessionFactoryDel)) {
                try{

                } finally {

                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.project", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Project", interfaceAgentLogDTO);
        }

        return response;
    }

    public StgProject getProject(){
        StgProject stgProject = new StgProject();
        stgProject.setProject("PROJID");
        stgProject.setProjectDesc("NAME");
        stgProject.setTaskNumber("WBSID");
        stgProject.setTaskName("TaskName");
        stgProject.setContract("PROJINVOICEPROJID");
        // todo: need HostLastImportData as Date Type
        //stgProject.setHostLastImportDate("CREATED_DATE");
        stgProject.setHostOrganization("DATA_AREA");
        // todo: need HostLastModifiedDate as Date Type
        //stgProject.setHostLastModifiedDate("MODIFIED_DATE");
        return stgProject;
    }

}
