// LINT_TAG FB62BD8BC67C5007BF2F92CC51C6E0B9305D426FC62F1BF4A517347FA4233517
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfeWorkOrderGroups;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CustomElementsSaveInBatchResponseDTO extends BaseDTO {
    private boolean success;
    private List<SfeWorkOrderGroups> updatedGroups;


    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public List<SfeWorkOrderGroups> getUpdatedGroups() {
        return updatedGroups;
    }

    public void setUpdatedGroups(List<SfeWorkOrderGroups> updatedGroups) {
        this.updatedGroups = updatedGroups;
    }

}
