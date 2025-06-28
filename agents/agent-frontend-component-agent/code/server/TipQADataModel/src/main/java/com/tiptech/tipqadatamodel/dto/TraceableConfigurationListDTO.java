//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.sql.Timestamp;
import java.util.Date;

public class TraceableConfigurationListDTO {
    
    private String ulSerialNumber;
    private String ulOperation;
    private String isConfigComplete;
    private String deviceApproved;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String ulPartNumber;
    private String partDesc;
    private String ulLotCode;
    
    public TraceableConfigurationListDTO(Object[] queryResult){
        this.ulSerialNumber = (String)queryResult[0];
        this.ulOperation = (String)queryResult[1];
        this.isConfigComplete = (String)queryResult[2];
        this.deviceApproved = (String)queryResult[3];
        this.dateModified = (Timestamp)queryResult[4];
        this.whoModified = (String)queryResult[5];
        this.ulPartNumber = (String)queryResult[6];
        this.partDesc = (String)queryResult[7];
        this.ulLotCode = (String)queryResult[8];
    }

    public String getUlSerialNumber() {
        return ulSerialNumber;
    }

    public void setUlSerialNumber(String ulSerialNumber) {
        this.ulSerialNumber = ulSerialNumber;
    }

    public String getUlOperation() {
        return ulOperation;
    }

    public void setUlOperation(String ulOperation) {
        this.ulOperation = ulOperation;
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

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public String getUlLotCode() {
        return ulLotCode;
    }

    public void setUlLotCode(String ulLotCode) {
        this.ulLotCode = ulLotCode;
    }
    
} 

