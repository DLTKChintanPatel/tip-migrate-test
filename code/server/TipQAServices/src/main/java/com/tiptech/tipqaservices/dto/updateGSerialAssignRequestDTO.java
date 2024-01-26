/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author rs
 */
public class updateGSerialAssignRequestDTO extends BaseRequestDTO{
    private GSerialAssign gSerialAssign;
    private String memoText;
    private boolean memoEdited;

    public GSerialAssign getgSerialAssign() {
        return gSerialAssign;
    }

    public void setgSerialAssign(GSerialAssign gSerialAssign) {
        this.gSerialAssign = gSerialAssign;
    }

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }

    public boolean isMemoEdited() {
        return memoEdited;
    }

    public void setMemoEdited(boolean memoEdited) {
        this.memoEdited = memoEdited;
    }
    
}
