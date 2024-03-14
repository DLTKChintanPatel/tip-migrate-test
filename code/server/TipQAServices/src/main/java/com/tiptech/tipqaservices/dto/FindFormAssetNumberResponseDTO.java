// LINT_TAG 55619A2B3BE2DBEAC824F451E018C773E598C44AD1D04E92A2FB3265C93D9CCF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GtTransUseInfoObj;
import java.util.List;

public class FindFormAssetNumberResponseDTO extends BaseDTO {

    private List<GtMaster> gtMasterList;
    private List<GtTransUseInfoObj> transactionList;

    public FindFormAssetNumberResponseDTO() {
    }

    public List<GtMaster> getGtMasterList() {
        return gtMasterList;
    }

    public void setGtMasterList(List<GtMaster> gtMasterList) {
        this.gtMasterList = gtMasterList;
    }

    public List<GtTransUseInfoObj> getTransactionList() {
        return transactionList;
    }

    public void setTransactionList(List<GtTransUseInfoObj> transactionList) {
        this.transactionList = transactionList;
    }
    
    
}
