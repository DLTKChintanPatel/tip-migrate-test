// LINT_TAG 97FEAE71BA789E952D597DA46514ADB6F56F1503E594A6D5F5523A6F15465AA5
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
