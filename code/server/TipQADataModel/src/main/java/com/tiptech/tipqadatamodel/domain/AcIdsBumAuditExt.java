
// LINT_TAG 41F92871D165EA7F4EEB5E11DD3F178EB95D6983BFFEBD6827F7F13D5C3988A4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "AC_IDS_BUM_AUDIT_EXT")
public class AcIdsBumAuditExt extends DomainBase {
    
//    private long acIdsBumAuditExtPk;
    @EmbeddedId
    private AcIdsBumAuditExtId acIdsBumAuditExtId;
    @Transient
    private String loginid;
    @Transient
    private String businessUnit;
    @Transient
    private long revision;
    @Transient
    private String mdAccess;
    @Column(name = "TCM_ACCESS", nullable = false, length = 1)
    private String tcmAccess;
    @Column(name = "DM_VIEWER_ONLY", nullable = false, length = 1)
    private String dmViewerOnly;
    @Column(name = "APQ_ACCESS", nullable = false, length = 1)
    private String apqAccess;
    @Transient
    private String rskAccess;
    @Column(name = "FME_ACCESS", nullable = false, length = 1)
    private String fmeAccess;
    @Column(name = "CM_ACCESS", nullable = false, length = 1)
    private String cmAccess;
    @Column(name = "PROGRAM_CODE_ACCESS", nullable = false, length = 1)
    private String programCodeAccess;


    public AcIdsBumAuditExt() {
        super();
        this.mdAccess = "F";
        this.tcmAccess = "F";
        this.apqAccess = "F";
        this.dmViewerOnly = "F";
        this.rskAccess = "F";
        this.fmeAccess = "F";
        this.cmAccess = "F";
        this.programCodeAccess = "D";
        this.acIdsBumAuditExtId = new AcIdsBumAuditExtId();
    }

//    public long getAcIdsBumAuditExtPk() {
//        return acIdsBumAuditExtPk;
//    }
//
//    public void setAcIdsBumAuditExtPk(long acIdsBumAuditExtPk) {
//        this.acIdsBumAuditExtPk = acIdsBumAuditExtPk;
//    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
        this.acIdsBumAuditExtId.setLoginid(loginid);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.acIdsBumAuditExtId.setBusinessUnit(businessUnit);
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
        this.acIdsBumAuditExtId.setRevision(revision);
    }

    public void setMdAccess(String mdAccess) {
        this.mdAccess = mdAccess;
    }

    public String getMdAccess() {
        return mdAccess;
    }

    public String getTcmAccess() {
        return tcmAccess;
    }

    public void setTcmAccess(String tcmAccess) {
        this.tcmAccess = tcmAccess;
    }

    public String getDmViewerOnly() {
        return dmViewerOnly;
    }

    public void setDmViewerOnly(String dmViewerOnly) {
        this.dmViewerOnly = dmViewerOnly;
    }

    public String getApqAccess() {
        return apqAccess;
    }

    public void setApqAccess(String apqAccess) {
        this.apqAccess = apqAccess;
    }

    public String getRskAccess() {
        return rskAccess;
    }

    public void setRskAccess(String rskAccess) {
        this.rskAccess = rskAccess;
    }

    public String getFmeAccess() {
        return fmeAccess;
    }

    public void setFmeAccess(String fmeAccess) {
        this.fmeAccess = fmeAccess;
    }

    public String getCmAccess() {
        return cmAccess;
    }

    public void setCmAccess(String cmAccess) {
        this.cmAccess = cmAccess;
    }

    public String getProgramCodeAccess() {
        return programCodeAccess;
    }

    public void setProgramCodeAccess(String programCodeAccess) {
        this.programCodeAccess = programCodeAccess;
    }

    @Override
    public String toString() {
        return "AcIdsBumAuditExt{" + /*"acIdsBumAuditExtPk=" + acIdsBumAuditExtPk +*/ ", loginid=" + loginid + ", businessUnit=" + businessUnit + ", revision=" + revision + ", mdAccess=" + mdAccess + ", tcmAccess=" + tcmAccess + ", apqAccess=" + apqAccess + ", rskAccess=" + rskAccess + ", fmeAccess=" + fmeAccess + ", cmAccess=" + cmAccess +'}';
    }

    @Override
    public int hashCode() {
        int hash = 7;
        hash = 53 * hash + Objects.hashCode(this.loginid);
        hash = 53 * hash + Objects.hashCode(this.businessUnit);
        hash = 53 * hash + (int) (this.revision ^ (this.revision >>> 32));
        hash = 53 * hash + Objects.hashCode(this.mdAccess);
        hash = 53 * hash + Objects.hashCode(this.tcmAccess);
        hash = 53 * hash + Objects.hashCode(this.apqAccess);
        hash = 53 * hash + Objects.hashCode(this.rskAccess);
        hash = 53 * hash + Objects.hashCode(this.fmeAccess);
        hash = 53 * hash + Objects.hashCode(this.cmAccess);
        return hash;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }
        if (obj == null) {
            return false;
        }
        if (getClass() != obj.getClass()) {
            return false;
        }
        final AcIdsBumAuditExt other = (AcIdsBumAuditExt) obj;
        if (this.revision != other.revision) {
            return false;
        }
        if (!Objects.equals(this.loginid, other.loginid)) {
            return false;
        }
        if (!Objects.equals(this.businessUnit, other.businessUnit)) {
            return false;
        }
        if (!Objects.equals(this.mdAccess, other.mdAccess)) {
            return false;
        }
        if (!Objects.equals(this.tcmAccess, other.tcmAccess)) {
            return false;
        }
        if (!Objects.equals(this.rskAccess, other.rskAccess)) {
            return false;
        }
        if (!Objects.equals(this.fmeAccess, other.fmeAccess)) {
            return false;
        }
        if (!Objects.equals(this.cmAccess, other.cmAccess)) {
            return false;
        }
        return true;
    }

    public AcIdsBumAuditExtId getAcIdsBumAuditExtId() {
        return acIdsBumAuditExtId;
    }

    public void setAcIdsBumAuditExtId(AcIdsBumAuditExtId acIdsBumAuditExtId) {
        this.acIdsBumAuditExtId = acIdsBumAuditExtId;
        this.loginid = this.acIdsBumAuditExtId.getLoginid();
        this.businessUnit = this.acIdsBumAuditExtId.getBusinessUnit();
        this.revision = this.acIdsBumAuditExtId.getRevision();
    }
}