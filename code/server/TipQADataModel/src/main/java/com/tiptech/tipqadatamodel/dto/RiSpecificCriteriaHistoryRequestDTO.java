// LINT_TAG FA1CE6DEE5FB83F6B8654B50921237616C0CA8DE1D89E2236A402DF76E2AF3E1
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
    private Long critSn;
    private String critCode;

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }
}
