// LINT_TAG A27B3D90F199832DA7725FCBF3C3428F42D545B16390C9C861804A7EA8E35B55
package com.tiptech.tipqadatamodel.domain;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.tiptech.tipqadatamodel.util.StringHelper;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.sql.Clob;
import java.util.Date;

public class StgPersonnel extends StgMasterBase {

    private long stgPersonnelPk;
    private long stgPersonnelId;
    private String tmAcRecord;
    private String personnelId;
    private String loginid;
    private String loginidAlias;
    private String firstname;
    private String middleInitial;
    private String lastname;
    private String phone;
    private String phoneExtension; //Badri
    private String email;
    private String personnelType;
    private String personnelClass;
    private Date dateHired;
    private Date dateAssigned;
    private String inspStampId;
    private String workCenter;
    private String validDl;
    private String devPlanCreated;
    private String dfltBusinessUnit;
    private String showStatus;
    private String receiveAmEmail;
    private String receiveCaEmail;
    private String receiveChEmail;
    private String receiveDmEmail;
    private String receiveNcEmail;
    private String receiveTmEmail;
    private String receiveSprEmail;
    private String receiveRiEmail;
    private String receiveGtEmail;
    private String partBuyer;       //Badri Not supported by SAP
    private String partPlanner;     //Badri Not supported by SAP
    private Date dateAssessed;
    private Date nextAssessmentDate;
    private String receiveFmeEmail;
    private String receiveRskEmail;
    private String receiveCmEmail;
    private String receiveApqEmail;
    private String receiveSfeEmail;
    private String approvalGroup;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "SECURITY_GROUPS", columnDefinition = "CLOB", nullable = true)
    private Clob securityGroupsClob;
    //non-db field
    private String securityGroups;
    private String distinguishedName;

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

    public StgPersonnel() {
    }

    public StgPersonnel(long stgPersonnelPk, long stgPersonnelId, String tmAcRecord, String personnelId, String loginid, String loginidAlias, String firstname, String middleInitial, String lastname, String phone, String phoneExtension, String email, String personnelType, String personnelClass, Date dateHired, Date dateAssigned, String inspStampId, String workCenter, String validDl, String devPlanCreated, String dfltBusinessUnit, String showStatus) {
        this.stgPersonnelPk = stgPersonnelPk;
        this.stgPersonnelId = stgPersonnelId;
        this.tmAcRecord = tmAcRecord;
        this.personnelId = personnelId;
        this.loginid = loginid;
        this.loginidAlias = loginidAlias;
        this.firstname = firstname;
        this.middleInitial = middleInitial;
        this.lastname = lastname;
        this.phone = phone;
        this.phoneExtension = phoneExtension;
        this.email = email;
        this.personnelType = personnelType;
        this.personnelClass = personnelClass;
        this.dateHired = dateHired;
        this.dateAssigned = dateAssigned;
        this.inspStampId = inspStampId;
        this.workCenter = workCenter;
        this.validDl = validDl;
        this.devPlanCreated = devPlanCreated;
        this.dfltBusinessUnit = dfltBusinessUnit;
        this.showStatus = showStatus;
    }

    public void setStgPersonnelPk(long stgPersonnelPk) {
        this.stgPersonnelPk = stgPersonnelPk;
    }

    public void setStgPersonnelId(long stgPersonnelId) {
        this.stgPersonnelId = stgPersonnelId;
    }

    public void setTmAcRecord(String tmAcRecord) {
        this.tmAcRecord = tmAcRecord;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public void setLoginidAlias(String loginidAlias) {
        this.loginidAlias = loginidAlias;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public void setMiddleInitial(String middleInitial) {
        this.middleInitial = middleInitial;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public void setPhoneExtension(String phoneExtension) {
        this.phoneExtension = phoneExtension;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setPersonnelType(String personnelType) {
        this.personnelType = personnelType;
    }

    public void setPersonnelClass(String personnelClass) {
        this.personnelClass = personnelClass;
    }

    public void setDateHired(Date dateHired) {
        this.dateHired = dateHired;
    }

    public void setDateAssigned(Date dateAssigned) {
        this.dateAssigned = dateAssigned;
    }

    public void setInspStampId(String inspStampId) {
        this.inspStampId = inspStampId;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public void setValidDl(String validDl) {
        this.validDl = validDl;
    }

    public void setDevPlanCreated(String devPlanCreated) {
        this.devPlanCreated = devPlanCreated;
    }

    public void setDfltBusinessUnit(String dfltBusinessUnit) {
        this.dfltBusinessUnit = dfltBusinessUnit;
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

    public void setReceiveChEmail(String receiveChEmail) {
        this.receiveChEmail = receiveChEmail;
    }

    public void setReceiveDmEmail(String receiveDmEmail) {
        this.receiveDmEmail = receiveDmEmail;
    }

    public void setReceiveNcEmail(String receiveNcEmail) {
        this.receiveNcEmail = receiveNcEmail;
    }

    public void setReceiveTmEmail(String receiveTmEmail) {
        this.receiveTmEmail = receiveTmEmail;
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

    public long getStgPersonnelPk() {
        return stgPersonnelPk;
    }

    public long getStgPersonnelId() {
        return stgPersonnelId;
    }

    public String getTmAcRecord() {
        return tmAcRecord;
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public String getLoginid() {
        return loginid;
    }

    public String getLoginidAlias() {
        return loginidAlias;
    }

    public String getFirstname() {
        return firstname;
    }

    public String getMiddleInitial() {
        return middleInitial;
    }

    public String getLastname() {
        return lastname;
    }

    public String getPhone() {
        return phone;
    }

    public String getPhoneExtension() {
        return phoneExtension;
    }

    public String getEmail() {
        return email;
    }

    public String getPersonnelType() {
        return personnelType;
    }

    public String getPersonnelClass() {
        return personnelClass;
    }

    public Date getDateHired() {
        return dateHired;
    }

    public Date getDateAssigned() {
        return dateAssigned;
    }

    public String getInspStampId() {
        return inspStampId;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public String getValidDl() {
        return validDl;
    }

    public String getDevPlanCreated() {
        return devPlanCreated;
    }

    public String getDfltBusinessUnit() {
        return dfltBusinessUnit;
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

    public String getReceiveChEmail() {
        return receiveChEmail;
    }

    public String getReceiveDmEmail() {
        return receiveDmEmail;
    }

    public String getReceiveNcEmail() {
        return receiveNcEmail;
    }

    public String getReceiveTmEmail() {
        return receiveTmEmail;
    }

    public String getReceiveSprEmail() {
        return receiveSprEmail;
    }

    public String getReceiveRiEmail() {
        return receiveRiEmail;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public String getReceiveGtEmail() { return receiveGtEmail; }

    public Date getDateAssessed() { return dateAssessed; }

    public void setDateAssessed(Date dateAssessed) { this.dateAssessed = dateAssessed; }

    public Date getNextAssessmentDate() { return nextAssessmentDate; }

    public void setNextAssessmentDate(Date nextAssessmentDate) { this.nextAssessmentDate = nextAssessmentDate; }

    public String getSecurityGroups() {
        return securityGroups;
    }

    public void setSecurityGroups(String securityGroups) throws Exception {
        this.securityGroups = securityGroups;
        this.securityGroupsClob = StringHelper.stringToClob(securityGroups);
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public Clob getSecurityGroupsClob() {
        return securityGroupsClob;
    }

    public void setSecurityGroupsClob(Clob securityGroupsClob) throws Exception {
        this.securityGroupsClob = securityGroupsClob;
        this.securityGroups = StringHelper.clobToString(securityGroupsClob);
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

    public String getDistinguishedName() {
        return distinguishedName;
    }

    public void setDistinguishedName(String distinguishedName) {
        this.distinguishedName = distinguishedName;
    }

    public String getReceiveSfeEmail() {
        return receiveSfeEmail;
    }

    public void setReceiveSfeEmail(String receiveSfeEmail) {
        this.receiveSfeEmail = receiveSfeEmail;
    }

    @Override
    public String toString() {
        return "StgPersonnel{" +
                "stgPersonnelPk=" + stgPersonnelPk +
                ", stgPersonnelId=" + stgPersonnelId +
                ", tmAcRecord='" + tmAcRecord + '\'' +
                ", personnelId='" + personnelId + '\'' +
                ", loginid='" + loginid + '\'' +
                ", loginidAlias='" + loginidAlias + '\'' +
                ", firstname='" + firstname + '\'' +
                ", middleInitial='" + middleInitial + '\'' +
                ", lastname='" + lastname + '\'' +
                ", phone='" + phone + '\'' +
                ", phoneExtension='" + phoneExtension + '\'' +
                ", email='" + email + '\'' +
                ", personnelType='" + personnelType + '\'' +
                ", personnelClass='" + personnelClass + '\'' +
                ", dateHired=" + dateHired +
                ", dateAssigned=" + dateAssigned +
                ", inspStampId='" + inspStampId + '\'' +
                ", workCenter='" + workCenter + '\'' +
                ", validDl='" + validDl + '\'' +
                ", devPlanCreated='" + devPlanCreated + '\'' +
                ", dfltBusinessUnit='" + dfltBusinessUnit + '\'' +
                ", showStatus='" + showStatus + '\'' +
                ", receiveAmEmail='" + receiveAmEmail + '\'' +
                ", receiveCaEmail='" + receiveCaEmail + '\'' +
                ", receiveChEmail='" + receiveChEmail + '\'' +
                ", receiveDmEmail='" + receiveDmEmail + '\'' +
                ", receiveNcEmail='" + receiveNcEmail + '\'' +
                ", receiveTmEmail='" + receiveTmEmail + '\'' +
                ", receiveSprEmail='" + receiveSprEmail + '\'' +
                ", receiveRiEmail='" + receiveRiEmail + '\'' +
                ", receiveGtEmail='" + receiveGtEmail + '\'' +
                ", partBuyer='" + partBuyer + '\'' +
                ", partPlanner='" + partPlanner + '\'' +
                ", dateAssessed=" + dateAssessed +
                ", nextAssessmentDate=" + nextAssessmentDate +
                ", receiveFmeEmail='" + receiveFmeEmail + '\'' +
                ", receiveRskEmail='" + receiveRskEmail + '\'' +
                ", receiveCmEmail='" + receiveCmEmail + '\'' +
                ", receiveApqEmail='" + receiveApqEmail + '\'' +
                ", receiveSfeEmail='" + receiveSfeEmail + '\'' +
                ", approvalGroup='" + approvalGroup + '\'' +
                ", securityGroupsClob=" + securityGroupsClob +
                ", securityGroups='" + securityGroups + '\'' +
                ", distinguishedName='" + distinguishedName + '\'' +
                '}';
    }
}
