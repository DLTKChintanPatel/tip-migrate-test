// LINT_TAG 8E39CF63324BD6C8044DA933A8BECA4D21DC9B0CE4C3ED4DEF3E0B225137E7E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CaTypeFactoryCdRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaTypeFactoryCdRelListResponseDTO extends BaseDTO{
    List<CaTypeFactoryCdRelDTO> caTypeFactoryCdRelList;

    public List<CaTypeFactoryCdRelDTO> getCaTypeFactoryCdRelList() {
        return caTypeFactoryCdRelList;
    }

    public void setCaTypeFactoryCdRelList(List<CaTypeFactoryCdRelDTO> caTypeFactoryCdRelList) {
        this.caTypeFactoryCdRelList = caTypeFactoryCdRelList;
    }

    @Override
    public String toString() {
        return "CaTypeFactoryCdRelListResponseDTO{" + "caTypeFactoryCdRelList=" + caTypeFactoryCdRelList + '}';
    }
    

}
