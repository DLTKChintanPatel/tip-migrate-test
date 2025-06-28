// LINT_TAG 7E1D8E4D4724B3A98C2C230945CA53E36AFEC8E8ABEABAB26D60B8F3FBCAEA0A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetJobCodeToSkillRelRequestDTO extends BaseRequestDTO{
    private String jobCode;

    public String getJobCode() {
        return jobCode;
    }

    public void setJobCode(String jobCode) {
        this.jobCode = jobCode;
    }
}
