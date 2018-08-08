/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.domain.GWorkOrderType;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class WorkOrderPreQueryResponseDTO extends BaseDTO {

    private List<GFracasIdentifier> gFracasIdentifierList;
    private List<GWarehouse> gWarehouseList;
    private List<GWorkOrderType> typeList;

    public WorkOrderPreQueryResponseDTO() {
    }

    public List<GFracasIdentifier> getgFracasIdentifierList() {
        return gFracasIdentifierList;
    }

    public void setgFracasIdentifierList(List<GFracasIdentifier> gFracasIdentifierList) {
        this.gFracasIdentifierList = gFracasIdentifierList;
    }

    public List<GWarehouse> getgWarehouseList() {
        return gWarehouseList;
    }

    public void setgWarehouseList(List<GWarehouse> gWarehouseList) {
        this.gWarehouseList = gWarehouseList;
    }

    public List<GWorkOrderType> getTypeList() {
        return typeList;
    }

    public void setTypeList(List<GWorkOrderType> typeList) {
        this.typeList = typeList;
    }
}
