// LINT_TAG E5DF61DEE96FBC66B7BBE2B2BB786E48BEFC1410A3364F4AA39A911374E2B799
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GtTransUseInfoObj;
import com.tiptech.tipqadatamodel.dto.GtTransactionInFromTransferDTO;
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
