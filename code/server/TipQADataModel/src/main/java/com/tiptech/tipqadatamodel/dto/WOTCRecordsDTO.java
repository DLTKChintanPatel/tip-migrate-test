// LINT_TAG 4B9B0B9686EBE376DE2EB83831602C193A5E768AB85B7DA3FAB6D2EF3F7C186B
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.sql.Timestamp;
import java.util.Arrays;
import java.util.Date;

public class WOTCRecordsDTO {
    
    private long ulsn;
    private String ulSerialNumber;
    private String ulPartNumber;
    private String isConfigComplete;
    private String deviceApproved;
    private String ulOperation;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String lotCode;
    private String workOrder;
    
    public WOTCRecordsDTO(){
        super();
    }
    
    public void updateObject(Object[] queryResponse, Boolean isSerailized) {
        if ((queryResponse == null) || (queryResponse.length < 7)) {
            StringBuffer message = new StringBuffer(500)
                        .append("Expecting a non-null query response array with a length of 7.")
                        .append("\nReceived the value :")
                        .append("\n")
                        .append(Arrays.toString(queryResponse));
                        
            throw new IllegalArgumentException(message.toString());
        }
        
        this.ulSerialNumber = (String)queryResponse[0];
        this.ulPartNumber = (String) queryResponse[1];
        this.isConfigComplete = (String)queryResponse[2];
        this.deviceApproved = (String)queryResponse[3];
        this.ulOperation = (String)queryResponse[4];
        this.dateModified = (Timestamp)queryResponse[5];
        this.whoModified = (String)queryResponse[6];
        if(!isSerailized){
            this.lotCode = (String)queryResponse[7];
        }
        this.workOrder = (String)queryResponse[8]; 
        this.ulsn = ((Number) queryResponse[9]).longValue();
    }

    public String getUlSerialNumber() {
        return ulSerialNumber;
    }

    public void setUlSerialNumber(String ulSerialNumber) {
        this.ulSerialNumber = ulSerialNumber;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }    

    public String getIsConfigComplete() {
        return isConfigComplete;
    }

    public void setIsConfigComplete(String isConfigComplete) {
        this.isConfigComplete = isConfigComplete;
    }

    public String getDeviceApproved() {
        return deviceApproved;
    }

    public void setDeviceApproved(String deviceApproved) {
        this.deviceApproved = deviceApproved;
    }

    public String getUlOperation() {
        return ulOperation;
    }

    public void setUlOperation(String ulOperation) {
        this.ulOperation = ulOperation;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }
    
    
}
