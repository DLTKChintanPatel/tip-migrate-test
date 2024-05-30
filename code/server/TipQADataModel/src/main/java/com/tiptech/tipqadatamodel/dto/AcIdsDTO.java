// LINT_TAG 727A3AF6BD50377326B94A61471BB8D79CE805FA9DB44AC11BE472B0E52DB4E8
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class AcIdsDTO {
    private long acIdsPk;
    private String loginid;
    private String dfltBusinessUnit;
    private String firstname;
    private String lastname;
    private String email;
    private String chgPwNextLogin;
    private String inspStampId;
    private String showStatus;
    private String receiveAmEmail;
    private String receiveCaEmail;
    private String receiveNcEmail;
    private Long commentsMtsn;
    private String RStatus;
    private String phone;
    private long failedLogins;
    private String receiveChEmail;
    private String loginidAlias;
    private String receiveTmEmail;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date lastLoggedInDate;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private long revision;
    private String isTextRevised;
    private String passwordChged;
    private String personnelId;
    private String phoneExtension;
    private String firstInitial;
    private String partBuyer;
    private String partPlanner;
    private String receiveDmEmail;
    private String receiveSprEmail;
    private String receiveRiEmail;
    private String receiveGtEmail;
    private String partEngineer;
    private String mobilePhone;
    private long attachmentGrpSignature;
    private String primarySecGroup;
    private String receiveFmeEmail;
    private String receiveRskEmail;
    private String receiveCmEmail;
    private String receiveApqEmail;
    private String receiveSfeEmail;
    private String systemAdministrator;
    private String authentificationMethod;
    
    //Properties not in AcIds domain
    private String acIdsCommentText;
    private boolean acIdsCommentTextUpdated;
    //Properties not in AcIds domain

    public void setAcIdsPk(long acIdsPk) {
        this.acIdsPk = acIdsPk;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public void setDfltBusinessUnit(String dfltBusinessUnit) {
        this.dfltBusinessUnit = dfltBusinessUnit;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setChgPwNextLogin(String chgPwNextLogin) {
        this.chgPwNextLogin = chgPwNextLogin;
    }

    public void setInspStampId(String inspStampId) {
        this.inspStampId = inspStampId;
    }

    public void setShowStatus(String showStatus) {
        this.showStatus = showStatus;
    }

    public void setReceiveAmEmail(String receiveAmEmail) {
        this.receiveAmEmail = receiveAmEmail;
    }

    public void setReceiveCaEmail(String receiveCaEmail) {
        this.receiveCaEmail = receiveCaEmail;
    }

    public void setReceiveNcEmail(String receiveNcEmail) {
        this.receiveNcEmail = receiveNcEmail;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public void setFailedLogins(long failedLogins) {
        this.failedLogins = failedLogins;
    }

    public void setReceiveChEmail(String receiveChEmail) {
        this.receiveChEmail = receiveChEmail;
    }

    public void setLoginidAlias(String loginidAlias) {
        this.loginidAlias = loginidAlias;
    }

    public void setReceiveTmEmail(String receiveTmEmail) {
        this.receiveTmEmail = receiveTmEmail;
    }

    public void setLastLoggedInDate(Date lastLoggedInDate) {
        this.lastLoggedInDate = lastLoggedInDate;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public void setPasswordChged(String passwordChged) {
        this.passwordChged = passwordChged;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public void setPhoneExtension(String phoneExtension) {
        this.phoneExtension = phoneExtension;
    }

    public void setFirstInitial(String firstInitial) {
        this.firstInitial = firstInitial;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public void setReceiveDmEmail(String receiveDmEmail) {
        this.receiveDmEmail = receiveDmEmail;
    }

    public void setReceiveSprEmail(String receiveSprEmail) {
        this.receiveSprEmail = receiveSprEmail;
    }

    public void setReceiveRiEmail(String receiveRiEmail) {
        this.receiveRiEmail = receiveRiEmail;
    }

    public void setReceiveGtEmail(String receiveGtEmail) {
        this.receiveGtEmail = receiveGtEmail;
    }

    public void setPartEngineer(String partEngineer) {
        this.partEngineer = partEngineer;
    }

    public void setMobilePhone(String mobilePhone) {
        this.mobilePhone = mobilePhone;
    }

    public void setAttachmentGrpSignature(long attachmentGrpSignature) {
        this.attachmentGrpSignature = attachmentGrpSignature;
    }

    public void setAcIdsCommentText(String acIdsCommentText) {
        this.acIdsCommentText = acIdsCommentText;
    }

    public void setAcIdsCommentTextUpdated(boolean acIdsCommentTextUpdated) {
        this.acIdsCommentTextUpdated = acIdsCommentTextUpdated;
    }

    public long getAcIdsPk() {
        return acIdsPk;
    }

    public String getLoginid() {
        return loginid;
    }

    public String getDfltBusinessUnit() {
        return dfltBusinessUnit;
    }

    public String getFirstname() {
        return firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public String getEmail() {
        return email;
    }

    public String getChgPwNextLogin() {
        return chgPwNextLogin;
    }

    public String getInspStampId() {
        return inspStampId;
    }

    public String getShowStatus() {
        return showStatus;
    }

    public String getReceiveAmEmail() {
        return receiveAmEmail;
    }

    public String getReceiveCaEmail() {
        return receiveCaEmail;
    }

    public String getReceiveNcEmail() {
        return receiveNcEmail;
    }

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public String getRStatus() {
        return RStatus;
    }

    public String getPhone() {
        return phone;
    }

    public long getFailedLogins() {
        return failedLogins;
    }

    public String getReceiveChEmail() {
        return receiveChEmail;
    }

    public String getLoginidAlias() {
        return loginidAlias;
    }

    public String getReceiveTmEmail() {
        return receiveTmEmail;
    }

    public Date getLastLoggedInDate() {
        return lastLoggedInDate;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public long getRevision() {
        return revision;
    }

    public String getIsTextRevised() {
        return isTextRevised;
    }

    public String getPasswordChged() {
        return passwordChged;
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public String getPhoneExtension() {
        return phoneExtension;
    }

    public String getFirstInitial() {
        return firstInitial;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public String getReceiveDmEmail() {
        return receiveDmEmail;
    }

    public String getReceiveSprEmail() {
        return receiveSprEmail;
    }

    public String getReceiveRiEmail() {
        return receiveRiEmail;
    }

    public String getReceiveGtEmail() {
        return receiveGtEmail;
    }

    public String getPartEngineer() {
        return partEngineer;
    }

    public String getMobilePhone() {
        return mobilePhone;
    }

    public long getAttachmentGrpSignature() {
        return attachmentGrpSignature;
    }

    public String getAcIdsCommentText() {
        return acIdsCommentText;
    }

    public boolean isAcIdsCommentTextUpdated() {
        return acIdsCommentTextUpdated;
    }

    public String getPrimarySecGroup() {
        return primarySecGroup;
    }

    public void setPrimarySecGroup(String primarySecGroup) {
        this.primarySecGroup = primarySecGroup;
    }

    public String getReceiveFmeEmail() {
        return receiveFmeEmail;
    }

    public void setReceiveFmeEmail(String receiveFmeEmail) {
        this.receiveFmeEmail = receiveFmeEmail;
    }

    public String getReceiveRskEmail() {
        return receiveRskEmail;
    }

    public void setReceiveRskEmail(String receiveRskEmail) {
        this.receiveRskEmail = receiveRskEmail;
    }

    public String getReceiveCmEmail() {
        return receiveCmEmail;
    }

    public void setReceiveCmEmail(String receiveCmEmail) {
        this.receiveCmEmail = receiveCmEmail;
    }

    public String getReceiveApqEmail() {
        return receiveApqEmail;
    }

    public void setReceiveApqEmail(String receiveApqEmail) {
        this.receiveApqEmail = receiveApqEmail;
    }

    public String getReceiveSfeEmail() {
        return receiveSfeEmail;
    }

    public void setReceiveSfeEmail(String receiveSfeEmail) {
        this.receiveSfeEmail = receiveSfeEmail;
    }

    public String getSystemAdministrator() {
        return systemAdministrator;
    }

    public void setSystemAdministrator(String systemAdministrator) {
        this.systemAdministrator = systemAdministrator;
    }

    public String getAuthentificationMethod() {
        return authentificationMethod;
    }

    public void setAuthentificationMethod(String authentificationMethod) {
        this.authentificationMethod = authentificationMethod;
    }
}
