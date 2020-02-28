package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.AgentProcessRequestDTO;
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
    
    public Boolean processAgent(AgentProcessRequestDTO request) throws Exception {
        return super.processAgent(request);
    }
    
    @Override
    Boolean processAgentVendorApproval(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }
}
