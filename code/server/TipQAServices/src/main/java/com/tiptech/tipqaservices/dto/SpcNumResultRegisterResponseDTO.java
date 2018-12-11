// LINT_TAG 55EFFB0C4FFFB95D218CF1A74125AD23C60C08DC95C695E7AAC86AB230F4C963
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SpcNumResult;
import com.tiptech.tipqadatamodel.domain.SpcResult;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class SpcNumResultRegisterResponseDTO extends BaseRequestDTO {

    SpcNumResult numResult;
    SpcResult result;
    List<String> events;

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

    public List<String> getEvents() {
        return events;
    }

    public void setEvents(List<String> events) {
        this.events = events;
    }
    
}
