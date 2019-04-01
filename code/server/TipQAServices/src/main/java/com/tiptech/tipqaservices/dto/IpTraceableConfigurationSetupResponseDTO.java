// LINT_TAG 1272F46F2244BA3381DC0F3027859D2202BC46BDFDDBD797C19F06A186DE1003
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.IpPwadmin;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class IpTraceableConfigurationSetupResponseDTO extends BaseDTO{
    private IpPwadmin ipModuleSetup;
    private SnSetup snSetup;

    public void setIpModuleSetup(IpPwadmin ipModuleSetup) {
        this.ipModuleSetup = ipModuleSetup;
    }

    public void setSnSetup(SnSetup snSetup) {
        this.snSetup = snSetup;
    }

    public IpPwadmin getIpModuleSetup() {
        return ipModuleSetup;
    }

    public SnSetup getSnSetup() {
        return snSetup;
    }
}
