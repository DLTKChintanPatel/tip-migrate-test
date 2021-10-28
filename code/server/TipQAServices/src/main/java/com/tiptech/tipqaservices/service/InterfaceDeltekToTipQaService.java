// LINT_TAG FA502F29551377831A5DC9104F8DAF6B3F3E00E6E86C6B2340FC0463DC24DE2C
package com.tiptech.tipqaservices.service;


import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Repository;

@Repository(value = "InterfaceDeltekToTipQaService")
@Scope("singleton")
public class InterfaceDeltekToTipQaService extends InterfaceDeltekService {

    final static Logger logger = LogManager.getLogger(InterfaceDeltekToTipQaService.class);

    @Autowired
    private InterfaceDeltekWebToTipQaService interfaceDeltekWebToTipQaService;

    @Autowired
    private InterfaceDeltekViewsToTipQaService interfaceDeltekViewsToTipQaService;

    public InterfaceDeltekService getInterfaceDeltekToTipQaService(InterfaceProfileToBuDTO interfaceProfile) {
        InterfaceDeltekService interfaceDeltekService;
        if(interfaceProfile.getMrpVersion().startsWith("V8")) {
            interfaceDeltekService = interfaceDeltekWebToTipQaService;
        } else {
            interfaceDeltekService = interfaceDeltekViewsToTipQaService;
        }
        return interfaceDeltekService;
    }

    @Override
    Boolean processAgentCommodity(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(interfaceAgentLogDTO.getAgentInfo());
        InterfaceDeltekService deltekService = getInterfaceDeltekToTipQaService(interfaceProfile);
        return deltekService.processAgentCommodity(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentWorkOrder(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(interfaceAgentLogDTO.getAgentInfo());
        InterfaceDeltekService deltekService = getInterfaceDeltekToTipQaService(interfaceProfile);
        return deltekService.processAgentWorkOrder(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentProject(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(interfaceAgentLogDTO.getAgentInfo());
        InterfaceDeltekService deltekService = getInterfaceDeltekToTipQaService(interfaceProfile);
        return deltekService.processAgentProject(interfaceAgentLogDTO);
    }

    @Override
    Boolean processAgentCustomer(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(interfaceAgentLogDTO.getAgentInfo());
        InterfaceDeltekService deltekService = getInterfaceDeltekToTipQaService(interfaceProfile);
        return deltekService.processAgentCustomer(interfaceAgentLogDTO);
    }
}
