// LINT_TAG C04683EE1EB7C804A901E47F26679E26FE2FC8D7CEFFA9E8CAB7D757D9F67AC1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.FmeTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class FmeTypeHistListResponseDTO extends BaseDTO {
    private List<FmeTypeHist> fmeTypeHistList;

    public List<FmeTypeHist> getFmeTypeHistList() {
        return fmeTypeHistList;
    }

    public void setFmeTypeHistList(List<FmeTypeHist> fmeTypeHistList) {
        this.fmeTypeHistList = fmeTypeHistList;
    }
}
