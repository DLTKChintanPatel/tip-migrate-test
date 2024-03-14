// LINT_TAG 9D00FB4F379AE9BE3F01D6CAC763BD3BB10A68716D394EE896D73BF7660AAB03
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqType;
import com.tiptech.tipqadatamodel.domain.RskType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class RskTypeResponseDTO extends BaseDTO {
    private List<RskType> rskTypeList;

    public List<RskType> getRskTypeList() {
        return rskTypeList;
    }

    public void setRskTypeList(List<RskType> rskTypeList) {
        this.rskTypeList = rskTypeList;
    }
}
