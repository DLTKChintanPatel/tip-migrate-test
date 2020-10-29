// LINT_TAG 8B2580208D552557073D86FEC8C72A8DDB9CDF80765137D4DAD24A5C2ACC450A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.math.BigDecimal;
import java.util.List;

public class SpcNumResultsRegisterRequestDTO extends BaseRequestDTO {

    private long sessionSn;
    private long critSn;
    private List<BigDecimal> measures;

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

    public List<BigDecimal> getMeasures() {
        return measures;
    }

    public void setMeasures(List<BigDecimal> measures) {
        this.measures = measures;
    }
}
