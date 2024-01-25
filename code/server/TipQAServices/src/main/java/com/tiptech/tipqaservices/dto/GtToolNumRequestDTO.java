// LINT_TAG 133FAEAE87EEA711591C1661243237EC0D22AA4B2E11F55424608F1BDA5BF447

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GtToolNumRequestDTO extends BaseRequestDTO{
    private String toolNum;

    public GtToolNumRequestDTO() {
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }
}
