/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormDefectCodeResponseDTO extends BaseDTO{
    private List<GDefectCodes> defectCodeList;

    public List<GDefectCodes> getDefectCodeList() {
        return defectCodeList;
    }

    public void setDefectCodeList(List<GDefectCodes> defectCodeList) {
        this.defectCodeList = defectCodeList;
    }
    
}
