/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindFormWarehouseResponseDTO extends BaseDTO{
    private List<GWarehouse> warehouseList;

    public List<GWarehouse> getWarehouseList() {
        return warehouseList;
    }

    public void setWarehouseList(List<GWarehouse> warehouseList) {
        this.warehouseList = warehouseList;
    }
    
}
