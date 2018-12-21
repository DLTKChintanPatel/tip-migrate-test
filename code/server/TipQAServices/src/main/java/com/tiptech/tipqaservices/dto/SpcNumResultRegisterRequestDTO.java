// LINT_TAG 8D351AF877FF8476035CAC63220738D9FF0D63F8D6F65F7A57FA26159B82ADB2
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
    private BigDecimal measure;

    public long getSessionSn() {
        return sessionSn;
    }

    public void setSessionSn(long sessionSn) {
        this.sessionSn = sessionSn;
    }

    public BigDecimal getMeasure() {
        return measure;
    }

    public void setMeasure(BigDecimal measure) {
        this.measure = measure;
    }

}
