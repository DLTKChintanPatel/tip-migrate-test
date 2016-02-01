//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import java.sql.Timestamp;
import java.util.Date;

public class WOTCRecordsDTO {
    
    private String ulSerialNumber;
    private String ulPartNumber;
    private String isConfigComplete;
    private String deviceApproved;
    private String ulOperation;
    private Date dateModified;
    private String whoModified;
    
    public WOTCRecordsDTO(Object[] queryResponse){
        this.ulSerialNumber = (String)queryResponse[0];
        this.ulPartNumber = (String) queryResponse[1];
        this.isConfigComplete = (String)queryResponse[2];
        this.deviceApproved = (String)queryResponse[3];
        this.ulOperation = (String)queryResponse[4];
        this.dateModified = (Timestamp)queryResponse[5];
        this.whoModified = (String)queryResponse[6];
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
}
