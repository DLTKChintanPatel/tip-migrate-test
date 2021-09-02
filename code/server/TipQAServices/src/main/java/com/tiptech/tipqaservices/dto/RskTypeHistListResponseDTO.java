// LINT_TAG B3605E0DE9E1E1BC9F396903226EF8ACB2E4AAEA5C0CCD769CDEC12B906FC6CC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RskTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class RskTypeHistListResponseDTO extends BaseDTO {
    private List<RskTypeHist> rskTypeHistList;

    public List<RskTypeHist> getRskTypeHistList() {
        return rskTypeHistList;
    }

    public void setRskTypeHistList(List<RskTypeHist> rskTypeHistList) {
        this.rskTypeHistList = rskTypeHistList;
    }
}
