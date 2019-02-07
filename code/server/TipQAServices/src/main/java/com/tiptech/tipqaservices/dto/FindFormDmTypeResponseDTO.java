// LINT_TAG 14DF86CFC8B3D71C374C554FA793641AF55F90EA658D1C43BC5D723B4B803798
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
