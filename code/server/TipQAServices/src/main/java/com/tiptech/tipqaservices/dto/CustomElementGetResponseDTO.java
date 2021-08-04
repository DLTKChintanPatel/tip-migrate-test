// LINT_TAG C1EAC1BF851D77319AD281B79C9F8140A13692AEB7B212025E684CA23BC2769A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GUiRecordsToElements;
import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CustomElementGetResponseDTO extends BaseDTO{

    private List<CustomElementDTO> elements;
    private GUiCustomRecords customRecordDetail;
    private List<GUiRecordsToElements> gUiRecordsToElements;

    public List<CustomElementDTO> getElements() {
        return elements;
    }

    public void setElements(List<CustomElementDTO> elements) {
        this.elements = elements;
    }

    public GUiCustomRecords getCustomRecordDetail() {
        return customRecordDetail;
    }

    public void setCustomRecordDetail(GUiCustomRecords customRecordDetail) {
        this.customRecordDetail = customRecordDetail;
    }

    public List<GUiRecordsToElements> getgUiRecordsToElements() {
        return gUiRecordsToElements;
    }

    public void setgUiRecordsToElements(List<GUiRecordsToElements> gUiRecordsToElements) {
        this.gUiRecordsToElements = gUiRecordsToElements;
    }

    @Override
    public String toString() {
        return "CustomElementGetResponseDTO{" + "elements=" + elements + ", customRecordDetail=" + customRecordDetail + '}';
    }
    
}
