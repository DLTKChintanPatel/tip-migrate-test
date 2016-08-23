package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Date;

public class ReceivingInspectionResponseDTO extends BaseDTO{
   
    private String siteCode;
    private String canumber;
    private String businessUnit;
    private String caType;
    private String caStatus;
    private String caPn;
    private Date caDateCreat;
    private Date caDateReq;
    private Date processDateCls;
    private String caLocation;
    private String caProgramcode;
    private String caSummary;
    private String caPo;
    private Long caLn;
    private Date caFlwActionDue;
    

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getCaPn() {
        return caPn;
    }

    public void setCaPn(String caPn) {
        this.caPn = caPn;
    }

    public Date getCaDateCreat() {
        return caDateCreat;
    }

    public void setCaDateCreat(Date caDateCreat) {
        this.caDateCreat = caDateCreat;
    }

    public Date getCaDateReq() {
        return caDateReq;
    }

    public void setCaDateReq(Date caDateReq) {
        this.caDateReq = caDateReq;
    }

    public Date getProcessDateCls() {
        return processDateCls;
    }

    public void setProcessDateCls(Date processDateCls) {
        this.processDateCls = processDateCls;
    }

    public String getCaLocation() {
        return caLocation;
    }

    public void setCaLocation(String caLocation) {
        this.caLocation = caLocation;
    }

    public String getCaProgramcode() {
        return caProgramcode;
    }

    public void setCaProgramcode(String caProgramcode) {
        this.caProgramcode = caProgramcode;
    }

    public String getCaSummary() {
        return caSummary;
    }

    public void setCaSummary(String caSummary) {
        this.caSummary = caSummary;
    }

    public String getCaPo() {
        return caPo;
    }

    public void setCaPo(String caPo) {
        this.caPo = caPo;
    }

    public Long getCaLn() {
        return caLn;
    }

    public void setCaLn(Long caLn) {
        this.caLn = caLn;
    }

    public Date getCaFlwActionDue() {
        return caFlwActionDue;
    }

    public void setCaFlwActionDue(Date caFlwActionDue) {
        this.caFlwActionDue = caFlwActionDue;
    }

}
