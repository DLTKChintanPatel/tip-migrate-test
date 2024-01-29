// LINT_TAG B975B60988C59F85F4ED726A4581D66D6831982357854BFA49B84AEEDA5879E3
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.TmJobCode;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class GetTmJobCodeListResponseDTO extends BaseDTO {

    private List<TmJobCode> jobCodeList;

    public List<TmJobCode> getJobCodeList() {
        return jobCodeList;
    }

    public void setJobCodeList(List<TmJobCode> jobCodeList) {
        this.jobCodeList = jobCodeList;
    }

}
