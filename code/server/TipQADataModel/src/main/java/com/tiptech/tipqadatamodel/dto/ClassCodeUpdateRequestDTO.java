// LINT_TAG D0801DC6C07EB9C50D7AA7202D8565FE1B19684B21C1A4944B74BB60D71DC4A6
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
