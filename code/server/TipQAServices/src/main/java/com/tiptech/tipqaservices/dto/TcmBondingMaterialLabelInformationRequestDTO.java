// LINT_TAG ED777F128133164AB2805260FEB7E7C9653564B3A62C610DD07CDCE38DA19429
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class TcmBondingMaterialLabelInformationRequestDTO extends BaseRequestDTO{
    private String transactionSn;
    private String businessUnit;
    private List<String> transactionSnList;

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

    public List<String> getTransactionSnList() {
        return transactionSnList;
    }

    public void setTransactionSnList(List<String> transactionSnList) {
        this.transactionSnList = transactionSnList;
    }
}
