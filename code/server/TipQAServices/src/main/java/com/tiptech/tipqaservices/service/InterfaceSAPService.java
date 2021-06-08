// LINT_TAG F1B4206E964C1E2D26B41964DFC610EAA3C168EBE05AD6E4C2F6118136801070
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service(value="InterfaceSAPService")
@Scope("singleton")
public class InterfaceSAPService extends InterfaceERPService {
    final static Logger logger = LogManager.getLogger(InterfaceSAPService.class);

    private Map<String, InterfaceRestService> restServiceMap = new HashMap<>();

    public InterfaceRestService getSAPRestService(AgentInfoDTO agentInfo) {
        if(!restServiceMap.containsKey(agentInfo.getBusinessUnit())) {
            InterfaceRestService restService = new InterfaceRestService();
            restServiceMap.put(agentInfo.getBusinessUnit(), restService);
        }
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(agentInfo);
        InterfaceRestService restService = restServiceMap.get(agentInfo.getBusinessUnit());
        restService.addBasicAuthentication(interfaceProfile.getSchemaName(), interfaceProfile.getSchemaPassword()); // schemaName = username
        restService.setHttpServer(interfaceProfile.getDbConnUrl()); //SAP connection URL is set as DbConnUrl in database
        return restService;
    }
}
