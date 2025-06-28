// LINT_TAG 92F11D348ADC46115D5E269E08A94C84DE1C4625D552A0CD54FDC0D5E6975666
package com.tiptech.tipqadatamodel.dto;
// Generated Oct 27, 2015 7:59:27 AM by Hibernate Tools 4.3.1


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.CaApprovals;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import org.springframework.beans.BeanUtils;

import java.util.Date;

public class CaTypeApprGroupRelDTO {

    private long caApprovalsPk;
    private String caType;
    private String groupId;
    private String groupDesc;
    private Long asmntOrder;
    private String businessUnit;
    private String origBusinessUnit;
    private String locateCode;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;

    public CaTypeApprGroupRelDTO() {}

    public CaTypeApprGroupRelDTO(CaApprovals caApprovals, String groupDesc) {
        BeanUtils.copyProperties(caApprovals, this);
        this.groupDesc = groupDesc;
    }
   
    public long getCaApprovalsPk() {
        return this.caApprovalsPk;
    }
    
    public void setCaApprovalsPk(long caApprovalsPk) {
        this.caApprovalsPk = caApprovalsPk;
    }
    public String getCaType() {
        return this.caType;
    }
    
    public void setCaType(String caType) {
        this.caType = caType;
    }
    public String getGroupId() {
        return this.groupId;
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
        return this.asmntOrder;
    }
    
    public void setAsmntOrder(Long asmntOrder) {
        this.asmntOrder = asmntOrder;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public String getOrigBusinessUnit() {
        return this.origBusinessUnit;
    }
    
    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
    public String getLocateCode() {
        return this.locateCode;
    }
    
    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }
    public Date getDateModified() {
        return this.dateModified;
    }
    
    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
    public String getWhoModified() {
        return this.whoModified;
    }
    
    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    @Override
    public String toString() {
        return "CaTypeApprGroupRelDTO{" + "caApprovalsPk=" + caApprovalsPk + ", caType=" + caType + ", groupId=" + groupId + ", groupDesc=" + groupDesc + ", asmntOrder=" + asmntOrder + ", businessUnit=" + businessUnit + ", origBusinessUnit=" + origBusinessUnit + ", locateCode=" + locateCode + ", dateModified=" + dateModified + ", whoModified=" + whoModified + '}';
    }

  


}


