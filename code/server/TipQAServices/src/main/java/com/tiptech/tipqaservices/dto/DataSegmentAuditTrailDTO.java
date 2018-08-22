// LINT_TAG CDAD00A6406F764FF04A884FDE05661293889AC13675CAAD0CF380DF4BBE1D1F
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
