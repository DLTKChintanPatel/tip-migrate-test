// LINT_TAG FAA6D7A3AD4F6191D06A33CAFDBFF338ECACA3F4D351556DDBA72CDDE6FBE2BC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class ChangeDispositionListRequestDTO extends BaseRequestDTO{
    private String changeDisposition;
    private String changeDispositionDesc;

    public String getChangeDispositionDesc() {
        return changeDispositionDesc;
    }

    public void setChangeDispositionDesc(String changeDispositionDesc) {
        this.changeDispositionDesc = changeDispositionDesc;
    }
    
    public String getChangeDisposition() {
        return changeDisposition;
    }

    public void setChangeDisposition(String changeDisposition) {
        this.changeDisposition = changeDisposition;
    }
}
