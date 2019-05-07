// LINT_TAG 14415FD5DDDB964DC1C368FB5B552780D6308F6ACE33742CF5E58008D5E28801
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
