// LINT_TAG C77BBE6F1DE1F6A56D09414A66007724F92FAF5658F4DCB9749DD155800ED51
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class TcBOMDrilldownRequestDTO extends BaseRequestDTO{
    
    private String workOrder;
    private String partNumber;
    private String partRev;
    private String compPartNumber;
    private String referenceDesignator;
    
    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRev() {
        return partRev;
    }

    public void setPartRev(String partRev) {
        this.partRev = partRev;
    }

    public String getCompPartNumber() {
        return compPartNumber;
    }

    public void setCompPartNumber(String compPartNumber) {
        this.compPartNumber = compPartNumber;
    }

    public String getReferenceDesignator() {
        return referenceDesignator;
    }

    public void setReferenceDesignator(String referenceDesignator) {
        this.referenceDesignator = referenceDesignator;
    }

}
