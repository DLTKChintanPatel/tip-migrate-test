package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "AM_TYPE_TO_PF_CODE_REL")
public class AmTypeToPfCodeRel extends DomainBase {
    @Column(name = "AM_TYPE", nullable = false, length = 10)
    private String amType;
    @Column(name = "PF_CODE", nullable = false, length = 10)
    private String pfCode;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ORIG_BUSINESS_UNIT", nullable = false, length = 3)
    private String origBusinessUnit;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "AM_TYPE_TO_PF_CODE_REL_PK")
    private long amTypeToPfCodeRelPk;

    public String getAmType() {
        return amType;
    }

    public void setAmType(String amType) {
        this.amType = amType;
    }

    public String getPfCode() {
        return pfCode;
    }

    public void setPfCode(String pfCode) {
        this.pfCode = pfCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public long getAmTypeToPfCodeRelPk() {
        return amTypeToPfCodeRelPk;
    }

    public void setAmTypeToPfCodeRelPk(long amTypeToPfCodeRelPk) {
        this.amTypeToPfCodeRelPk = amTypeToPfCodeRelPk;
    }
}