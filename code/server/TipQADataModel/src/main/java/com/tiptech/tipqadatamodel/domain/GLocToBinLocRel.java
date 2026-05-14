// LINT_TAG D570EF679C53875DC98FFABCFA7DA974B68E0268BD5E6AEAF8C03B0306517856
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_LOC_TO_BIN_LOC_REL")
public class GLocToBinLocRel  extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_LOC_TO_BIN_LOC_REL_PK")
    private long GLocToBinLocRelPk;
    @Column(name = "LOCATE_CODE", nullable = false, length = 60)
    private String locateCode;
    @Column(name = "BIN_LOCATION_CODE", nullable = false, length = 60)
    private String binLocationCode;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ORIG_BUSINESS_UNIT", nullable = false, length = 3)
    private String origBusinessUnit;

    public long getGLocToBinLocRelPk() {
        return GLocToBinLocRelPk;
    }

    public void setGLocToBinLocRelPk(long GLocToBinLocRelPk) {
        this.GLocToBinLocRelPk = GLocToBinLocRelPk;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public String getBinLocationCode() {
        return binLocationCode;
    }

    public void setBinLocationCode(String binLocationCode) {
        this.binLocationCode = binLocationCode;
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
}

