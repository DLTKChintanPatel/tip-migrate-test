// LINT_TAG E4D654618AE576888C924026A9B026B61E099C8E80A54A6CD665B9FB55936F5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class TestInspectSerialResponseDTO extends BaseDTO {
    private GSerialAssign gSerialAssign;
    private GWorkOrders gWorkOrders;

    public GSerialAssign getgSerialAssign() {
        return gSerialAssign;
    }

    public void setgSerialAssign(GSerialAssign gSerialAssign) {
        this.gSerialAssign = gSerialAssign;
    }

    public GWorkOrders getgWorkOrders() {
        return gWorkOrders;
    }

    public void setgWorkOrders(GWorkOrders gWorkOrders) {
        this.gWorkOrders = gWorkOrders;
    }
}
