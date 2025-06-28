// LINT_TAG DFAC13040D712462C8D62F52ADA7346F87BCABF8E10033A16B872E85730DFBFF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CaTypeProcessCdRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaTypeProcessCdRelListResponseDTO extends BaseDTO{
    List<CaTypeProcessCdRelDTO> caTypeProcessCdRelList;

    public List<CaTypeProcessCdRelDTO> getCaTypeProcessCdRelList() {
        return caTypeProcessCdRelList;
    }

    public void setCaTypeProcessCdRelList(List<CaTypeProcessCdRelDTO> caTypeProcessCdRelList) {
        this.caTypeProcessCdRelList = caTypeProcessCdRelList;
    }

    @Override
    public String toString() {
        return "CaTypeProcessCdRelListResponseDTO{" + "caTypeProcessCdRelList=" + caTypeProcessCdRelList + '}';
    }
    
}
