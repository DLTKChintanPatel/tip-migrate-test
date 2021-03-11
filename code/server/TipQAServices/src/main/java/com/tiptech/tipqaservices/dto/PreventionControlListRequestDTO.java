// LINT_TAG 8E8E5F7DA68852FCEEC3C2AD3D05B6183FCC552A325BFA3AF640983A174D99C1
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
public class PreventionControlListRequestDTO extends BaseRequestDTO{
    private String preventionControl;
    private String preventionControlDesc;

    public String getPreventionControl() {
        return preventionControl;
    }

    public void setPreventionControl(String preventionControl) {
        this.preventionControl = preventionControl;
    }

    public String getPreventionControlDesc() {
        return preventionControlDesc;
    }

    public void setPreventionControlDesc(String preventionControlDesc) {
        this.preventionControlDesc = preventionControlDesc;
    }
}
