// LINT_TAG 48AD8B3D4667AF3D27841CFBDDBFFAB116157214F85735C0AC5B96DD13C09F28
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class GetTaskPlanTemplateListForNcTypeRequestDTO extends BaseRequestDTO {
    private String ncType;

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }
}
