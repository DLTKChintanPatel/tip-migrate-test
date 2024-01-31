// LINT_TAG 8D3F198F0D8A66882A0605600076C225EE5FE6AD31E0747765C8AD68229EAAE5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiSpecCritListResponseDTO extends BaseDTO{
    private List<RiCriteria> riSpecCritList;

    public List<RiCriteria> getRiSpecCritList() {
        return riSpecCritList;
    }

    public void setRiSpecCritList(List<RiCriteria> riSpecCritList) {
        this.riSpecCritList = riSpecCritList;
    }
    
}
