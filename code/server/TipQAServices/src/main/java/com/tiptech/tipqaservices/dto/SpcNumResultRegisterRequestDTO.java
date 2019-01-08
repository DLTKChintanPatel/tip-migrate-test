// LINT_TAG 426CC25FBCF253D18FFE316C2AE2A339BAABB8BB883571C5F05D93AAE3006971
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.math.BigDecimal;

public class SpcNumResultRegisterRequestDTO extends BaseRequestDTO {

    private long sessionSn;
    private long critSn;
    private BigDecimal measure;
    private boolean endSubgroup;

    public long getSessionSn() {
        return sessionSn;
    }

    public void setSessionSn(long sessionSn) {
        this.sessionSn = sessionSn;
    }
    
    public long getCritSn() {
        return this.critSn;
    }
    
    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }

    public BigDecimal getMeasure() {
        return measure;
    }

    public void setMeasure(BigDecimal measure) {
        this.measure = measure;
    }
    
    public boolean getEndSubgroup() {
        return this.endSubgroup;
    }
    
    public void setEndSubgroup(boolean endSubgroup) {
        this.endSubgroup = endSubgroup;
    }
}
