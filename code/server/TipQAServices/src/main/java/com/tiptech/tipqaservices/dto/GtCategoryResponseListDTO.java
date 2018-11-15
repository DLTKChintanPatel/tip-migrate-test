// LINT_TAG 7036A4FBBAAFE8A5C64D12EDA16DF28A186571703B840C01F244F4BA965E8C8E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author SriHarsha
 */
public class GtCategoryResponseListDTO extends BaseDTO{

    List<GtCategoryResponseDTO> gtCategoryList;

    public List<GtCategoryResponseDTO> getGtCategoryList() {
        return gtCategoryList;
    }

    public void setGtCategoryList(List<GtCategoryResponseDTO> gtCategoryList) {
        this.gtCategoryList = gtCategoryList;
    }

}
