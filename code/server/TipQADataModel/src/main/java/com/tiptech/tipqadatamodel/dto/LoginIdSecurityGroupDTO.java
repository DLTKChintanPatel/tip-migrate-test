// LINT_TAG E58E7CCF92A4F3F28CCFF5AC182DABB637851D11546C9EADAAFAD1CEEA9B5725
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Date;

public class LoginIdSecurityGroupDTO {
    private String revisedBy;
    private Date dateRevised;
    private String securityGroup;
    private String securityDesc;
    private String managePublicGridSettings;

    public LoginIdSecurityGroupDTO() {
    }
    
    public LoginIdSecurityGroupDTO(Object[] element) {
        this.revisedBy = (String) element[0];
        this.dateRevised = (Date) element[1];
        this.securityGroup = (String) element[2];
        this.securityDesc = (StringHelper.removeSymbolsAndReplaceSpaceWithUnderScore((String)element[3]));
        this.managePublicGridSettings = (String) element[4];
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
    
}
