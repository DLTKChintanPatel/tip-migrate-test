// LINT_TAG 44BA1045EB6305A453646A422432777A336B28BA2F167C5E56AE593C228BDA29
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.sql.Timestamp;
import java.util.Date;

public class NonconformanceListDTO {
    
    private String sn;
    private String supplier;
    private String po;
    private String ncnumber;
    private String ncStatus;
    private String operationCode;
    private Long stepOrder;
    private Long subStepOrder;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date ncDateCreat;
    private String ncInspector;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date ncDateCls;
    private String whoModified;
    private String ncPn;
    private String partDesc;
    private Long ncQtyNc;
    private String ncSummary;  //JPC 3/9/16 ID#31952 Added ncSummary.
    private String ncWhoResp;  //mob 3/10/16 #31960: Added ncWhoResp
    private Long ncsn;
    private String activateDispositionManager;
    

    public NonconformanceListDTO(Object[] queryResponse) {
        
        if ((queryResponse != null) && (queryResponse.length != 19)) {
            throw new UnsupportedOperationException("Supports only 19 elements.");
        }
        this.sn = String.valueOf(queryResponse[0]);
        this.supplier = (String)queryResponse[1];
        this.po = (String)queryResponse[2];
        this.ncnumber = (String)queryResponse[3];
        this.ncStatus = (String)queryResponse[4];
        this.operationCode = (String)queryResponse[5];
        if (queryResponse[6] != null) {
            this.stepOrder = ((BigDecimal)queryResponse[6]).longValueExact();
        }
        if (queryResponse[7] != null) {
            this.subStepOrder = ((BigDecimal)queryResponse[7]).longValueExact();
        }
        this.ncDateCreat = (Timestamp)queryResponse[8];
        this.ncInspector = (String)queryResponse[9];
        this.ncDateCls = (Timestamp)queryResponse[10];
        this.whoModified = (String)queryResponse[11];
        this.ncPn = (String)queryResponse[12];
        this.partDesc = (String)queryResponse[13];
        if (queryResponse[14] != null) {
            this.ncQtyNc = ((BigDecimal) queryResponse[14]).longValue();
        }
        this.ncSummary = (String)queryResponse[15];  //JPC 3/9/16 ID#31952
        this.ncWhoResp = (String)queryResponse[16];
        this.ncsn = ((BigDecimal) queryResponse[17]).longValue();
        this.activateDispositionManager = (String)queryResponse[18]; 
    }

    public String getSn() {
        return sn;
    }

    public void setSn(String sn) {
        this.sn = sn;
    }
    
    public String getSupplier() {
        return supplier;
    }
    
    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }
    
    public String getPo() {
        return po;
    }
    
    public void setPo(String po) {
        this.po = po;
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

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public Long getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(Long ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public String getNcSummary() {
        return ncSummary;
    }

    public void setNcSummary(String ncSummary) {
        this.ncSummary = ncSummary;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }
    
    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }
    
    public String getActivateDispositionManager() {
        return activateDispositionManager;
    }

    public void setActivateDispositionManager(String activateDispositionManager) {
        this.activateDispositionManager = activateDispositionManager;
    }
}
