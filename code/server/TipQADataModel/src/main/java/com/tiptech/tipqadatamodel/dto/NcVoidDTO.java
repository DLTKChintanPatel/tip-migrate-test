// LINT_TAG 5CCE370BE6F53DCC1895642EC78800BCA59E36A1E0C773FEE3264A0D108650EE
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
public class NcVoidDTO extends RequestDTO {

    private Long ncsn;
    private String businessUnit;
    private String ncnumber;
    private String ncRev;
    private String ncStatus;
    private BigDecimal ncQtyNc;
    private String ncWhoResp;
    private String workOrder;
    private String ncRecNum;
    private String ncPo;
    private Long ncLn;
    private String ncSupplier;
    private String ncSupPn;
    private String ncPn;
    private String ncInspector;
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date ncDateCreat;
    private String ncLocation;
    private String ncFailChain;
    private String ncReferenceDoc;
    private Long cntLine;
    private Long cntCause;
    private Long cntDisp;
    private Long cntAppr;
    private Long cntClose;
    private String voidComment;
    private List<CustomDataDTO> additionalFields;
    private Long attachmentGrp;
    private String ncType;
    private Long ncTypeRev;

    public NcVoidDTO() {
    }

    public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcRev() {
        return ncRev;
    }

    public void setNcRev(String ncRev) {
        this.ncRev = ncRev;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public BigDecimal getNcQtyNc() {
        return ncQtyNc;
    }

    public void setNcQtyNc(BigDecimal ncQtyNc) {
        this.ncQtyNc = ncQtyNc;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getNcRecNum() {
        return ncRecNum;
    }

    public void setNcRecNum(String ncRecNum) {
        this.ncRecNum = ncRecNum;
    }

    public String getNcPo() {
        return ncPo;
    }

    public void setNcPo(String ncPo) {
        this.ncPo = ncPo;
    }

    public Long getNcLn() {
        return ncLn;
    }

    public void setNcLn(Long ncLn) {
        this.ncLn = ncLn;
    }

    public String getNcSupplier() {
        return ncSupplier;
    }

    public void setNcSupplier(String ncSupplier) {
        this.ncSupplier = ncSupplier;
    }

    public String getNcSupPn() {
        return ncSupPn;
    }

    public void setNcSupPn(String ncSupPn) {
        this.ncSupPn = ncSupPn;
    }

    public String getNcPn() {
        return ncPn;
    }

    public void setNcPn(String ncPn) {
        this.ncPn = ncPn;
    }

    public String getNcInspector() {
        return ncInspector;
    }

    public void setNcInspector(String ncInspector) {
        this.ncInspector = ncInspector;
    }

    public Date getNcDateCreat() {
        return ncDateCreat;
    }

    public void setNcDateCreat(Date ncDateCreat) {
        this.ncDateCreat = ncDateCreat;
    }

    public String getNcLocation() {
        return ncLocation;
    }

    public void setNcLocation(String ncLocation) {
        this.ncLocation = ncLocation;
    }

    public String getNcFailChain() {
        return ncFailChain;
    }

    public void setNcFailChain(String ncFailChain) {
        this.ncFailChain = ncFailChain;
    }

    public String getNcReferenceDoc() {
        return ncReferenceDoc;
    }

    public void setNcReferenceDoc(String ncReferenceDoc) {
        this.ncReferenceDoc = ncReferenceDoc;
    }

    public Long getCntLine() {
        return cntLine;
    }

    public void setCntLine(Long cntLine) {
        this.cntLine = cntLine;
    }

    public Long getCntCause() {
        return cntCause;
    }

    public void setCntCause(Long cntCause) {
        this.cntCause = cntCause;
    }

    public Long getCntDisp() {
        return cntDisp;
    }

    public void setCntDisp(Long cntDisp) {
        this.cntDisp = cntDisp;
    }

    public Long getCntAppr() {
        return cntAppr;
    }

    public void setCntAppr(Long cntAppr) {
        this.cntAppr = cntAppr;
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

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public Long getNcTypeRev() {
        return ncTypeRev;
    }

    public void setNcTypeRev(Long ncTypeRev) {
        this.ncTypeRev = ncTypeRev;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(ncsn == null || ncsn == 0) {
            message = addMessage(message, "\nNCSN : ");
            message.append(ncsn);
        }
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        return message;
    }
}
