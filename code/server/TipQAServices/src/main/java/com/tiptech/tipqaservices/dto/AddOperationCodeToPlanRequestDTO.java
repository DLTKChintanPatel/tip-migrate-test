// LINT_TAG F65D03718DE783D5CCBBBA160D89C41D377503D4B932682DF9F65D26D70D84F8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class AddOperationCodeToPlanRequestDTO extends BaseRequestDTO{
    private GOperation operation;

    public void setOperation(GOperation operation) {
        this.operation = operation;
    }

    public GOperation getOperation() {
        return operation;
    }
}
