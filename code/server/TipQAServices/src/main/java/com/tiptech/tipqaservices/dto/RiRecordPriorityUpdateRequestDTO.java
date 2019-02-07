// LINT_TAG C34C6D79D6A896023DEB8B2BE953FD87F24D94B1D9EAFD22817C7E7B365E7556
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
public class RiRecordPriorityUpdateRequestDTO extends BaseRequestDTO {
    private long risn;
    private String inspPriority;

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getInspPriority() {
        return inspPriority;
    }

    public void setInspPriority(String inspPriority) {
        this.inspPriority = inspPriority;
    }

    @Override
    public String toString() {
        return "RiRecordPriorityUpdateRequestDTO{" + "risn=" + risn + ", inspPriority=" + inspPriority + '}';
    }
    
}
