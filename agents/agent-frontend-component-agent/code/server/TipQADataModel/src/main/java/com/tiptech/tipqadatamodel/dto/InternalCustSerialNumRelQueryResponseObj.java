/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSerialAssign;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class InternalCustSerialNumRelQueryResponseObj extends GSerialAssign{
    private String modelNumber;
    private String proprietary;
    private String operatorName;

    public InternalCustSerialNumRelQueryResponseObj(Object[] element) {
        this.serialnum = (String) element[0];
        this.partNumber = (String) element[1];
        this.workOrder = (String) element[2];
        this.operator = (String) element[3];
        this.opdatetime = (Date) element[4];
        this.assignRevision = (String) element[5];
        this.lastOperation = (String) element[6];
        this.custSerialNumber = (String) element[7];
        this.salesOrderNum = (String) element[8];
        this.businessUnit = (String) element[9];
        this.revision =  element[10] != null? ((Number)element[10]).longValue() : 0;
        this.whoModified = (String) element[11];
        this.dateModified = (Date) element[12];
        this.storedUid = (String) element[13];
        this.rawUid = (String) element[14];
        this.concatenatedUid = (String) element[15];
        this.labelPrinted = (String) element[16];
        this.contract = (String) element[17];
        this.contractLine = element[18] != null? ((Number)element[18]).longValue() : null;
        this.assetId = (String) element[19];
        this.customerNumber = (String) element[20];
        this.assetNumber = element[21] != null? ((Number)element[21]).longValue() : null;
        this.locateCode = (String) element[22];
        this.custSnMtsn = element[23] != null? ((Number)element[23]).longValue() : 0;
        this.custSnAttachmentGrp = element[24] != null? ((BigDecimal)element[24]).longValue() : 0;
        this.isCustSnAttachmentRevised = "F";
        this.isCustSnTextRevised = "F";
        this.project = (String) element[27];
        this.GSerialAssignPk = element[28] != null? ((Number)element[28]).longValue() : 0;
        this.modelNumber = (String) element[33];
        this.proprietary = (String) element[34];
        this.operatorName = (String) element[35];
    }
    

    public String getModelNumber() {
        return modelNumber;
    }

    public void setModelNumber(String modelNumber) {
        this.modelNumber = modelNumber;
    }

    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public String getOperatorName() {
        return operatorName;
    }

    public void setOperatorName(String operatorName) {
        this.operatorName = operatorName;
    }
    
    
}
