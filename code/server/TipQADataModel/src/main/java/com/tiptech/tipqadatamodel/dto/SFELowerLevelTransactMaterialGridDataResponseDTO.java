// LINT_TAG 2A56D0C6E14EA7C19F1EA3214BF70EA38C7423711DAAF85C4F4B68AA54CF611F

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.GSnTransactions;
import com.tiptech.tipqadatamodel.domain.GWorkOrdersPickList;

import java.util.List;


public class SFELowerLevelTransactMaterialGridDataResponseDTO extends BaseDTO {
    private List<GSnTransactions> snTransactMaterialList;
    private List<GLotTransactions> lotTransactMaterialList;
    private List<GWorkOrdersPickList> gWorkOrdersPickLists;

    
    public SFELowerLevelTransactMaterialGridDataResponseDTO() {
    }

    public List<GSnTransactions> getSnTransactMaterialList() {
        return snTransactMaterialList;
    }

    public List<GLotTransactions> getLotTransactMaterialList() {
        return lotTransactMaterialList;
    }

    public void setSnTransactMaterialList(List<GSnTransactions> snTransactMaterialList) {
        this.snTransactMaterialList = snTransactMaterialList;
    }

    public void setLotTransactMaterialList(List<GLotTransactions> lotTransactMaterialList) {
        this.lotTransactMaterialList = lotTransactMaterialList;
    }

    public List<GWorkOrdersPickList> getgWorkOrdersPickLists() {
        return gWorkOrdersPickLists;
    }

    public void setgWorkOrdersPickLists(List<GWorkOrdersPickList> gWorkOrdersPickLists) {
        this.gWorkOrdersPickLists = gWorkOrdersPickLists;
    }
}
