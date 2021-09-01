// LINT_TAG D8F2BEB5A0474133D8F74C293FD2B9309DC8A6B874A9997DA76F51715F18DEFE
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RskType;

import java.util.List;

public class RskTypeListResponseDTO extends BaseDTO{
    private List<RskType> rskTypeList;

    public List<RskType> getRskTypeList() {
        return rskTypeList;
    }

    public void setRskTypeList(List<RskType> rskTypeList) {
        this.rskTypeList = rskTypeList;
    }
}
