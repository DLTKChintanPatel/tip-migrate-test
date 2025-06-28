// LINT_TAG B837E5525BE53C5219C50F3756F534CE9BF75B9924B7BB531E03C3F3EADA55E8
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
