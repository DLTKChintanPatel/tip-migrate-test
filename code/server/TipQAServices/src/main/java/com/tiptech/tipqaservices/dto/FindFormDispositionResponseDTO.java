/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDispCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormDispositionResponseDTO extends BaseDTO{
    private List<GDispCodes> dispositionCodeList;

    public List<GDispCodes> getDispositionCodeList() {
        return dispositionCodeList;
    }

    public void setDispositionCodeList(List<GDispCodes> dispositionCodeList) {
        this.dispositionCodeList = dispositionCodeList;
    }
}
