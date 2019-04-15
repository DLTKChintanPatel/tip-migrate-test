// LINT_TAG FD08C68A57A223CAA0045FDA06B2E92FBD6DC53246396962F23D035416D73920
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.MaterialAllocationWorkOrderDTO;


public class ActiveWorkOrderResponseDTO extends BaseDTO{
    private MaterialAllocationWorkOrderDTO workOrder;

    public void setWorkOrder(MaterialAllocationWorkOrderDTO workOrder) {
        this.workOrder = workOrder;
    }

    public MaterialAllocationWorkOrderDTO getWorkOrder() {
        return workOrder;
    }
}
