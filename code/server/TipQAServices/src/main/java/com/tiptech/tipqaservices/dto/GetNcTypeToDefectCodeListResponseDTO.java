/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcTypDefCdRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetNcTypeToDefectCodeListResponseDTO extends BaseDTO{
    private List<NcTypDefCdRel> ncTypeToDefectCodeList;

    public List<NcTypDefCdRel> getNcTypeToDefectCodeList() {
        return ncTypeToDefectCodeList;
    }

    public void setNcTypeToDefectCodeList(List<NcTypDefCdRel> ncTypeToDefectCodeList) {
        this.ncTypeToDefectCodeList = ncTypeToDefectCodeList;
    }
    
}
