// LINT_TAG E13765113D150A18DE435F71434BE2B57DA839F826CAD6A1085D661C88E6F573
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiPriority;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class RiPriorityUpdateRequestDTO extends BaseRequestDTO {
    private RiPriority riPriorityRecord;
    private boolean isNew;
    private String loginId;

    public RiPriority getRiPriorityRecord() {
        return riPriorityRecord;
    }

    public void setRiPriorityRecord(RiPriority riPriorityRecord) {
        this.riPriorityRecord = riPriorityRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    @Override
    public String toString() {
        return "RiPriorityUpdateRequestDTO{" + "riPriorityRecord=" + riPriorityRecord + ", isNew=" + isNew + '}';
    }
    
}
