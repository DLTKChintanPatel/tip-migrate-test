// LINT_TAG 25EF9ECE30C4C817289ADF996E5EE4961493BB9588DDC7DB7F50EB35F1CC3F3B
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
