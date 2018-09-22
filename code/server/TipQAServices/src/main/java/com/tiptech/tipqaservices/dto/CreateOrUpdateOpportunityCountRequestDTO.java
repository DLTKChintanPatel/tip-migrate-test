// LINT_TAG C1D77FF93BF286414F0A58F72819F27FA216D50EB39A61AFF2C8E3DE6310B962
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GPnToOperation;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CreateOrUpdateOpportunityCountRequestDTO {
    private List<GPnToOperation> gPnToOperationList;
    private String businessUnit;
    private String partNumber;
    private String operationCode;
    private String processCode;

    public List<GPnToOperation> getgPnToOperationList() {
        return gPnToOperationList;
    }

    public void setgPnToOperationList(List<GPnToOperation> gPnToOperationList) {
        this.gPnToOperationList = gPnToOperationList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }
    
    
    
    

}
