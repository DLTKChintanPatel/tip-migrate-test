// LINT_TAG CB06D2BFA5427FD207BD6E08FD0FD68263A4BB133531CA63659A30F8D61D739A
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
