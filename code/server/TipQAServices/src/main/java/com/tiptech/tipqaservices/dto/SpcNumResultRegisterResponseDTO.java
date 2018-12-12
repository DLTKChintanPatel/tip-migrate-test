// LINT_TAG F00B9C1B2BDA07CF41F321ABDF696163059D9BF92DCC4B48A706394055AE078F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SpcNumResult;
import com.tiptech.tipqadatamodel.domain.SpcResult;
import com.tiptech.tipqadatamodel.domain.SpcWecoResult;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class SpcNumResultRegisterResponseDTO extends BaseRequestDTO {

    SpcNumResult numResult;
    SpcResult result;
    SpcWecoResult wecoResult;
    
    public SpcNumResult getNumResult() {
        return numResult;
    }

    public void setNumResult(SpcNumResult numResult) {
        this.numResult = numResult;
    }

    public SpcResult getResult() {
        return result;
    }

    public void setResult(SpcResult result) {
        this.result = result;
    }

    public SpcWecoResult getWecoResult() {
        return wecoResult;
    }

    public void setWecoResult(SpcWecoResult wecoResult) {
        this.wecoResult = wecoResult;
    }
    
}
