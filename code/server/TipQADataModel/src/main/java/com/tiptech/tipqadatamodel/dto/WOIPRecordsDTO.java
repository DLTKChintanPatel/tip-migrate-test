//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.Arrays;
import java.util.Date;

public class WOIPRecordsDTO {
    
    private String serialNum;
    private Long ipsn;
    private String inspStatus;
    private String operationCode;
    private Long stepOrder;
    private Long subStepOrder;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateInsp;
    private String startedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompleted;
    private String inspBy;
    private String partNumber;
    private BigDecimal ipRecordPk;
    private String partDesc;
    private String ncNumber;
    private String ncStatus;
    private String ipType;
    private String operationMethod;
    private String workOrder;
    
    public WOIPRecordsDTO() {
        super();
    }
    
    public void updateObject(Object[] queryResponse) {
        
        if (queryResponse == null || queryResponse.length < 14) {
            StringBuffer message = new StringBuffer(500)
                        .append("Expecting a non-null query response array with a length of 15.")
                        .append("\nReceived the value :")
                        .append("\n")
                        .append(Arrays.toString(queryResponse));
                        
            throw new IllegalArgumentException(message.toString());
        }
        
        this.serialNum = (String)queryResponse[0];
        if (queryResponse[1] != null) {
            this.ipsn = ((BigDecimal)queryResponse[1]).longValueExact();
        }
        this.inspStatus = (String)queryResponse[2];
        this.operationCode = (String)queryResponse[3];
        
        if (queryResponse[4] != null) {
            this.stepOrder = ((BigDecimal)queryResponse[4]).longValueExact();
        }
        if (queryResponse[5] != null) {
            this.subStepOrder = ((BigDecimal)queryResponse[5]).longValueExact();
        }
        this.dateInsp = (Timestamp)queryResponse[6];
        this.startedBy = (String)queryResponse[7];
        this.dateCompleted = (Timestamp)queryResponse[8];
        this.inspBy = (String)queryResponse[9];
        this.partNumber = (String)queryResponse[10];
        this.ipRecordPk = (BigDecimal)queryResponse[11];
        this.partDesc = (String)queryResponse[12];
        this.ncNumber = (String)queryResponse[13];
        this.ncStatus = (String)queryResponse[14];
        this.ipType = (String)queryResponse[15];
        this.operationMethod = (String)queryResponse[16];
        this.workOrder = (String)queryResponse[17];
    }

    public String getSerialNum() {
        return serialNum;
    }

    public void setSerialNum(String serialNum) {
        this.serialNum = serialNum;
    }

    public Long getIpsn() {
        return ipsn;
    }

    public void setIpsn(Long ipsn) {
        this.ipsn = ipsn;
    }

    public String getInspStatus() {
        return inspStatus;
    }

    public void setInspStatus(String inspStatus) {
        this.inspStatus = inspStatus;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Long subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public Date getDateInsp() {
        return dateInsp;
    }

    public void setDateInsp(Date dateInsp) {
        this.dateInsp = dateInsp;
    }

    public String getStartedBy() {
        return startedBy;
    }

    public void setStartedBy(String startedBy) {
        this.startedBy = startedBy;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getInspBy() {
        return inspBy;
    }

    public void setInspBy(String inspBy) {
        this.inspBy = inspBy;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }
    
    public BigDecimal getIpRecordPk() {
        return ipRecordPk;
    }
    
    public void setIpRecordPk(BigDecimal ipRecordPk) {
        this.ipRecordPk = ipRecordPk;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }
    
    public String getipType() {
        return ipType;
    }

    public void setIPType(String ipType) {
        this.ipType = ipType;
    }

    public String getOperationMethod() {
        return operationMethod;
    }

    public void setOperationMethod(String operationMethod) {
        this.operationMethod = operationMethod;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }    
}
