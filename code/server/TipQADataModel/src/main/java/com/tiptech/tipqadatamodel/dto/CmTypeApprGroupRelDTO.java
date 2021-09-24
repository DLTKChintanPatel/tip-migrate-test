// LINT_TAG 1934E3E452A7F52BAE5E36FE53F474B2CE223642515A082ECE3FEFD364846FDF
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class CmTypeApprGroupRelDTO {
    private long cmApprovalsPk;
    private String cmType;
    private String groupId;
    private String groupDesc;
    private Long asmntOrder;
    private String businessUnit;
    private String origBusinessUnit;
    private String locateCode;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String whoModified;

    public CmTypeApprGroupRelDTO() {

    }

    public CmTypeApprGroupRelDTO(Object[] element) {
        int i = 0;
        this.cmType = (String) element[i++];
        this.groupId = (String) element[i++];
        this.groupDesc = (String) element[i++];
        this.asmntOrder = (element[i] != null) ? ((BigDecimal) element[i] ).longValue() : null;
        i++;
        this.businessUnit = (String) element[i++];
        this.origBusinessUnit = (String)element[i++];
        this.locateCode = (String) element[i++];
        this.dateModified = (Date) element[i++];
        this.whoModified = (String) element[i++];
        this.cmApprovalsPk = (element[i] != null) ? ((BigDecimal) element[i]).longValue() : 0;
    }

    public long getCmApprovalsPk() {
        return cmApprovalsPk;
    }

    public void setCmApprovalsPk(long cmApprovalsPk) {
        this.cmApprovalsPk = cmApprovalsPk;
    }

    public String getCmType() {
        return cmType;
    }

    public void setCmType(String cmType) {
        this.cmType = cmType;
    }

    public String getGroupId() {
        return groupId;
    }

    public void setGroupId(String groupId) {
        this.groupId = groupId;
    }

    public String getGroupDesc() {
        return groupDesc;
    }

    public void setGroupDesc(String groupDesc) {
        this.groupDesc = groupDesc;
    }

    public Long getAsmntOrder() {
        return asmntOrder;
    }

    public void setAsmntOrder(Long asmntOrder) {
        this.asmntOrder = asmntOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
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
