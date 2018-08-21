// LINT_TAG 51F25FF6EFC63C72FB56289AB9B2764F0D8054543FC8AD7B1FE9C4206612F038
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class DataSegmentAuditTrailDTO extends BaseDTO{

    private List<CustomElementDTO> customElements;

    public List<CustomElementDTO> getCustomElements() {
        return customElements;
    }

    public void setCustomElements(List<CustomElementDTO> customElements) {
        this.customElements = customElements;
    }
    
}
