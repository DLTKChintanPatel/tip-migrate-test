// LINT_TAG B797A35D906899F4E7EE31D4F73888ECB8ECEF48A1FB6274D6983EC261158041
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class TestInspectSerialResponseDTO extends BaseDTO {
    private GSerialAssign gSerialAssign;

    public GSerialAssign getgSerialAssign() {
        return gSerialAssign;
    }

    public void setgSerialAssign(GSerialAssign gSerialAssign) {
        this.gSerialAssign = gSerialAssign;
    }
}
