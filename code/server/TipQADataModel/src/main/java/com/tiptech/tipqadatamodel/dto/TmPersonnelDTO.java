// LINT_TAG C790EF8B9C6443AC1ABEC0A046B2C157E9C75B2E438376B8F765A62E54A4AEF5
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;
import java.util.List;

/**
 *
 * @author Anand
 */
public class TmPersonnelDTO {

    //Tm Personnel
    private long tmPersonnelPk;
    private long pisn;
    private String personnelId;
    private String loginid;
    @JsonProperty("RStatus")
    private String RStatus;
    private String firstname;
    private String firstInitial;
    private String lastname;
    private String phone;
    private String phoneExtension;
    private String email;
    private String personnelType;
    private String personnelClass;

    @JsonDeserialize(using = JsonDateDeserializer.class)
    @JsonSerialize(using = JsonDateSerializer.class)
    private Date dateHired;

    @JsonDeserialize(using = JsonDateDeserializer.class)
    @JsonSerialize(using = JsonDateSerializer.class)
    private Date dateAssigned;

    private String validDl;
    private String devPlanCreated;
    private String inspStampId;
    private String workCenter;
    private String assessedBy;

    @JsonDeserialize(using = JsonDateDeserializer.class)
    @JsonSerialize(using = JsonDateSerializer.class)
    private Date dateAssessed;

    @JsonDeserialize(using = JsonDateDeserializer.class)
    @JsonSerialize(using = JsonDateSerializer.class)
    private Date nextAssessmentDate;
    private long revision;
    private String whoModified;

    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String commentsText;

    //Tm Personnel Bum
    private long tmPersonnelBumPk;
//    private long pisn;
    private String businessUnit;
    private String allowBuAccess;
    private String supervisor;
    private String supervisorName;
    private String deptNum;
    private String jobCode;
    private String locationCode;
    private String workShift;
//    private long revision;
//    private String whoModified;
//    private Date dateModified;
    private String instructor;
    private String instructorType;
    private String supplier;

    List<TmpersonnelJobDTO> tmpersonnelJobDTO;
    List<CustomDataDTO> additionalFields;

    public TmPersonnelDTO() {
    }

    public long getTmPersonnelPk() {
        return tmPersonnelPk;
    }

    public void setTmPersonnelPk(long tmPersonnelPk) {
        this.tmPersonnelPk = tmPersonnelPk;
    }

    public long getPisn() {
        return pisn;
    }

    public void setPisn(long pisn) {
        this.pisn = pisn;
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getFirstInitial() {
        return firstInitial;
    }

    public void setFirstInitial(String firstInitial) {
        this.firstInitial = firstInitial;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getPhoneExtension() {
        return phoneExtension;
    }

    public void setPhoneExtension(String phoneExtension) {
        this.phoneExtension = phoneExtension;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPersonnelType() {
        return personnelType;
    }

    public void setPersonnelType(String personnelType) {
        this.personnelType = personnelType;
    }

    public String getPersonnelClass() {
        return personnelClass;
    }

    public void setPersonnelClass(String personnelClass) {
        this.personnelClass = personnelClass;
    }

    public Date getDateHired() {
        return dateHired;
    }

    public void setDateHired(Date dateHired) {
        this.dateHired = dateHired;
    }

    public Date getDateAssigned() {
        return dateAssigned;
    }

    public void setDateAssigned(Date dateAssigned) {
        this.dateAssigned = dateAssigned;
    }

    public String getValidDl() {
        return validDl;
    }

    public void setValidDl(String validDl) {
        this.validDl = validDl;
    }

    public String getDevPlanCreated() {
        return devPlanCreated;
    }

    public void setDevPlanCreated(String devPlanCreated) {
        this.devPlanCreated = devPlanCreated;
    }

    public String getInspStampId() {
        return inspStampId;
    }

    public void setInspStampId(String inspStampId) {
        this.inspStampId = inspStampId;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getAssessedBy() {
        return assessedBy;
    }

    public void setAssessedBy(String assessedBy) {
        this.assessedBy = assessedBy;
    }

    public Date getDateAssessed() {
        return dateAssessed;
    }

    public void setDateAssessed(Date dateAssessed) {
        this.dateAssessed = dateAssessed;
    }

    public Date getNextAssessmentDate() {
        return nextAssessmentDate;
    }

    public void setNextAssessmentDate(Date nextAssessmentDate) {
        this.nextAssessmentDate = nextAssessmentDate;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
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

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public long getTmPersonnelBumPk() {
        return tmPersonnelBumPk;
    }

    public void setTmPersonnelBumPk(long tmPersonnelBumPk) {
        this.tmPersonnelBumPk = tmPersonnelBumPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAllowBuAccess() {
        return allowBuAccess;
    }

    public void setAllowBuAccess(String allowBuAccess) {
        this.allowBuAccess = allowBuAccess;
    }

    public String getSupervisor() {
        return supervisor;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }

    public String getSupervisorName() {
        return supervisorName;
    }

    public void setSupervisorName(String supervisorName) {
        this.supervisorName = supervisorName;
    }

    public String getDeptNum() {
        return deptNum;
    }

    public void setDeptNum(String deptNum) {
        this.deptNum = deptNum;
    }

    public String getJobCode() {
        return jobCode;
    }

    public void setJobCode(String jobCode) {
        this.jobCode = jobCode;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getWorkShift() {
        return workShift;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public String getInstructor() {
        return instructor;
    }

    public void setInstructor(String instructor) {
        this.instructor = instructor;
    }

    public String getInstructorType() {
        return instructorType;
    }

    public void setInstructorType(String instructorType) {
        this.instructorType = instructorType;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public List<TmpersonnelJobDTO> getTmpersonnelJobDTO() {
        return tmpersonnelJobDTO;
    }

    public void setTmpersonnelJobDTO(List<TmpersonnelJobDTO> tmpersonnelJobDTO) {
        this.tmpersonnelJobDTO = tmpersonnelJobDTO;
    }

    public List<CustomDataDTO> getAdditionalFields() {
        return additionalFields;
    }

    public void setAdditionalFields(List<CustomDataDTO> additionalFields) {
        this.additionalFields = additionalFields;
    }

}
