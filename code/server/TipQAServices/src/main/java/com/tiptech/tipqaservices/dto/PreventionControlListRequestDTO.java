// LINT_TAG A5F35FF15313FB393E60ACEB27F5714B0A5A2FF02760FB0716365710C665DE21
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

    public String getPreventionControl() {
        return preventionControl;
    }

    public void setPreventionControl(String preventionControl) {
        this.preventionControl = preventionControl;
    }
}
