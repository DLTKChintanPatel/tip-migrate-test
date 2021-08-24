// LINT_TAG 1D670D5418026DC51E846AF31CBC0957E3149F65EAE30C1898DAFC3F693DB7FA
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
