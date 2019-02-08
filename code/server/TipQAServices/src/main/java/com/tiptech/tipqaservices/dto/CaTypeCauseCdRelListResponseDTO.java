// LINT_TAG 71AF26B040B280BCB2334A1E966C4CDE22A157D3532298E6DDA777F5AA6B697B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CaTypeCauseCdRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaTypeCauseCdRelListResponseDTO extends BaseDTO{
    List<CaTypeCauseCdRelDTO> caTypeCauseCdRelList;

    public List<CaTypeCauseCdRelDTO> getCaTypeCauseCdRelList() {
        return caTypeCauseCdRelList;
    }

    public void setCaTypeCauseCdRelList(List<CaTypeCauseCdRelDTO> caTypeCauseCdRelList) {
        this.caTypeCauseCdRelList = caTypeCauseCdRelList;
    }

    @Override
    public String toString() {
        return "CaTypeCauseCdRelListResponseDTO{" + "caTypeCauseCdRelList=" + caTypeCauseCdRelList + '}';
    }
    
}
