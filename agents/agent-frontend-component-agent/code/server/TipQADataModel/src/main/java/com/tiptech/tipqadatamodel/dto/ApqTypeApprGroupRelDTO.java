// LINT_TAG 5EE23E2CC6F0715BEDA0B6EAE031B6E7B7B87A260C91BE7A4E4514999F1D7C4D
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.ApqApprovals;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import org.springframework.beans.BeanUtils;

import java.math.BigDecimal;
import java.util.Date;

public class ApqTypeApprGroupRelDTO {
    private long apqApprovalsPk;
    private String apqType;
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

    public ApqTypeApprGroupRelDTO() {

    }

    public ApqTypeApprGroupRelDTO(Object[] element) {
        int i = 0;
        this.apqType = (String) element[i++];
        this.groupId = (String) element[i++];
        this.groupDesc = (String) element[i++];
        this.asmntOrder = (element[i] != null) ? ((BigDecimal) element[i] ).longValue() : null;
        i++;
        this.businessUnit = (String) element[i++];
        this.origBusinessUnit = (String)element[i++];
        this.locateCode = (String) element[i++];
        this.dateModified = (Date) element[i++];
        this.whoModified = (String) element[i++];
        this.apqApprovalsPk = (element[i] != null) ? ((BigDecimal) element[i]).longValue() : 0;
    }

    public ApqTypeApprGroupRelDTO(ApqApprovals apqApprovals, String groupDesc) {
        BeanUtils.copyProperties(apqApprovals, this);
        this.groupDesc = groupDesc;
    }

    public long getApqApprovalsPk() {
        return apqApprovalsPk;
    }

    public void setApqApprovalsPk(long apqApprovalsPk) {
        this.apqApprovalsPk = apqApprovalsPk;
    }

    public String getApqType() {
        return apqType;
    }

    public void setApqType(String apqType) {
        this.apqType = apqType;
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
