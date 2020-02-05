// LINT_TAG C80B5CA8730AB0EF275BC2701DEB07F54D2688CB2024CE31543DDAC86AEE26C
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Date;

public class SecurityGroupAuditTrailDTO {
    private String revisedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateRevised;
    private String securityGroup;
    private String securityDesc;
    private String managePublicGridSettings;
    private String recordStatus;

    public SecurityGroupAuditTrailDTO(Object[] element) {
        this.revisedBy = (String) element[0];
        this.dateRevised = (Date) element[1];
        this.securityGroup = (String) element[2];
        this.securityDesc = (StringHelper.removeSymbolsAndReplaceSpaceWithUnderScore((String)element[3]));
        this.managePublicGridSettings = (String) element[4];
        this.recordStatus = (String) element[5];
    }
    
    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getSecurityDesc() {
        return securityDesc;
    }

    public void setSecurityDesc(String securityDesc) {
        this.securityDesc = securityDesc;
    }

    public String getManagePublicGridSettings() {
        return managePublicGridSettings;
    }

    public void setManagePublicGridSettings(String managePublicGridSettings) {
        this.managePublicGridSettings = managePublicGridSettings;
    }

    public String getRecordStatus() {
        return recordStatus;
    }

    public void setRecordStatus(String recordStatus) {
        this.recordStatus = recordStatus;
    }
    
}
