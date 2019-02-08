// LINT_TAG 548732E4C52191DE692AE48F4425CFD21C8AC331E1AC6DDE4631FD9DDA2065F9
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
