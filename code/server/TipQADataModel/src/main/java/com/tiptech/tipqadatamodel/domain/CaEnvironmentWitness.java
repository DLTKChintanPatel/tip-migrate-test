package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "CA_ENVIRONMENT_WITNESS")
public class CaEnvironmentWitness extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CA_ENVIRONMENT_WITNESS_PK")
    private long caEnvironmentWitnessPk;
    @Column(name = "CASN", nullable = false)
    private long casn;
    @Column(name = "CA_LETTER", nullable = false, length = 2)
    private String caLetter;
    @Column(name = "CA_LETTER_ORD")
    private Long caLetterOrd;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 8)
    private Date dateModified;

    @Column(name = "FIRSTNAME", length = 80)
    private String firstname;
    @Column(name = "LASTNAME", length = 80)
    private String lastname;
    @Column(name = "PERSONNEL_ID", length = 50)
    private String personnelId;
    @Column(name = "DEPT_NUM", length = 20)
    private String deptNum;
    @Column(name = "PHONE_NUM", length = 25)
    private String phoneNum;
    @Column(name = "JOB_CODE", length = 20)
    private String jobCode;

    // non db fields
    @Transient
    private String jobCodeDesc;

    public long getCaEnvironmentWitnessPk() {
        return caEnvironmentWitnessPk;
    }

    public void setCaEnvironmentWitnessPk(long caEnvironmentWitnessPk) {
        this.caEnvironmentWitnessPk = caEnvironmentWitnessPk;
    }

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }

    public Long getCaLetterOrd() {
        return caLetterOrd;
    }

    public void setCaLetterOrd(Long caLetterOrd) {
        this.caLetterOrd = caLetterOrd;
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

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public String getDeptNum() {
        return deptNum;
    }

    public void setDeptNum(String deptNum) {
        this.deptNum = deptNum;
    }

    public String getPhoneNum() {
        return phoneNum;
    }

    public void setPhoneNum(String phoneNum) {
        this.phoneNum = phoneNum;
    }

    public String getJobCode() {
        return jobCode;
    }

    public void setJobCode(String jobCode) {
        this.jobCode = jobCode;
    }

    public String getJobCodeDesc() {
        return jobCodeDesc;
    }

    public void setJobCodeDesc(String jobCodeDesc) {
        this.jobCodeDesc = jobCodeDesc;
    }
}