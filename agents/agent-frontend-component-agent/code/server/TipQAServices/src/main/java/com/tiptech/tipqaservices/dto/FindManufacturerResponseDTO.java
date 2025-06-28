/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GManufacturer;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class FindManufacturerResponseDTO extends BaseDTO {

    private List<GManufacturer> gManufacturerList;

    public List<GManufacturer> getgManufacturerList() {
        return gManufacturerList;
    }

    public void setgManufacturerList(List<GManufacturer> gManufacturerList) {
        this.gManufacturerList = gManufacturerList;
    }
           
}
