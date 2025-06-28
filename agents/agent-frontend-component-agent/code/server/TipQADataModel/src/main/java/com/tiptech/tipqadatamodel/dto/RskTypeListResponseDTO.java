// LINT_TAG 7B68BE5D0651FA27B53B2E5B9FE6928D3CF13DECF817B46FAA81CC9CD7C26F47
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
