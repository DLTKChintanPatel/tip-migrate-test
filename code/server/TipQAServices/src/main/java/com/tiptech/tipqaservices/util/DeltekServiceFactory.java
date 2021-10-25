// LINT_TAG B615B3E4CFF1572EBA6C7659234CCF66773D7E8D69A36DDF416499126688460B
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqaservices.service.InterfaceDeltekService;
import com.tiptech.tipqaservices.service.InterfaceDeltekViewsToTipQaService;
import com.tiptech.tipqaservices.service.InterfaceDeltekWebToTipQaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Repository;


@Repository(value = "DeltekServiceFactory")
@Scope("singleton")
public class DeltekServiceFactory {

    @Autowired
    private static InterfaceDeltekWebToTipQaService interfaceDeltekWebToTipQaService;

    @Autowired
    private static InterfaceDeltekViewsToTipQaService interfaceDeltekViewsToTipQaService;

    public static InterfaceDeltekService getInterfaceDeltekToTipQaService(InterfaceProfileToBuDTO interfaceProfile) {
        InterfaceDeltekService interfaceDeltekService;
        if(interfaceProfile.getMrpVersion().startsWith("V8")) {
            interfaceDeltekService = interfaceDeltekWebToTipQaService;
        } else {
            interfaceDeltekService = interfaceDeltekViewsToTipQaService;
        }
        return interfaceDeltekService;
    }
}
