package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.InterfaceD365ViewsToTipQaDAO;
import com.tiptech.tipqadatamodel.domain.D365ToQAOptions;
import com.tiptech.tipqadatamodel.domain.StgItemMaster;
import com.tiptech.tipqadatamodel.domain.StgOperation;
import com.tiptech.tipqadatamodel.domain.StgWorkCenter;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentLogDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Repository;

import java.util.List;

import static java.util.Objects.isNull;

@Repository(value = "InterfaceD365ToTipQaService")
@Scope("singleton")
public class InterfaceD365ToTipQaService extends InterfaceERPService {

    @Autowired
    private AgentLog agentLog;
    @Autowired
    private InterfaceD365ViewsToTipQaDAO interfaceD365ViewsToTipQaDAO;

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
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processAgentItemMaster", interfaceAgentLogDTO);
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

            SessionFactory sessionFactoryDel = null;

            if(!isNull(sessionFactoryDel)) {
                try{
                    ObjectMapper objectMapper = new ObjectMapper();
                    JsonNode itemJson = objectMapper.createObjectNode(); // TODO: populate through API
                    StgItemMaster stgItemMaster = interfaceD365ViewsToTipQaDAO.populateItemMasterFromJSON(itemJson, agentInfo);
                } finally {

                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processItemMaster", interfaceAgentLogDTO);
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
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.project", interfaceAgentLogDTO);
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

            if(!isNull(sessionFactoryDel)) {
                try{

                } finally {

                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.project", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Project", interfaceAgentLogDTO);
        }

        return response;
    }

    @Override
    public Boolean processAgentRepairOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processRepairOrder(interfaceAgentLogDTO);
        }catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processRepairOrder", interfaceAgentLogDTO);
        }
        return response;
    }

    public  Boolean processRepairOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Repair Order");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if(!isNull(agentOptions.companyID) && agentOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Repair Order filter 'companyID' is empty");
                return false;
            }

            SessionFactory sessionFactoryDel = null;//HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_REPAIR_ORDER_V";
            String viewName = "";

            if(!isNull(sessionFactoryDel)) {
                try{

                } finally {

                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processRepairOrder", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Repair Order", interfaceAgentLogDTO);
        }

        return response;
    }

    @Override
    Boolean processAgentPersonnel(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processPersonnel(interfaceAgentLogDTO);
        }catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processPersonnel", interfaceAgentLogDTO);
        }
        return response;
    }

    public  Boolean processPersonnel(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Personnel");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if(!isNull(agentOptions.companyID) && agentOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Personnel filter 'companyID' is empty");
                return false;
            }

            SessionFactory sessionFactoryDel = null;//HostConnectionUtils.getHostConnectionFactory(agentInfo);
            String viewStr = "TIPQA_PERSONNEL_V";
            String viewName = "";

            if(!isNull(sessionFactoryDel)) {
                try{

                } finally {

                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceDeltekToTipQaService.processPersonnel", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Personnel", interfaceAgentLogDTO);
        }

        return response;
    }

    @Override
    public Boolean processAgentWorkCenter(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processWorkCenter(interfaceAgentLogDTO);
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processAgentWorkCenter", interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processWorkCenter(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started WorkCenter");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if(!isNull(agentOptions.companyID) && agentOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Work Center filter 'companyID' is empty");
                return false;
            }

            SessionFactory sessionFactoryDel = null;

            if(!isNull(sessionFactoryDel)) {
                try{
                    ObjectMapper objectMapper = new ObjectMapper();
                    JsonNode itemJson = objectMapper.createObjectNode(); // TODO: populate through API
                    // API: https://ttdev1d551cfaac00caa36devaos.axcloud.dynamics.com/data/TTResources
                    StgWorkCenter stgWorkCenter = interfaceD365ViewsToTipQaDAO.populateWorkCenterFromJSON(itemJson, agentInfo);
                } finally {
                    // TODO
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processWorkCenter", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Work Center", interfaceAgentLogDTO);
        }
        return response;
    }

    @Override
    public Boolean processAgentOperation(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        try {
            response = processOperation(interfaceAgentLogDTO);
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processAgentOperation", interfaceAgentLogDTO);
        }
        return response;
    }

    public Boolean processOperation(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        Boolean response = false;
        List<AgentLogDTO> logs = interfaceAgentLogDTO.getLogs();
        AgentInfoDTO agentInfo = interfaceAgentLogDTO.getAgentInfo();
        long logId = interfaceAgentLogDTO.getLogId();

        try {
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Operation");
            D365ToQAOptions agentOptions = agentInfo.getInterfaceOptions().d365ToQAOptions;
            if(!isNull(agentOptions.companyID) && agentOptions.companyID.isEmpty()) {
                agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR, "Operation filter 'companyID' is empty");
                return false;
            }

            SessionFactory sessionFactoryDel = null;

            if(!isNull(sessionFactoryDel)) {
                try{
                    ObjectMapper objectMapper = new ObjectMapper();
                    JsonNode operationJson = objectMapper.createObjectNode(); // TODO: populate through API
                    JsonNode ttQualityAssociationEntityJson = objectMapper.createObjectNode(); // TODO: populate through API
                    StgOperation stgOperation = interfaceD365ViewsToTipQaDAO.populateOperationFromJSON(operationJson, ttQualityAssociationEntityJson, agentInfo);
                } finally {
                    // TODO
                }
            }
        } catch (Exception e) {
            logExceptionForAgent(e, "InterfaceD365ToTipQaService.processOperation", interfaceAgentLogDTO);
        } finally {
            completeAgentLogForAgent("Operation", interfaceAgentLogDTO);
        }
        return response;
    }
}
