// LINT_TAG 1E765AE5EBA90B918EFC63998DE4E10EDFB42830F80419CC35862E079B18FC17
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmTypeHistListResponseDTO extends BaseDTO {
    private List<CmTypeHist> cmTypeHistList;

    public List<CmTypeHist> getCmTypeHistList() {
        return cmTypeHistList;
    }

    public void setCmTypeHistList(List<CmTypeHist> cmTypeHistList) {
        this.cmTypeHistList = cmTypeHistList;
    }
}
