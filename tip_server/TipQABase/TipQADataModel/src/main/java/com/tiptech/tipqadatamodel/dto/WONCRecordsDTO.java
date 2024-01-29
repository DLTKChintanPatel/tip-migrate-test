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

public class WONCRecordsDTO {
    
    private String sn;
    private String operationCode;
    private Long stepOrder;
    private String ncnumber;
    private String ncStatus;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date ncDateCreat;
    private String ncInspector;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date ncDateCls;
    private String whoModified;
    private String partNumber;
    private String activateDispositionManager;
    private Long ncsn; 
    private String workOrder;
    private String printLabels;
    private boolean userHasSkill;

    public WONCRecordsDTO(){
       super();
    }
    
    public void updateObject(Object[] queryResponse){
        if ((queryResponse == null) || (queryResponse.length < 9)) {
            StringBuffer message = new StringBuffer(500)
                        .append("Expecting a non-null query response array with a length of 9.")
                        .append("\nReceived the value :")
                        .append("\n")
                        .append(Arrays.toString(queryResponse));
                        
            throw new IllegalArgumentException(message.toString());
        }
        this.sn = (String)queryResponse[0];
        this.operationCode = (String)queryResponse[1];
        if (queryResponse[2] != null) {
            this.stepOrder = ((BigDecimal)queryResponse[2]).longValueExact();
        }
        this.ncnumber = (String)queryResponse[3];
        this.ncStatus = (String)queryResponse[4];
        this.ncDateCreat = (Timestamp)queryResponse[5];
        this.ncInspector = (String)queryResponse[6];
        this.ncDateCls = (Timestamp)queryResponse[7];
        this.whoModified = (String)queryResponse[8];
        this.activateDispositionManager = (String)queryResponse[9];
        this.ncsn = queryResponse[10] != null ? ((BigDecimal)queryResponse[10]).longValue() : null;
        this.workOrder = (String) queryResponse[11];
        this.printLabels = (String) queryResponse[12];
    }

    public String getSn() {
        return sn;
    }

    public void setSn(String sn) {
        this.sn = sn;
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

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public Date getNcDateCreat() {
        return ncDateCreat;
    }

    public void setNcDateCreat(Date ncDateCreat) {
        this.ncDateCreat = ncDateCreat;
    }

    public String getNcInspector() {
        return ncInspector;
    }

    public void setNcInspector(String ncInspector) {
        this.ncInspector = ncInspector;
    }

    public Date getNcDateCls() {
        return ncDateCls;
    }

    public void setNcDateCls(Date ncDateCls) {
        this.ncDateCls = ncDateCls;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
    
    public void setNcPartNumber(String partNumber){
        this.partNumber = partNumber;
    }
    
    public String getNcPartNumber() {
        return partNumber;
    }

    public String getActivateDispositionManager() {
        return activateDispositionManager;
    }

    public void setActivateDispositionManager(String activateDispositionManager) {
        this.activateDispositionManager = activateDispositionManager;
    }
    
    public Long getNcsn(){
        return ncsn;
    }

    public void setNcsn(Long ncsn){
        this.ncsn = ncsn;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }
    
    public String getPrintLabels() {
        return printLabels;
    }

    public void setPrintLabels(String printLabels) {
        this.printLabels = printLabels;
    }

    public boolean isUserHasSkill() {
        return userHasSkill;
    }

    public void setUserHasSkill(boolean userHasSkill) {
        this.userHasSkill = userHasSkill;
    }
}
