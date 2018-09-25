// LINT_TAG 785253DCBE9745FD331B7F28B11D9945F061F95A51F90AA97D0FD8F77C529599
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
