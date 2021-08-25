// LINT_TAG 81C165BFECC5482719401136E22C904A5350D0CE6DD3372F4CA73F3B78CB23DC
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class CmTypeHist extends DomainBase {
    private long cmTypeHistPk;
    private long cmTypePk;
    private long typeRev;
    private Long typeOrder;
    private Long defaultDateDue;
    private String type;
    private String typeDesc;
    private String cmStyle;
    private String autoAssignAuthorWcl;
    private String autoAssignAuthorWa;
    private String activateParallelEmails;
    private String restrictTaskCompletion;
    private String editTaskPlanDateComplete;
    private String loginApprWpAssignee;
    private String loginApprWpCcEmail;
    private String loginApprWpPriInterCont;
    private String loginApprWclAssignee;
    private String loginApprWclCcEmail;
    private String loginApprWclPriInterCont;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateModified;

    // TODO: more fields are yet to be added


    public CmTypeHist() {
    }

    public long getCmTypeHistPk() {
        return cmTypeHistPk;
    }

    public void setCmTypeHistPk(long cmTypeHistPk) {
        this.cmTypeHistPk = cmTypeHistPk;
    }

    public long getCmTypePk() {
        return cmTypePk;
    }

    public void setCmTypePk(long cmTypePk) {
        this.cmTypePk = cmTypePk;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public Long getTypeOrder() {
        return typeOrder;
    }

    public void setTypeOrder(Long typeOrder) {
        this.typeOrder = typeOrder;
    }

    public Long getDefaultDateDue() {
        return defaultDateDue;
    }

    public void setDefaultDateDue(Long defaultDateDue) {
        this.defaultDateDue = defaultDateDue;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getTypeDesc() {
        return typeDesc;
    }

    public void setTypeDesc(String typeDesc) {
        this.typeDesc = typeDesc;
    }

    public String getCmStyle() {
        return cmStyle;
    }

    public void setCmStyle(String cmStyle) {
        this.cmStyle = cmStyle;
    }

    public String getAutoAssignAuthorWcl() {
        return autoAssignAuthorWcl;
    }

    public void setAutoAssignAuthorWcl(String autoAssignAuthorWcl) {
        this.autoAssignAuthorWcl = autoAssignAuthorWcl;
    }

    public String getAutoAssignAuthorWa() {
        return autoAssignAuthorWa;
    }

    public void setAutoAssignAuthorWa(String autoAssignAuthorWa) {
        this.autoAssignAuthorWa = autoAssignAuthorWa;
    }

    public String getActivateParallelEmails() {
        return activateParallelEmails;
    }

    public void setActivateParallelEmails(String activateParallelEmails) {
        this.activateParallelEmails = activateParallelEmails;
    }

    public String getEditTaskPlanDateComplete() {
        return editTaskPlanDateComplete;
    }

    public String getRestrictTaskCompletion() {
        return restrictTaskCompletion;
    }

    public void setRestrictTaskCompletion(String restrictTaskCompletion) {
        this.restrictTaskCompletion = restrictTaskCompletion;
    }

    public void setEditTaskPlanDateComplete(String editTaskPlanDateComplete) {
        this.editTaskPlanDateComplete = editTaskPlanDateComplete;
    }

    public String getLoginApprWpAssignee() {
        return loginApprWpAssignee;
    }

    public void setLoginApprWpAssignee(String loginApprWpAssignee) {
        this.loginApprWpAssignee = loginApprWpAssignee;
    }

    public String getLoginApprWpCcEmail() {
        return loginApprWpCcEmail;
    }

    public void setLoginApprWpCcEmail(String loginApprWpCcEmail) {
        this.loginApprWpCcEmail = loginApprWpCcEmail;
    }

    public String getLoginApprWpPriInterCont() {
        return loginApprWpPriInterCont;
    }

    public void setLoginApprWpPriInterCont(String loginApprWpPriInterCont) {
        this.loginApprWpPriInterCont = loginApprWpPriInterCont;
    }

    public String getLoginApprWclAssignee() {
        return loginApprWclAssignee;
    }

    public void setLoginApprWclAssignee(String loginApprWclAssignee) {
        this.loginApprWclAssignee = loginApprWclAssignee;
    }

    public String getLoginApprWclCcEmail() {
        return loginApprWclCcEmail;
    }

    public void setLoginApprWclCcEmail(String loginApprWclCcEmail) {
        this.loginApprWclCcEmail = loginApprWclCcEmail;
    }

    public String getLoginApprWclPriInterCont() {
        return loginApprWclPriInterCont;
    }

    public void setLoginApprWclPriInterCont(String loginApprWclPriInterCont) {
        this.loginApprWclPriInterCont = loginApprWclPriInterCont;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
}
