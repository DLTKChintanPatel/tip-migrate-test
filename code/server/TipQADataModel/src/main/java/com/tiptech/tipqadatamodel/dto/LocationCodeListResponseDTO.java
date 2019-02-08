// LINT_TAG 5CE76EC60DA9E71633426611C3BC0238A62229E15BD3837F3EB7576B3E8A6E16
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

    @Override
    public String toString() {
        return "LocationCodeListResponseDTO{" + "locCodeList=" + locCodeList + '}';
    }

}
