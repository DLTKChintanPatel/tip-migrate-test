// LINT_TAG 1AB65C58C0FDE87504E80040F5454396A9188136815F5A38ADCD51D6E2279EBB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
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
