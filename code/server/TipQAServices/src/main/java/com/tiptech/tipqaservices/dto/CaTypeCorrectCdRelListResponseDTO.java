// LINT_TAG 151C8AABF488D9F5D9374E3363857921E257828466677696EABDD5F2298569B7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CaTypeCorrectCdRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaTypeCorrectCdRelListResponseDTO extends BaseDTO{
    List<CaTypeCorrectCdRelDTO> caTypeCorrectCdRelList;

    public List<CaTypeCorrectCdRelDTO> getCaTypeCorrectCdRelList() {
        return caTypeCorrectCdRelList;
    }

    public void setCaTypeCorrectCdRelList(List<CaTypeCorrectCdRelDTO> caTypeCorrectCdRelList) {
        this.caTypeCorrectCdRelList = caTypeCorrectCdRelList;
    }

    @Override
    public String toString() {
        return "CaTypeCorrectCdRelListResponseDTO{" + "caTypeCorrectCdRelList=" + caTypeCorrectCdRelList + '}';
    }
    
}
