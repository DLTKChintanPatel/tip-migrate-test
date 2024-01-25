/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Dhaivat
 */
public class LoadLayoutResponseDTO extends BaseDTO {
    private String layoutObject;

    public String getLayoutObject() {
        return layoutObject;
    }

    public void setLayoutObject(String layoutObject) {
        this.layoutObject = layoutObject;
    }
}
