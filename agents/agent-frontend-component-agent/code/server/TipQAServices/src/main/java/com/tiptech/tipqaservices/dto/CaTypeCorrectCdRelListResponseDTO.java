// LINT_TAG 845208C12D29D24D9DA92086BB52B35B34B6EF8A7BBFF76CEED14038F093F9DA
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
