// LINT_TAG 64FF0AD5ABEDE914A4538C1F88D2C84C25956565B3191464B06DFD1C99AC8DDE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetTmJobCodeListRequestDTO extends BaseRequestDTO{
     private String jobCode;
     private String jobCodeDesc;

    public String getJobCode() {
        return jobCode;
    }

    public void setJobCode(String jobCode) {
        this.jobCode = jobCode;
    }

    public String getJobCodeDesc() {
        return jobCodeDesc;
    }

    public void setJobCodeDesc(String jobCodeDesc) {
        this.jobCodeDesc = jobCodeDesc;
    }
     
}
