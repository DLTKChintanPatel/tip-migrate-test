// LINT_TAG A23BAD69BF512E7AC439011A09E8858FE0BFA9D0F6CCF96BCCF89D62B1C2322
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
