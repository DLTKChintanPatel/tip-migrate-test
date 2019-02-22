// LINT_TAG 8A40B0CD4FD0678CFFC4BC1F2E3EA175256EAE9F1CDFB476D621D15A589AE2E2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class RiSpecificCriteriaHistoryRequestDTO extends BaseRequestDTO {
    private long critSn;

    public long getCritSn() {
        return critSn;
    }

    public void setCritSn(long critSn) {
        this.critSn = critSn;
    }
}
