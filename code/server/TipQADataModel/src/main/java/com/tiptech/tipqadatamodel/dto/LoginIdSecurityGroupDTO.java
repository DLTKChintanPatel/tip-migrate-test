// LINT_TAG 9A2BE5AD06EF7CC9EB702CC4B3C0FCBD93F5A741662C93DDC9315223EA5D22C2
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.math.BigDecimal;
import java.util.Date;

public class LoginIdSecurityGroupDTO {
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String securityGroup;
    private String securityDesc;
    private String allowMaintainPublicGrids;
    private long acIdSecgrpRelPk;
    private String businessUnit;
    private String loginid;
    private long acSecGrpPk;
    private String primarySecGroup;

    public long getAcIdSecgrpRelPk() {
        return acIdSecgrpRelPk;
    }

    public void setAcIdSecgrpRelPk(long acIdSecgrpRelPk) {
        this.acIdSecgrpRelPk = acIdSecgrpRelPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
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

    public String getAllowMaintainPublicGrids() {
        return allowMaintainPublicGrids;
    }

    public void setAllowMaintainPublicGrids(String allowMaintainPublicGrids) {
        this.allowMaintainPublicGrids = allowMaintainPublicGrids;
    }

    public LoginIdSecurityGroupDTO() {
    }
    
    public LoginIdSecurityGroupDTO(Object[] element) {
        this.whoModified = (String) element[0];
        this.dateModified = (Date) element[1];
        this.securityGroup = (String) element[2];
        this.securityDesc = (String) element[3];
        this.allowMaintainPublicGrids = (String) element[4];
        BigDecimal bd = ((BigDecimal) element[5]);
        this.acIdSecgrpRelPk = bd.longValue();
        this.businessUnit= (String) element[6];
        this.loginid= (String) element[7];
        this.acSecGrpPk = ((BigDecimal) element[8]).longValue();
        this.primarySecGroup = (String) element[9];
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

    public long getAcIdSecGrpPk() {
        return acSecGrpPk;
    }

    public void setAcIdSecGrpPk(long acSecGrpPk) {
        this.acSecGrpPk = acSecGrpPk;
    }

    public String getPrimarySecGroup() {
        return primarySecGroup;
    }

    public void setPrimarySecGroup(String primarySecGroup) {
        this.primarySecGroup = primarySecGroup;
    }
}
