// LINT_TAG 669FBA877E9D9C1B9CC526B9DAA247CD929E398E6881E765DAF64D1B2F0EA63F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiCommonCritListResponseDTO extends BaseDTO{
    private List<RiCommCrit> riCommCritList;

    public List<RiCommCrit> getRiCommCritList() {
        return riCommCritList;
    }

    public void setRiCommCritList(List<RiCommCrit> riCommCritList) {
        this.riCommCritList = riCommCritList;
    }


   
}
