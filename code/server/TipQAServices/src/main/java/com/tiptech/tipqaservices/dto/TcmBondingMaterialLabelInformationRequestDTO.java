// LINT_TAG F3D51A71A6979AA5E174A5033DE44B7EC192C1721A9CB3CD2BF788AA7C3B60FA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TcmBondingMaterialLabelInformationRequestDTO extends BaseRequestDTO{
    private String transactionSn;
    private String businessUnit;

    public String getTransactionSn() {
        return transactionSn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }
    
    public void setTransactionSn(String transactionSn) {
        this.transactionSn = transactionSn;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
