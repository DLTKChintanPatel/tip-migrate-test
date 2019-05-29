// LINT_TAG DF75B6F220288E8AC050DB0AEF76AF4B85F6471B3CFB5B81EC91709044344774
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetMaterialAllocationListRequestDTO extends BaseRequestDTO{
    private String workOrder;

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getWorkOrder() {
        return workOrder;
    }
}
