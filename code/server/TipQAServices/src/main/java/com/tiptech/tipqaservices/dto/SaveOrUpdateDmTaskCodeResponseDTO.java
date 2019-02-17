// LINT_TAG 6C9094A00B4350CBEAECB72EF87E630D35B2AE440F0EDAC51C1A727D97C8FB05

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SaveOrUpdateDmTaskCodeResponseDTO extends BaseDTO{
    private GTaskCode gTaskCode;
    
    public GTaskCode getGTaskCode() {
        return gTaskCode;
    }

    public void setGTaskCode(GTaskCode gTaskCode) {
        this.gTaskCode = gTaskCode;
    }
}
