/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCauseCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormCauseCodeResponseDTO extends BaseDTO{
    private List<GCauseCodes> causeCodeList;

    public List<GCauseCodes> getCauseCodeList() {
        return causeCodeList;
    }

    public void setCauseCodeList(List<GCauseCodes> causeCodeList) {
        this.causeCodeList = causeCodeList;
    }
    
}
