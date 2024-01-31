// LINT_TAG B57CD3C202A522925259E26B57233E6889D1761FC5B9D46A351AC26A59BBA062
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class ChProcessReportListRequestDTO extends BaseRequestDTO{
    private String chRptType;

    public void setChRptType(String chRptType) {
        this.chRptType = chRptType;
    }

    public String getChRptType() {
        return chRptType;
    }
}
