// LINT_TAG F63E7E494587B0063BFD50EB2885BFFAB81ED7B755CF9492E44610464571A259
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
