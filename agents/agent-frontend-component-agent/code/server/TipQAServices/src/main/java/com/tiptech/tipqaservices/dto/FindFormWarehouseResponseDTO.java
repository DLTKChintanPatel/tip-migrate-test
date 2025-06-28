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
    private List<String> warehouseNameList;

    public List<GWarehouse> getWarehouseList() {
        return warehouseList;
    }

    public void setWarehouseList(List<GWarehouse> warehouseList) {
        this.warehouseList = warehouseList;
    }

    public List<String> getWarehouseNameList() {
        return warehouseNameList;
    }

    public void setWarehouseNameList(List<String> warehouseNameList) {
        this.warehouseNameList = warehouseNameList;
    }
    
}
