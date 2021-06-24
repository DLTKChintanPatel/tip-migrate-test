// LINT_TAG B774ECEED4CBE29C4D996105283D7A2A2752ADD6E49616007209CF7AD459CC2C
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class RskTypeApprGroupRelDTO {
    private long rskApprovalsPk;
    private String rskType;
    private String groupId;
    private String groupDesc;
    private Long asmntOrder;
    private String businessUnit;
    private String origBusinessUnit;
    private String locateCode;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String whoModified;

    public RskTypeApprGroupRelDTO() {

    }

    public RskTypeApprGroupRelDTO(Object[] element) {
        int i = 0;
        this.rskType = (String) element[i++];
        this.groupId = (String) element[i++];
        this.groupDesc = (String) element[i++];
        this.asmntOrder = (element[i] != null) ? ((BigDecimal) element[i] ).longValue() : null;
        i++;
        this.businessUnit = (String) element[i++];
        this.origBusinessUnit = (String)element[i++];
        this.locateCode = (String) element[i++];
        this.dateModified = (Date) element[i++];
        this.whoModified = (String) element[i++];
        this.rskApprovalsPk = (element[i] != null) ? ((BigDecimal) element[i]).longValue() : 0;
    }

    public long getRskApprovalsPk() {
        return rskApprovalsPk;
    }

    public void setRskApprovalsPk(long rskApprovalsPk) {
        this.rskApprovalsPk = rskApprovalsPk;
    }

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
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
