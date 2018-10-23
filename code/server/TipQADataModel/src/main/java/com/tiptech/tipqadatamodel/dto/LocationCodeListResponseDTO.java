// LINT_TAG AE9ACD990FF0B79E505CA5884ADC20AC98E963B558BDBA0223A79E59D47DF87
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
