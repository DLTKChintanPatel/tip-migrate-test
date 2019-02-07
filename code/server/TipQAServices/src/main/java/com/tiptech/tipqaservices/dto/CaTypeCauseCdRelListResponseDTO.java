// LINT_TAG 2B171E9B7E3815EC20395BE331CE4F6469F5291FD2B4B13D8E4E0A4218A6CA16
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
