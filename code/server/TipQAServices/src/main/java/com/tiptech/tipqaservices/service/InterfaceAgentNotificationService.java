package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.StgBase;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentNotificationDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Repository;

import java.util.HashMap;
import java.util.List;

@Repository(value = "InterfaceAgentNotificationService")
public class InterfaceAgentNotificationService {

    final static Logger logger = LogManager.getLogger(InterfaceAgentNotificationService.class);

    public void handleAgentNotifications(StgBase stgBase, HashMap<String, String> identifier, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        if(stgBase.getAgentStat() == EnumTypes.AGENT_STAT.FAILURE) {
            InterfaceAgentNotificationDTO agentNotificationDTO = new InterfaceAgentNotificationDTO();
            BeanUtils.copyProperties(stgBase, agentNotificationDTO);
            agentNotificationDTO.setIdentifiers(identifier);
            agentNotifications.add(agentNotificationDTO);
        }
    }

    public void handleAgentNotifications(String errorMessage, HashMap<String, String> identifier, List<InterfaceAgentNotificationDTO> agentNotifications) throws Exception {
        InterfaceAgentNotificationDTO agentNotificationDTO = new InterfaceAgentNotificationDTO();
        agentNotificationDTO.setAgentStat(EnumTypes.AGENT_STAT.FAILURE);
        agentNotificationDTO.setErrorMsg(errorMessage);
        agentNotificationDTO.setIdentifiers(identifier);
        agentNotifications.add(agentNotificationDTO);
    }

}
