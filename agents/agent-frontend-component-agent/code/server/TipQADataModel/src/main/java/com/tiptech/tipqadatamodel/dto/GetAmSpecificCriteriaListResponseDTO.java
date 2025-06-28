// LINT_TAG 7FE0C9EC2BDB02C86245E9064C3513E18886D13426F00DDC9D0A53D29C593782
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AmCriteria;
import java.util.List;

/**
 *
 * @author rs
 */
public class GetAmSpecificCriteriaListResponseDTO extends BaseDTO{
    private List<AmCriteria> amCriteriaList;

    public List<AmCriteria> getAmCriteriaList() {
        return amCriteriaList;
    }

    public void setAmCriteriaList(List<AmCriteria> amCriteriaList) {
        this.amCriteriaList = amCriteriaList;
    }
}
