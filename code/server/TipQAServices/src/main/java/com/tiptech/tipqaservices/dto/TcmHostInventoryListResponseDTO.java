// LINT_TAG F06E8DB0B35FAEEAF11FDAFD24F3C834C3B49C08A84C9DB2A3D51C6C458E784B
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class TcmHostInventoryListResponseDTO extends BaseDTO {

    List<GLotTransactions> tcmHostInventoryList;

    public List<GLotTransactions> getTcmHostInventoryList() {
        return tcmHostInventoryList;
    }

    public void setTcmHostInventoryList(List<GLotTransactions> tcmHostInventoryList) {
        this.tcmHostInventoryList = tcmHostInventoryList;
    }
}
