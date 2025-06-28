// LINT_TAG 6C0A724BECAE3812430B31F2913D5BE890FBB6729BE44AA22E707E78A8F92F86
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import static java.util.Objects.isNull;

/**
 *
 * @author mob
 */
public class SupplierCaTransaction {
    private String businessUnit;
    private long casn;
    private String caNumber;
    private String caStatus;
    private String supplier;
    private String siteCode;
    private String partNumber;
    private String poNumber;
    private Long lineNumber;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date processDateCca;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date processDateDis;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateResponseReceived;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date caExtension;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date caDateReq;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date caFlwDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date caFlwActionDue;
    private String caSummary; 
    private String useDateResponseReceived;

    
    public SupplierCaTransaction(Object[] queryResult) {
        this.businessUnit = (String)queryResult[0];
        if (!isNull(queryResult[1])) {
            long ln = ((BigDecimal)queryResult[1]).longValue();
            this.casn = ln;
        }
        this.caNumber = (String)queryResult[2];
        this.supplier = (String)queryResult[3];
        this.siteCode = (String)queryResult[4];
        this.partNumber = (String)queryResult[5];
        this.poNumber = (String)queryResult[6];
        if (!isNull(queryResult[7])) {
            long poln = ((BigDecimal)queryResult[7]).longValue();
            this.lineNumber = poln;
        }
        this.processDateCca = (Date)queryResult[8];
        this.dateResponseReceived = (Date)queryResult[9];
        this.caExtension = (Date)queryResult[10];
        this.caDateReq = (Date)queryResult[11];
        this.caFlwDate = (Date)queryResult[12];
        this.caFlwActionDue = (Date)queryResult[13];
        this.caSummary = (String)queryResult[14];
        this.useDateResponseReceived = (String)queryResult[15];
        this.processDateDis = (Date)queryResult[16];
        this.caStatus = (String)queryResult[17];
    }


    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCaNumber() {
        return caNumber;
    }

    public void setCaNumber(String caNumber) {
        this.caNumber = caNumber;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public Date getProcessDateCca() {
        return processDateCca;
    }

    public void setProcessDateCca(Date processDateCca) {
        this.processDateCca = processDateCca;
    }

    public Date getDateResponseReceived() {
        return dateResponseReceived;
    }

    public void setDateResponseReceived(Date dateResponseReceived) {
        this.dateResponseReceived = dateResponseReceived;
    }

    public Date getCaExtension() {
        return caExtension;
    }

    public void setCaExtension(Date caExtension) {
        this.caExtension = caExtension;
    }

    public Date getCaDateReq() {
        return caDateReq;
    }

    public void setCaDateReq(Date caDateReq) {
        this.caDateReq = caDateReq;
    }

    public Date getCaFlwDate() {
        return caFlwDate;
    }

    public void setCaFlwDate(Date caFlwDate) {
        this.caFlwDate = caFlwDate;
    }

    public Date getCaFlwActionDue() {
        return caFlwActionDue;
    }

    public void setCaFlwActionDue(Date caFlwActionDue) {
        this.caFlwActionDue = caFlwActionDue;
    }

    public String getUseDateResponseReceived() {
        return useDateResponseReceived;
    }

    public String getCaSummary() {
        return caSummary;
    }

    public void setCaSummary(String caSummary) {
        this.caSummary = caSummary;
    }

    public void setUseDateResponseReceived(String useDateResponseReceived) {
        this.useDateResponseReceived = useDateResponseReceived;
    }

    public Date getProcessDateDis() {
        return processDateDis;
    }

    public void setProcessDateDis(Date processDateDis) {
        this.processDateDis = processDateDis;
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }
    
    public Boolean isLateResponse(Date currentDbDate) {
        Boolean result = false; 
        Date baseDate = null;
        if(!isNull(caExtension)) {
            baseDate = caExtension;
        } else {
            baseDate = caDateReq;
        }
        
        if ("T".equals(useDateResponseReceived)) {
            if (!isNull(baseDate)) {
                if (!isNull(dateResponseReceived)) {
                    result = DateUtils.truncate(dateResponseReceived).after(DateUtils.truncate(baseDate));
                }
                else {
                    Date currDate = currentDbDate;
                    result = DateUtils.truncate(currDate).after(DateUtils.truncate(baseDate));
                }
            }
        }
        else if (!isNull(processDateCca)) {
            if (!isNull(baseDate)) {//NOPMD
                result = DateUtils.truncate(processDateCca).after(DateUtils.truncate(baseDate));
            }
        } else if(isNull(processDateCca)) {    //Supplierr has not reponded yet and CA is still sitting at status WCA
            if (!isNull(baseDate)) {
                Date currDate = currentDbDate;
                result = DateUtils.truncate(currDate).after(DateUtils.truncate(baseDate));
            }
        }
        
        return result;
    }

    @Override
    public String toString() {
        return "SupplierCaTransaction{" + "businessUnit=" + businessUnit + ", casn=" + casn + ", caNumber=" + caNumber + ", supplier=" + supplier + ", siteCode=" + siteCode + ", partNumber=" + partNumber + ", poNumber=" + poNumber + ", lineNumber=" + lineNumber + ", processDateCca=" + processDateCca + ", dateResponseReceived=" + dateResponseReceived + ", caExtension=" + caExtension + ", caDateReq=" + caDateReq + ", caFlwDate=" + caFlwDate + ", caFlwActionDue=" + caFlwActionDue + ", caSummary=" + caSummary + ", useDateResponseReceived=" + useDateResponseReceived + '}';
    }

    
}
