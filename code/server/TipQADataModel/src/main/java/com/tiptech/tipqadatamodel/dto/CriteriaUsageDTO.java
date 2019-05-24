// LINT_TAG E3B33C88070FDD8963F6A25609B1218308DB0180DF742F85BE01C74AB9FE01BC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.math.BigDecimal;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class CriteriaUsageDTO {
    private long ipsn;
    private String partNumber;
    private String critCode;
    private Long critRev;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompleted;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateInsp;
    private String operationCode;
    private String businessUnit;
    private String workOrder;

    public CriteriaUsageDTO(Object[] element) {
        this.ipsn = ((BigDecimal)element[0]).longValue();
        this.workOrder = (String)element[1];
        this.dateCompleted = (Date)element[2];
        this.dateInsp = (Date)element[3];
        this.partNumber = (String)element[4];
        this.operationCode = (String)element[5];
        this.businessUnit = (String)element[6];
        this.critCode = (String)element[7];
        this.critRev = ((BigDecimal)element[8]).longValue();
    }
    
    

    public long getIpsn() {
        return ipsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public Long getCritRev() {
        return critRev;
    }

    public void setCritRev(Long critRev) {
        this.critRev = critRev;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public Date getDateInsp() {
        return dateInsp;
    }

    public void setDateInsp(Date dateInsp) {
        this.dateInsp = dateInsp;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }
    
    
}
