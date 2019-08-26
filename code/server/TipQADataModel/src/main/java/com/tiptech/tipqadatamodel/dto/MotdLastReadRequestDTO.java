// LINT_TAG 419FAC99956138C0D35896690A50EC56D380834E71B65D518263FEF15096ADAD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mob
 */
public class MotdLastReadRequestDTO extends BaseDTO {
    private String moduleCode; 

    public String getModuleCode() {
        return moduleCode;
    }

    public void setModuleCode(String moduleCode) {
        this.moduleCode = moduleCode;
    }
    
}
