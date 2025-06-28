// LINT_TAG CBAEF722586B0E4FDDD5D4A7F747EF815B62D9F7B8FFDF5C0F1CD9EE3724F37
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class FindFormDmTypeResponseDTO extends BaseDTO {

    private List<DmType> dmTypeList;

    public FindFormDmTypeResponseDTO() {
    }

    public List<DmType> getDmTypeList() {
        return dmTypeList;
    }

    public void setDmTypeList(List<DmType> dmTypeList) {
        this.dmTypeList = dmTypeList;
    }
}
