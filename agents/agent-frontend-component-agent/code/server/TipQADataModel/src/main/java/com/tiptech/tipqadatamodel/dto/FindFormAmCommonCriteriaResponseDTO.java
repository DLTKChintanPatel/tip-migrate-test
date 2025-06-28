// LINT_TAG 539E4F6ED2305483AF815BB2012029D6CCB7CF68324CF118C46E5EB5B965D99D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmCommCrit;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormAmCommonCriteriaResponseDTO extends BaseDTO{
    private List<AmCommCrit> commonCriteriaList; 

    public List<AmCommCrit> getCommonCriteriaList() {
        return commonCriteriaList;
    }

    public void setCommonCriteriaList(List<AmCommCrit> commonCriteriaList) {
        this.commonCriteriaList = commonCriteriaList;
    }

}
