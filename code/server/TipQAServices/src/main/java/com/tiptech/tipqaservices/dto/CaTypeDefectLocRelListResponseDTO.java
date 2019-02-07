// LINT_TAG C74E87D58DA7890711BF3A3BAE8D99FF1DD63E046950EEE33521EE8E739501F4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CaTypeDefectLocRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaTypeDefectLocRelListResponseDTO extends BaseDTO{
    List<CaTypeDefectLocRelDTO> caTypeDefectLocRelList;

    public List<CaTypeDefectLocRelDTO> getCaTypeDefectLocRelList() {
        return caTypeDefectLocRelList;
    }

    public void setCaTypeDefectLocRelList(List<CaTypeDefectLocRelDTO> caTypeDefectLocRelList) {
        this.caTypeDefectLocRelList = caTypeDefectLocRelList;
    }

    @Override
    public String toString() {
        return "CaTypeDefectLocRelListResponseDTO{" + "caTypeDefectLocRelList=" + caTypeDefectLocRelList + '}';
    }
    
    
}
