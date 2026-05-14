// LINT_TAG 4779CEAB2B54E2292F9697B62C23BA658FB7468BBF6BCF637A0CC0039856B592
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_CHAR_MNGMNT_PART_NUM_REL")
public class GCharMngmntPartNumRel {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_CHAR_MNGMNT_PART_NUM_REL_PK")
    private long gCharMngmntPartNumRelPk;
    @Column(name = "G_CHAR_MANAGEMENT_PK", nullable = false)
    private long gCharManagementPk;
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "PART_REVISION", length = 20)
    private String partRevision;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String rStatus;

    public GCharMngmntPartNumRel() {

    }

    public GCharMngmntPartNumRel(long gCharMngmntPartNumRelPk, long gCharManagementPk, String partNumber, String partRevision, String businessUnit, String rStatus) {
        this.gCharMngmntPartNumRelPk = gCharMngmntPartNumRelPk;
        this.gCharManagementPk = gCharManagementPk;
        this.partNumber = partNumber;
        this.partRevision = partRevision;
        this.businessUnit = businessUnit;
        this.rStatus = rStatus;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public long getgCharMngmntPartNumRelPk() {
        return gCharMngmntPartNumRelPk;
    }

    public void setgCharMngmntPartNumRelPk(long gCharMngmntPartNumRelPk) {
        this.gCharMngmntPartNumRelPk = gCharMngmntPartNumRelPk;
    }

    public long getgCharManagementPk() {
        return gCharManagementPk;
    }

    public void setgCharManagementPk(long gCharManagementPk) {
        this.gCharManagementPk = gCharManagementPk;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}