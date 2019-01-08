// LINT_TAG 54F2026240F21F803D63D349A61BC8CF6E36CD7BA3B76516B014BC986AC8B1C1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GClassCode;

/**
 *
 * @author rs
 */
public class ClassCodeUpdateRequestDTO extends BaseRequestDTO{
    private GClassCode classCode;
    private boolean isNew;

    public GClassCode getClassCode() {
        return classCode;
    }

    public void setClassCode(GClassCode classCode) {
        this.classCode = classCode;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
