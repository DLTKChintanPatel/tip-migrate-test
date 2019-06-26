// LINT_TAG 7BE76139F8D4BD3F9E53309D044083432B4C18C9860A406353710D174BB019DA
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
