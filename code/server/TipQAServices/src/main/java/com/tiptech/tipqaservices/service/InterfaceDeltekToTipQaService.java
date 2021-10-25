// LINT_TAG DA281C6280E4DED9691150281AEB3D73243DE3D490A501C42F860C61FEA00AFC
package com.tiptech.tipqaservices.service;


import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqadatamodel.util.HostConnectionUtils;
import com.tiptech.tipqaservices.util.DeltekServiceFactory;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Repository;

@Repository(value = "InterfaceDeltekToTipQaService")
@Scope("singleton")
public class InterfaceDeltekToTipQaService extends InterfaceDeltekService {

    final static Logger logger = LogManager.getLogger(InterfaceDeltekToTipQaService.class);

    @Override
    Boolean processAgentCommodity(InterfaceAgentLogDTO interfaceAgentLogDTO) throws Exception {
        InterfaceProfileToBuDTO interfaceProfile = HostConnectionUtils.getHostInterfaceProfile(interfaceAgentLogDTO.getAgentInfo());
        InterfaceDeltekService deltekService = DeltekServiceFactory.getInterfaceDeltekToTipQaService(interfaceProfile);
        return deltekService.processAgentCommodity(interfaceAgentLogDTO);
    }
}
