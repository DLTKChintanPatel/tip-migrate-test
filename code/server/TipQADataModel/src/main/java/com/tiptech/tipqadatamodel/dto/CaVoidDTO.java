// LINT_TAG 758A0D30754BF0CB95D11205B02E3494F42AB09DB70DA5A005FCE06B0D48F8C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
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
    private String caRev;
    private String caStatus;
    private BigDecimal caQtyNc;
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
    private String caLocation;
    private Long cntCaCo;
    private Long cntDiscrep;
    private Long cntClose;
    private String voidComment;
    private List<CustomDataDTO> additionalFields;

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

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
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
