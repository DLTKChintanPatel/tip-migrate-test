// LINT_TAG 486DACDEC57F1344C76E9192C730A55D730A1C04CE1A7CA128271A3ABCF457AB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CustomElementDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class FindCustomElementsResponseDTO extends BaseDTO{
    
    private List<CustomElementDTO> customElements;
    private Long totalCount;

    public List<CustomElementDTO> getCustomElements() {
        return customElements;
    }

    public void setCustomElements(List<CustomElementDTO> customElements) {
        this.customElements = customElements;
    }

    public Long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(Long totalCount) {
        this.totalCount = totalCount;
    }
}
