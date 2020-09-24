// LINT_TAG 9D00FB4F379AE9BE3F01D6CAC763BD3BB10A68716D394EE896D73BF7660AAB03
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class ApqTypeResponseDTO extends BaseDTO {
    private List<ApqType> apqTypeList;

    public List<ApqType> getApqTypeList() {
        return apqTypeList;
    }

    public void setApqTypeList(List<ApqType> apqTypeList) {
        this.apqTypeList = apqTypeList;
    }
}
