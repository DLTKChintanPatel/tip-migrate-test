// LINT_TAG F72FC6E898A3AC85ABF724ED922A53001D87AF32F40930ACBBB2AD8D5CCDC3FC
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
@Table(name = "AC_IDS_BUM_EXT")
public class AcIdsBumExt extends DomainBase {

//    private long acIdsBumExtPk;
    @EmbeddedId
    private AcIdsBumExtId acIdsBumExtId;
    @Transient
    private String loginid;
    @Transient
    private String businessUnit;
    @Transient
    private String mdAccess;
    @Column(name = "TCM_ACCESS", nullable = false, length = 1)
    private String tcmAccess;
    @Column(name = "DM_VIEWER_ONLY", nullable = false, length = 1)
    private String dmViewerOnly;
    @Column(name = "APQ_ACCESS", nullable = false, length = 1)
    private String apqAccess;
    @Column(name = "RSK_ACCESS", nullable = false, length = 1)
    private String rskAccess;
    @Column(name = "FME_ACCESS", nullable = false, length = 1)
    private String fmeAccess;
    @Column(name = "CM_ACCESS", nullable = false, length = 1)
    private String cmAccess;
    @Column(name = "PROGRAM_CODE_ACCESS", nullable = false, length = 1)
    private String programCodeAccess;

    public AcIdsBumExt() {
        super();
        this.mdAccess = "F";
        this.tcmAccess = "F";
        this.apqAccess = "F";
        this.dmViewerOnly = "F";
        this.rskAccess = "F";
        this.fmeAccess = "F";
        this.cmAccess = "F";
        this.programCodeAccess = "D";
        this.acIdsBumExtId = new AcIdsBumExtId();
    }

//    public long getAcIdsBumExtPk() {
//        return acIdsBumExtPk;
//    }
//
//    public void setAcIdsBumExtPk(long acIdsBumExtPk) {
//        this.acIdsBumExtPk = acIdsBumExtPk;
//    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
        this.acIdsBumExtId.setLoginid(loginid);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.acIdsBumExtId.setBusinessUnit(businessUnit);
    }

    public void setMdAccess(String mdAccess) {
        this.mdAccess = mdAccess;
    }

    public String getTcmAccess() {
        return tcmAccess;
    }

    public void setTcmAccess(String tcmAccess) {
        this.tcmAccess = tcmAccess;
    }

    public String getMdAccess() {
        return mdAccess;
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

    public AcIdsBumExtId getAcIdsBumExtId() {
        return acIdsBumExtId;
    }

    public void setAcIdsBumExtId(AcIdsBumExtId acIdsBumExtId) {
        this.acIdsBumExtId = acIdsBumExtId;
        this.loginid = this.acIdsBumExtId.getLoginid();
        this.businessUnit = this.acIdsBumExtId.getBusinessUnit();
    }

    @Override
    public String toString() {
        return "AcIdsBumExt{" + /*"acIdsBumExtPk=" + acIdsBumExtPk + */", loginid=" + loginid + ", businessUnit=" + businessUnit + ", mdAccess=" + mdAccess + ", tcmAccess=" + tcmAccess + ", apqAccess=" + apqAccess +", rskAccess=" + rskAccess + ", fmeAccess=" + fmeAccess + ", cmAccess=" + cmAccess + '}';
    }

    @Override
    public int hashCode() {
        int hash = 7;
        hash = 83 * hash + Objects.hashCode(this.loginid);
        hash = 83 * hash + Objects.hashCode(this.businessUnit);
        hash = 83 * hash + Objects.hashCode(this.mdAccess);
        hash = 83 * hash + Objects.hashCode(this.tcmAccess);
        hash = 83 * hash + Objects.hashCode(this.apqAccess);
        hash = 83 * hash + Objects.hashCode(this.rskAccess);
        hash = 83 * hash + Objects.hashCode(this.fmeAccess);
        hash = 83 * hash + Objects.hashCode(this.cmAccess);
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
        final AcIdsBumExt other = (AcIdsBumExt) obj;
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
        if (!Objects.equals(this.apqAccess, other.apqAccess)) {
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

}