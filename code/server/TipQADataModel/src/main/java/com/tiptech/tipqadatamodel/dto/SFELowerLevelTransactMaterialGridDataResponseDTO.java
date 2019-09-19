// LINT_TAG ACE67913033A65B7B037CE96D2AA526CD814C7BA7C06ACC12D4AAB55A7CE6BAD

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import com.tiptech.tipqadatamodel.domain.GSnTransactions;
import java.util.List;


public class SFELowerLevelTransactMaterialGridDataResponseDTO extends BaseDTO {
    private List<GSnTransactions> snTransactMaterialList;
    private List<GLotTransactions> lotTransactMaterialList;
    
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
    
    
}
