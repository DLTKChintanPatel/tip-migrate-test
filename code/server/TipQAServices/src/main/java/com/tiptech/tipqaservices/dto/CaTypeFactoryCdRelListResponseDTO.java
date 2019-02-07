// LINT_TAG BDD37D5EC4F3BCFADC73B17906D69D28109D2DEE7FE85573E1D697723CC4CC6C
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
