// LINT_TAG 3BD68051444F95F12E799FFF4B48ECC72BC073CBDE2E962B3AD3E7A92E44A671
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class AddOperationCodeToPlanResponseDTO extends BaseDTO{
    private GOperation operation;

    public void setOperation(GOperation operation) {
        this.operation = operation;
    }

    public GOperation getOperation() {
        return operation;
    }
}
