// LINT_TAG D0F74CB760B79E4A7D98395F603D0D27C6F8F4D64B22D3683B3889EE1BE11B19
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
    private String critType;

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

    public String getCritType() {
        return critType;
    }

    public void setCritType(String critType) {
        this.critType = critType;
    }
}
