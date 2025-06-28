// LINT_TAG D0F7C7B190AD107C0B064C9F6512AA2880DF7D564D3EB705D379E92FC41A15FE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.math.BigDecimal;
import java.util.Date;
import java.util.List;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Paul
 */
public class CaVoidDTO extends RequestDTO {

    private Long casn;
    private String businessUnit;
    private String canumber;
    private String caNcnumber;
    private String caSummary;
    private String caDeptResp;
    private BigDecimal partStdCost;
    private String caRev;
    private String caStatus;
    private BigDecimal caQtyNc;
    private BigDecimal caLotQty;
    private BigDecimal caQtyInsp;
    private String caDrawNum;
    private String caDrawRev;
    private String caWhoResp;
    private String workOrder;
    private String caRecNum;
    private String caPo;
    private Long caLn;
    private String caSupplier;
    private String caSupPn;
    private String caPn;
    private String caInspector;
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date caDateCreat;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date customerDueDate;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date caDateEff;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date caFlwActionDue;
    private String caType;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date caActionBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date caEffectivity;
    private String caEffectUnit;
    private BigDecimal caEffectQty;
    private String caLocation;
    private String caBuyer;
    private String caCommodity;
    private String caContract;
    private String caProject;
    private String caPriority;
    private BigDecimal caReinOh;
    private BigDecimal caReinAcc;
    private BigDecimal caReinDiscr;
    private String caFlwOk;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date caFlwDate;
    private String caFlwWho;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date caExtension;
    private String caFactoryCode;
    private String caPnRev;
    private String caProgramcode;
    private String modLinkFrom;
    private Long modLinkSn;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private Long cntCaCo;
    private Long cntDiscrep;
    private Long cntClose;
    private String voidComment;
    private Long typeRev;
    private List<CustomDataDTO> additionalFields;
    private Long attachmentGrp;
    private String ncNumber;

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public CaVoidDTO() {
    }

    public Long getCasn() {
        return casn;
    }

    public void setCasn(Long casn) {
        this.casn = casn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCaNcnumber() {
        return caNcnumber;
    }

    public void setCaNcnumber(String caNcnumber) {
        this.caNcnumber = caNcnumber;
    }

    public String getCaSummary() {
        return caSummary;
    }

    public void setCaSummary(String caSummary) {
        this.caSummary = caSummary;
    }

    public String getCaDeptResp() {
        return caDeptResp;
    }

    public void setCaDeptResp(String caDeptResp) {
        this.caDeptResp = caDeptResp;
    }

    public BigDecimal getPartStdCost() {
        return partStdCost;
    }

    public void setPartStdCost(BigDecimal partStdCost) {
        this.partStdCost = partStdCost;
    }
    
    public Date getCustomerDueDate() {
        return customerDueDate;
    }

    public void setCustomerDueDate(Date customerDueDate) {
        this.customerDueDate = customerDueDate;
    }

    public Date getCaDateEff() {
        return caDateEff;
    }

    public void setCaDateEff(Date caDateEff) {
        this.caDateEff = caDateEff;
    }

    public Date getCaFlwActionDue() {
        return caFlwActionDue;
    }

    public void setCaFlwActionDue(Date caFlwActionDue) {
        this.caFlwActionDue = caFlwActionDue;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public Date getCaActionBy() {
        return caActionBy;
    }

    public void setCaActionBy(Date caActionBy) {
        this.caActionBy = caActionBy;
    }

    public Date getCaEffectivity() {
        return caEffectivity;
    }

    public void setCaEffectivity(Date caEffectivity) {
        this.caEffectivity = caEffectivity;
    }

    public String getCaEffectUnit() {
        return caEffectUnit;
    }

    public void setCaEffectUnit(String caEffectUnit) {
        this.caEffectUnit = caEffectUnit;
    }

    public BigDecimal getCaEffectQty() {
        return caEffectQty;
    }

    public void setCaEffectQty(BigDecimal caEffectQty) {
        this.caEffectQty = caEffectQty;
    }

    public String getCaBuyer() {
        return caBuyer;
    }

    public void setCaBuyer(String caBuyer) {
        this.caBuyer = caBuyer;
    }

    public String getCaCommodity() {
        return caCommodity;
    }

    public void setCaCommodity(String caCommodity) {
        this.caCommodity = caCommodity;
    }

    public String getCaContract() {
        return caContract;
    }

    public void setCaContract(String caContract) {
        this.caContract = caContract;
    }

    public String getCaProject() {
        return caProject;
    }

    public void setCaProject(String caProject) {
        this.caProject = caProject;
    }

    public String getCaPriority() {
        return caPriority;
    }

    public void setCaPriority(String caPriority) {
        this.caPriority = caPriority;
    }

    public String getCaRev() {
        return caRev;
    }

    public void setCaRev(String caRev) {
        this.caRev = caRev;
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public BigDecimal getCaQtyNc() {
        return caQtyNc;
    }

    public void setCaQtyNc(BigDecimal caQtyNc) {
        this.caQtyNc = caQtyNc;
    }

    public BigDecimal getCaLotQty() {
        return caLotQty;
    }

    public void setCaLotQty(BigDecimal caLotQty) {
        this.caLotQty = caLotQty;
    }
    
    public BigDecimal getCaQtyInsp() {
        return caQtyInsp;
    }

    public void setCaQtyInsp(BigDecimal caQtyInsp) {
        this.caQtyInsp = caQtyInsp;
    }
    
    public String getCaDrawNum() {
        return caDrawNum;
    }

    public void setCaDrawNum(String caDrawNum) {
        this.caDrawNum = caDrawNum;
    }
    
    public String getCaDrawRev() {
        return caDrawRev;
    }

    public void setCaDrawRev(String caDrawRev) {
        this.caDrawRev = caDrawRev;
    }

    public String getCaWhoResp() {
        return caWhoResp;
    }

    public void setCaWhoResp(String caWhoResp) {
        this.caWhoResp = caWhoResp;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getCaRecNum() {
        return caRecNum;
    }

    public void setCaRecNum(String caRecNum) {
        this.caRecNum = caRecNum;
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

    public String getCaSupplier() {
        return caSupplier;
    }

    public void setCaSupplier(String caSupplier) {
        this.caSupplier = caSupplier;
    }

    public String getCaSupPn() {
        return caSupPn;
    }

    public void setCaSupPn(String caSupPn) {
        this.caSupPn = caSupPn;
    }

    public String getCaPn() {
        return caPn;
    }

    public void setCaPn(String caPn) {
        this.caPn = caPn;
    }

    public String getCaInspector() {
        return caInspector;
    }

    public void setCaInspector(String caInspector) {
        this.caInspector = caInspector;
    }

    public Date getCaDateCreat() {
        return caDateCreat;
    }

    public void setCaDateCreat(Date caDateCreat) {
        this.caDateCreat = caDateCreat;
    }

    public String getCaLocation() {
        return caLocation;
    }

    public void setCaLocation(String caLocation) {
        this.caLocation = caLocation;
    }

    public BigDecimal getCaReinOh() {
        return caReinOh;
    }

    public void setCaReinOh(BigDecimal caReinOh) {
        this.caReinOh = caReinOh;
    }

    public BigDecimal getCaReinAcc() {
        return caReinAcc;
    }

    public void setCaReinAcc(BigDecimal caReinAcc) {
        this.caReinAcc = caReinAcc;
    }

    public BigDecimal getCaReinDiscr() {
        return caReinDiscr;
    }

    public void setCaReinDiscr(BigDecimal caReinDiscr) {
        this.caReinDiscr = caReinDiscr;
    }

    public String getCaFlwOk() {
        return caFlwOk;
    }

    public void setCaFlwOk(String caFlwOk) {
        this.caFlwOk = caFlwOk;
    }

    public Date getCaFlwDate() {
        return caFlwDate;
    }

    public void setCaFlwDate(Date caFlwDate) {
        this.caFlwDate = caFlwDate;
    }

    public String getCaFlwWho() {
        return caFlwWho;
    }

    public void setCaFlwWho(String caFlwWho) {
        this.caFlwWho = caFlwWho;
    }

    public Date getCaExtension() {
        return caExtension;
    }

    public void setCaExtension(Date caExtension) {
        this.caExtension = caExtension;
    }

    public String getCaFactoryCode() {
        return caFactoryCode;
    }

    public void setCaFactoryCode(String caFactoryCode) {
        this.caFactoryCode = caFactoryCode;
    }

    public String getCaPnRev() {
        return caPnRev;
    }

    public void setCaPnRev(String caPnRev) {
        this.caPnRev = caPnRev;
    }

    public String getCaProgramcode() {
        return caProgramcode;
    }

    public void setCaProgramcode(String caProgramcode) {
        this.caProgramcode = caProgramcode;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public Long getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(Long modLinkSn) {
        this.modLinkSn = modLinkSn;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
    
    public Long getCntCaCo() {
        return cntCaCo;
    }

    public void setCntCaCo(Long cntCaCo) {
        this.cntCaCo = cntCaCo;
    }

    public Long getCntDiscrep() {
        return cntDiscrep;
    }

    public void setCntDiscrep(Long cntDiscrep) {
        this.cntDiscrep = cntDiscrep;
    }

    public Long getCntClose() {
        return cntClose;
    }

    public void setCntClose(Long cntClose) {
        this.cntClose = cntClose;
    }

    public String getVoidComment() {
        return voidComment;
    }

    public void setVoidComment(String voidComment) {
        this.voidComment = voidComment;
    }

    public Long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(Long typeRev) {
        this.typeRev = typeRev;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(casn == null || casn == 0) {
            message = addMessage(message, "\nNCSN : ");
            message.append(casn);
        }
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        return message;
    }
}
