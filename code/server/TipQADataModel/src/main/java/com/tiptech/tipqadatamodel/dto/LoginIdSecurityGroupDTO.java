// LINT_TAG BAC1300D0E3B5CF2916671327FC84343D438DB587EDC80FFB5804B22E42915CD
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.util.Date;

public class LoginIdSecurityGroupDTO {
    private String whoModified;
    private Date dateModified;
    private String securityGroup;
    private String securityDesc;
    private String allowMaintainPublicGrids;
    private long acIdSecgrpRelPk;
    private String businessUnit;
    private String loginid;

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
        this.securityDesc = (StringHelper.removeSymbolsAndReplaceSpaceWithUnderScore((String)element[3]));
        this.allowMaintainPublicGrids = (String) element[4];
        BigDecimal bd = ((BigDecimal) element[5]);
        this.acIdSecgrpRelPk = bd.longValue();
        this.businessUnit= (String) element[6];
        this.loginid= (String) element[7];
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
    
}
