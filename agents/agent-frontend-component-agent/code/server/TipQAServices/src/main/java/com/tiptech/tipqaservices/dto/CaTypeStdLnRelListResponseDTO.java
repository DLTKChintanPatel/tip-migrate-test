// LINT_TAG 1019F57677E0109A9B8601C38B160A27012CFD0DD9F283E1361389D3DF2BB0D5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CaTypeStdLnRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaTypeStdLnRelListResponseDTO extends BaseDTO{
    List<CaTypeStdLnRelDTO> caTypeStdLnRelList;

    public List<CaTypeStdLnRelDTO> getCaTypeStdLnRelList() {
        return caTypeStdLnRelList;
    }

    public void setCaTypeStdLnRelList(List<CaTypeStdLnRelDTO> caTypeStdLnRelList) {
        this.caTypeStdLnRelList = caTypeStdLnRelList;
    }

    @Override
    public String toString() {
        return "CaTypeStdLnRelListResponseDTO{" + "caTypeStdLnRelList=" + caTypeStdLnRelList + '}';
    }
    
    
}
