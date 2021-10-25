// LINT_TAG 608EA38D962D8B732C06444A427BE24A446377F380722A2BFA464F4B2B7F4889
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dto.InterfaceProfileToBuDTO;
import com.tiptech.tipqaservices.service.InterfaceDeltekService;
import com.tiptech.tipqaservices.service.InterfaceDeltekViewsToTipQaService;
import com.tiptech.tipqaservices.service.InterfaceDeltekWebToTipQaService;
import org.springframework.beans.factory.annotation.Autowired;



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
