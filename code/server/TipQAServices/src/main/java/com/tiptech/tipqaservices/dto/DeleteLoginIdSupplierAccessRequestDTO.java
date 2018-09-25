// LINT_TAG 629A14EA5768156E68B1294B8BE3CE9F454086F943EEF4CD2765A4F1BFAB6669
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class DeleteLoginIdSupplierAccessRequestDTO extends BaseDTO{
    private Long acIdSupplierRelPk;

    public Long getAcIdSupplierRelPk() {
        return acIdSupplierRelPk;
    }

    public void setAcIdSupplierRelPk(Long acIdSupplierRelPk) {
        this.acIdSupplierRelPk = acIdSupplierRelPk;
    }

}
