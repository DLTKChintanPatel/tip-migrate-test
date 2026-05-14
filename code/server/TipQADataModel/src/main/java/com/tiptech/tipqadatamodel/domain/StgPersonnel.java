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

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "STG_PERSONNEL")
public class StgPersonnel extends StgMasterBase {

    @Transient
    private long stgPersonnelPk;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "STG_PERSONNEL_ID")
    private long stgPersonnelId;
    @Column(name = "TM_AC_RECORD", nullable = false, length = 1)
    private String tmAcRecord;
    @Column(name = "PERSONNEL_ID", length = 50)
    private String personnelId;
    @Column(name = "LOGINID", length = 8)
    private String loginid;
    @Column(name = "LOGINID_ALIAS", length = 50)
    private String loginidAlias;
    @Column(name = "FIRSTNAME", length = 80)
    private String firstname;
    @Column(name = "MIDDLE_INITIAL", length = 1)
    private String middleInitial;
    @Column(name = "LASTNAME", length = 80)
    private String lastname;
    @Column(name = "PHONE", length = 25)
    private String phone;
    private String phoneExtension; //Badri
    @Column(name = "EMAIL", length = 100)
    private String email;
    @Column(name = "PERSONNEL_TYPE", length = 20)
    private String personnelType;
    @Column(name = "PERSONNEL_CLASS", length = 20)
    private String personnelClass;
    @Column(name = "DATE_HIRED", length = 7)
    private Date dateHired;
    @Column(name = "DATE_ASSIGNED", length = 7)
    private Date dateAssigned;
    @Column(name = "INSP_STAMP_ID", length = 20)
    private String inspStampId;
    @Column(name = "WORK_CENTER", length = 30)
    private String workCenter;
    @Column(name = "VALID_DL", nullable = false, length = 1)
    private String validDl;
    @Column(name = "DEV_PLAN_CREATED", nullable = false, length = 1)
    private String devPlanCreated;
    @Column(name = "DFLT_BUSINESS_UNIT", nullable = false, length = 3)
    private String dfltBusinessUnit;
    @Column(name = "SHOW_STATUS", nullable = false, length = 1)
    private String showStatus;
    @Column(name = "RECEIVE_AM_EMAIL", nullable = false, length = 1)
    private String receiveAmEmail;
    @Column(name = "RECEIVE_CA_EMAIL", nullable = false, length = 1)
    private String receiveCaEmail;
    @Column(name = "RECEIVE_CH_EMAIL", nullable = false, length = 1)
    private String receiveChEmail;
    @Column(name = "RECEIVE_DM_EMAIL", nullable = false, length = 1)
    private String receiveDmEmail;
    @Column(name = "RECEIVE_NC_EMAIL", nullable = false, length = 1)
    private String receiveNcEmail;
    @Column(name = "RECEIVE_TM_EMAIL", nullable = false, length = 1)
    private String receiveTmEmail;
    @Column(name = "RECEIVE_SPR_EMAIL", nullable = false, length = 1)
    private String receiveSprEmail;
    @Column(name = "RECEIVE_RI_EMAIL", nullable = false, length = 1)
    private String receiveRiEmail;
    @Column(name = "RECEIVE_GT_EMAIL", nullable = false, length = 1)
    private String receiveGtEmail;
    private String partBuyer;       //Badri Not supported by SAP
    private String partPlanner;     //Badri Not supported by SAP
    @Column(name = "DATE_ASSESSED", length = 7)
    private Date dateAssessed;
    @Column(name = "NEXT_ASSESSMENT_DATE", length = 7)
    private Date nextAssessmentDate;
    @Column(name = "RECEIVE_FME_EMAIL", length = 1)
    private String receiveFmeEmail;
    @Column(name = "RECEIVE_RSK_EMAIL", length = 1)
    private String receiveRskEmail;
    @Column(name = "RECEIVE_CM_EMAIL", length = 1)
    private String receiveCmEmail;
    @Column(name = "RECEIVE_APQ_EMAIL", length = 1)
    private String receiveApqEmail;
    @Column(name = "RECEIVE_SFE_EMAIL", length = 1)
    private String receiveSfeEmail;
    @Column(name = "APPROVAL_GROUP", length = 64)
    private String approvalGroup;
    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "SECURITY_GROUPS", columnDefinition = "CLOB", nullable = true)
    private Clob securityGroupsClob;
    //non-db field
    @Transient
    private String securityGroups;
    @Transient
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