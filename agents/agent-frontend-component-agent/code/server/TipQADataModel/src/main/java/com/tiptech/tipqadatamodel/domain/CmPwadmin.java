// LINT_TAG 7057C287B43898BD5B59E53C86B6468DCECB8F56958130F92FF5FEB51C51A42D
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.interfaces.Pwadmin;

public class CmPwadmin extends DomainBase implements Pwadmin {
    private long cmPwadminPk;
    private String securityGroup;
    private String businessUnit;
    private String modSpecificMotd;
    private String allowDocumentCreation;
    private String allowCaDocumentCreation;
    private String allowApprGroupAdd;
    private String apprOverride;
    private String alwReassign;
    private String alwReverseRevisionOther;
    private String alwReverseRevisionClose;
    private String allowProcNew;
    private String allowProcWp;
    private String allowProcWcl;
    private String allowSubscribeOwnLogin;
    private String allowSubscribeAllLogin;

    public void update(long cmPwadminPk, String securityGroup, String businessUnit, String modSpecificMotd, String allowDocumentCreation, String allowCaDocumentCreation, String allowApprGroupAdd, String apprOverride, String alwReassign, String alwReverseRevisionOther, String alwReverseRevisionClose, String allowProcNew, String allowProcWp, String allowProcWcl, String allowSubscribeOwnLogin, String allowSubscribeAllLogin) {
        this.cmPwadminPk = cmPwadminPk;
        this.securityGroup = securityGroup;
        this.businessUnit = businessUnit;
        this.modSpecificMotd = modSpecificMotd;
        this.allowDocumentCreation = allowDocumentCreation;
        this.allowCaDocumentCreation = allowCaDocumentCreation;
        this.allowApprGroupAdd = allowApprGroupAdd;
        this.apprOverride = apprOverride;
        this.alwReassign = alwReassign;
        this.alwReverseRevisionOther = alwReverseRevisionOther;
        this.alwReverseRevisionClose = alwReverseRevisionClose;
        this.allowProcNew = allowProcNew;
        this.allowProcWp = allowProcWp;
        this.allowProcWcl = allowProcWcl;
        this.allowSubscribeOwnLogin = allowSubscribeOwnLogin;
        this.allowSubscribeAllLogin = allowSubscribeAllLogin;
    }

    public long getCmPwadminPk() {
        return cmPwadminPk;
    }

    public void setCmPwadminPk(long cmPwadminPk) {
        this.cmPwadminPk = cmPwadminPk;
    }

    @Override
    public String getSecurityGroup() {
        return securityGroup;
    }

    @Override
    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getModSpecificMotd() {
        return modSpecificMotd;
    }

    public void setModSpecificMotd(String modSpecificMotd) {
        this.modSpecificMotd = modSpecificMotd;
    }

    public String getAllowDocumentCreation() {
        return allowDocumentCreation;
    }

    public void setAllowDocumentCreation(String allowDocumentCreation) {
        this.allowDocumentCreation = allowDocumentCreation;
    }

    public String getAllowCaDocumentCreation() {
        return allowCaDocumentCreation;
    }

    public void setAllowCaDocumentCreation(String allowCaDocumentCreation) {
        this.allowCaDocumentCreation = allowCaDocumentCreation;
    }

    public String getAllowApprGroupAdd() {
        return allowApprGroupAdd;
    }

    public void setAllowApprGroupAdd(String allowApprGroupAdd) {
        this.allowApprGroupAdd = allowApprGroupAdd;
    }

    public String getApprOverride() {
        return apprOverride;
    }

    public void setApprOverride(String apprOverride) {
        this.apprOverride = apprOverride;
    }

    public String getAlwReassign() {
        return alwReassign;
    }

    public void setAlwReassign(String alwReassign) {
        this.alwReassign = alwReassign;
    }

    public String getAlwReverseRevisionOther() {
        return alwReverseRevisionOther;
    }

    public void setAlwReverseRevisionOther(String alwReverseRevisionOther) {
        this.alwReverseRevisionOther = alwReverseRevisionOther;
    }

    public String getAlwReverseRevisionClose() {
        return alwReverseRevisionClose;
    }

    public void setAlwReverseRevisionClose(String alwReverseRevisionClose) {
        this.alwReverseRevisionClose = alwReverseRevisionClose;
    }

    public String getAllowProcNew() {
        return allowProcNew;
    }

    public void setAllowProcNew(String allowProcNew) {
        this.allowProcNew = allowProcNew;
    }

    public String getAllowProcWp() {
        return allowProcWp;
    }

    public void setAllowProcWp(String allowProcWp) {
        this.allowProcWp = allowProcWp;
    }

    public String getAllowProcWcl() {
        return allowProcWcl;
    }

    public void setAllowProcWcl(String allowProcWcl) {
        this.allowProcWcl = allowProcWcl;
    }

    public String getAllowSubscribeOwnLogin() {
        return allowSubscribeOwnLogin;
    }

    public void setAllowSubscribeOwnLogin(String allowSubscribeOwnLogin) {
        this.allowSubscribeOwnLogin = allowSubscribeOwnLogin;
    }

    public String getAllowSubscribeAllLogin() {
        return allowSubscribeAllLogin;
    }

    public void setAllowSubscribeAllLogin(String allowSubscribeAllLogin) {
        this.allowSubscribeAllLogin = allowSubscribeAllLogin;
    }

    public String getParentRecordBusinessUnitKey() {
        return securityGroup + "-" + businessUnit;
    }
}
