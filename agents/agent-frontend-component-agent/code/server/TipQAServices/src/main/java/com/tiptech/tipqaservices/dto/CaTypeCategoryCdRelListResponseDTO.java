// LINT_TAG F7CE25D5F55723A5C09667F07BF5FD13811508A37EF969A42AE1008CED608CE7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CaTypeCategoryCdRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaTypeCategoryCdRelListResponseDTO extends BaseDTO{
    List<CaTypeCategoryCdRelDTO> caTypeCategoryCdRelList;

    public List<CaTypeCategoryCdRelDTO> getCaTypeCategoryCdRelList() {
        return caTypeCategoryCdRelList;
    }

    public void setCaTypeCategoryCdRelList(List<CaTypeCategoryCdRelDTO> caTypeCategoryCdRelList) {
        this.caTypeCategoryCdRelList = caTypeCategoryCdRelList;
    }

    @Override
    public String toString() {
        return "CaTypeCategoryCdRelListResponseDTO{" + "caTypeCategoryCdRelList=" + caTypeCategoryCdRelList + '}';
    }
    
}
