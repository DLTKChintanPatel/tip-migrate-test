// LINT_TAG 44892B8325A9035A685A8D65AD465A35E41D3D02E123B446782E8F0AB6EEC27A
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
@Table(name = "CM_TYPE_RPT_TYPE_REL")
public class CmTypeRptTypeRel extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CM_TYPE_RPT_TYPE_REL_PK")
    private long cmTypeRptTypeRelPk;
    @Column(name = "CM_TYPE", nullable = false, length = 4)
    private String cmType;
    @Column(name = "CM_RPT_TYPE", nullable = false, length = 20)
    private String cmRptType;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ORIG_BUSINESS_UNIT", length = 3)
    private String origBusinessUnit;

    public long getCmTypeRptTypeRelPk() {
        return cmTypeRptTypeRelPk;
    }

    public void setCmTypeRptTypeRelPk(long cmTypeRptTypeRelPk) {
        this.cmTypeRptTypeRelPk = cmTypeRptTypeRelPk;
    }

    public String getCmType() {
        return cmType;
    }

    public void setCmType(String cmType) {
        this.cmType = cmType;
    }

    public String getCmRptType() {
        return cmRptType;
    }

    public void setCmRptType(String cmRptType) {
        this.cmRptType = cmRptType;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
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

    public String getParentRecordBusinessUnitKey() {
        return cmType + '-' + businessUnit;
    }
}