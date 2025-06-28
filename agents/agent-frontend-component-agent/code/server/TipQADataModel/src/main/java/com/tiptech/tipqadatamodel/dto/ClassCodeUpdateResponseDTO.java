// LINT_TAG 8B38F088FB5E24615CC1957A2308548829ED57AB84B238FE7790D6CEAA18BA16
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
public class ClassCodeUpdateResponseDTO extends BaseDTO{
    private GClassCode classCode;

    public GClassCode getClassCode() {
        return classCode;
    }

    public void setClassCode(GClassCode classCode) {
        this.classCode = classCode;
    }
}
