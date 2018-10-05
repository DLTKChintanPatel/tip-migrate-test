// LINT_TAG AAAFFDD1B998310870393D012A0C0825FFB3E8B896DBE9225DB8F443A8E1C73C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author tab
 */
public class UpdateTaskPlanTemplateListForNcTypeResponseDTO extends BaseDTO {
    private Long errorIndex;

    public Long getErrorIndex() {
        return errorIndex;
    }

    public void setErrorIndex(Long errorIndex) {
        this.errorIndex = errorIndex;
    }
}
