// LINT_TAG 8350EBCD8B86EF96EDDE9BF9690055E4DAC4257CBC0B5BF37962C020E8073E7C
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.CmApprovals;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import org.springframework.beans.BeanUtils;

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

    public CmTypeApprGroupRelDTO(CmApprovals cmApprovals, String groupDesc) {
        BeanUtils.copyProperties(cmApprovals, this);
        this.groupDesc = groupDesc;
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
