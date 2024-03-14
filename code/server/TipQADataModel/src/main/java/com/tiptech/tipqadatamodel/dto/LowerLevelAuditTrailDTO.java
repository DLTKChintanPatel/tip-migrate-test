/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Kasim
 */
public class LowerLevelAuditTrailDTO {

    private String llSerialNumber;
    private String llPartNumber;
    private String llDesignRevision;

    public LowerLevelAuditTrailDTO(Object[] queryResult) {
        this.llSerialNumber = (String) queryResult[0];
        this.llPartNumber = (String) queryResult[1];;
        this.llDesignRevision = (String) queryResult[2];;
    }

    public String getLlSerialNumber() {
        return llSerialNumber;
    }

    public void setLlSerialNumber(String llSerialNumber) {
        this.llSerialNumber = llSerialNumber;
    }

    public String getLlPartNumber() {
        return llPartNumber;
    }

    public void setLlPartNumber(String llPartNumber) {
        this.llPartNumber = llPartNumber;
    }

    public String getLlDesignRevision() {
        return llDesignRevision;
    }

    public void setLlDesignRevision(String llDesignRevision) {
        this.llDesignRevision = llDesignRevision;
    }

}
