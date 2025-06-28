// LINT_TAG E1746AEC4B745F098523ADBA193930F2FACCD9907DC8A6497E130D1D85F1535C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ApqTypeHistListResponseDTO extends BaseDTO {
    private List<ApqTypeHist> apqTypeHistList;

    public List<ApqTypeHist> getApqTypeHistList() {
        return apqTypeHistList;
    }

    public void setApqTypeHistList(List<ApqTypeHist> apqTypeHistList) {
        this.apqTypeHistList = apqTypeHistList;
    }
}
