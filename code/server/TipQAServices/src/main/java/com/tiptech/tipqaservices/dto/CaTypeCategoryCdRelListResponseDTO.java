// LINT_TAG 89E6FB481F3DA17B76712ACB7D250497D3CBE8AC76BA2A1F3B3D4586D61CC7C6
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
