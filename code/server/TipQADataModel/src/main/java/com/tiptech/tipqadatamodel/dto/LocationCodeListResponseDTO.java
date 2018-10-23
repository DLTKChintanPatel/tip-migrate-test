// LINT_TAG 3CED52137A6EFF07D028FE0EE3B05F17FF1F0A76F796E808E635D2FF43577CEB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLocationCodes;
import java.util.List;

/**
 *
 * @author rs
 */
public class LocationCodeListResponseDTO extends BaseDTO{
    private List<GLocationCodes> locCodeList;

    public List<GLocationCodes> getLocCodeList() {
        return locCodeList;
    }

    public void setLocCodeList(List<GLocationCodes> locCodeList) {
        this.locCodeList = locCodeList;
    }

}
