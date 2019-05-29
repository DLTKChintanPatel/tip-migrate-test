// LINT_TAG 205CC1B2E03CB0837E91ECBDAE0AA8CCE7434A1183019E420FE55F09B1D365B9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TcmBondingMaterialLabelInformationRequestDTO extends BaseRequestDTO{
    private String transactionSn;

    public String getTransactionSn() {
        return transactionSn;
    }

    public void setTransactionSn(String transactionSn) {
        this.transactionSn = transactionSn;
    }
}
