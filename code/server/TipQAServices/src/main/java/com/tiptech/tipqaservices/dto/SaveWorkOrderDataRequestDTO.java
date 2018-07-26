/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import com.tiptech.tipqadatamodel.dto.WoOpStepResultDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SaveWorkOrderDataRequestDTO {
    private String businessUnit;
    private boolean isNew;
    private boolean skipSpecificRouting;
    private GWorkOrders workOrderRecord;
    private List<WoOpStepResultDTO> woOperationStepsList;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

    public boolean isSkipSpecificRouting() {
        return skipSpecificRouting;
    }

    public void setSkipSpecificRouting(boolean skipSpecificRouting) {
        this.skipSpecificRouting = skipSpecificRouting;
    }
    
    public GWorkOrders getWorkOrderRecord() {
        return workOrderRecord;
    }

    public void setWorkOrderRecord(GWorkOrders workOrderRecord) {
        this.workOrderRecord = workOrderRecord;
    }

    public List<WoOpStepResultDTO> getWoOperationStepsList() {
        return woOperationStepsList;
    }

    public void setWoOperationStepsList(List<WoOpStepResultDTO> woOperationStepsList) {
        this.woOperationStepsList = woOperationStepsList;
    }
    
}
