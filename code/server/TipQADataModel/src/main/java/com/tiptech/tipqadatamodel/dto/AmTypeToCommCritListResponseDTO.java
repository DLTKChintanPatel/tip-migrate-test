// LINT_TAG DD608ED0304FF446A258E66A2EE284FB06F92CCA24D2DECA23767E3E926E7900
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */
public class AmTypeToCommCritListResponseDTO extends BaseDTO{
   private List<AmTypeToCommCritDTO> criteriaCodes = new ArrayList<>(); 

    public List<AmTypeToCommCritDTO> getCriteriaCodes() {
        return criteriaCodes;
    }

    public void setCriteriaCodes(List<AmTypeToCommCritDTO> criteriaCodes) {
        this.criteriaCodes = criteriaCodes;
    }
    
    public void addCriteriaCodes(AmTypeToCommCritDTO criteriaCodes) {
        this.criteriaCodes.add(criteriaCodes);
    }

}
