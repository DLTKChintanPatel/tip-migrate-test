// LINT_TAG CE7094226D8D3E87BDB0AEB69E2097856B90548C8416D2401337CCDCF5B5B3BF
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
