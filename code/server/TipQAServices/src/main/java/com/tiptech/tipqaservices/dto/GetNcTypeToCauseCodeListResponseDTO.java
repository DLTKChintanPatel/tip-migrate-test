// LINT_TAG A874AE69ED6015DF7DFEDD99FB1047F352784639319C3304D39CB0B594E5D569
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcTypeCcCdRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class GetNcTypeToCauseCodeListResponseDTO extends BaseDTO{
    private List<NcTypeCcCdRel> ncTypeToCauseCodeList;

    public List<NcTypeCcCdRel> getNcTypeToCauseCodeList() {
        return ncTypeToCauseCodeList;
    }

    public void setNcTypeToCauseCodeList(List<NcTypeCcCdRel> ncTypeToCauseCodeList) {
        this.ncTypeToCauseCodeList = ncTypeToCauseCodeList;
    }
    
}
