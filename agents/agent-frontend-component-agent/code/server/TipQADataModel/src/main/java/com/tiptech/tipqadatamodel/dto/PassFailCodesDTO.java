// LINT_TAG B541283EFBDB954692F12BDAFAFB6244F34FD575EB49F8D0EB0306974D9A8018
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class PassFailCodesDTO {
    
    private String pfCode;
    private String pfCodeStaus;

    public String getPfCode() {
        return pfCode;
    }

    public void setPfCode(String pfCode) {
        this.pfCode = pfCode;
    }

    public String getPfCodeStaus() {
        return pfCodeStaus;
    }

    public void setPfCodeStaus(String pfCodeStaus) {
        this.pfCodeStaus = pfCodeStaus;
    }

    @Override
    public String toString() {
        return "PassFailCodesDTO{" + "pfCode=" + pfCode + ", pfCodeStaus=" + pfCodeStaus + '}';
    }
    
    
}
