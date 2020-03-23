// LINT_TAG E2FB7C717D407A4D03791228193358D03D0EF41DF0BF8E1FD62DA2639555572F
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
}
