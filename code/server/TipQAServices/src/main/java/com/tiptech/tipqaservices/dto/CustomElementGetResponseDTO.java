// LINT_TAG EE445B83AC42B698B97681F830922D44904278D3CC7A8BBA5168AF00633FBE39
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.domain.GUiCustomRecords;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CustomElementGetResponseDTO extends BaseDTO{

    private List<CustomElementDTO> elements;
    private GUiCustomRecords customRecordDetail;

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

    @Override
    public String toString() {
        return "CustomElementGetResponseDTO{" + "elements=" + elements + ", customRecordDetail=" + customRecordDetail + '}';
    }
    
}
