// LINT_TAG 1538A6497FC1F6EE5508ED8C1E07BEA318C1C30C45D75D7336AE67D9369E588C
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
