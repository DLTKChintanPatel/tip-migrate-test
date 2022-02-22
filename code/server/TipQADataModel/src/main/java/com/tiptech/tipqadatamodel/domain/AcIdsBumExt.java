// LINT_TAG A7818A909B9BD066F3B44AED6E88B26F5CBDDAA5D39621D16457E26F29916077
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.util.Objects;


public class AcIdsBumExt extends DomainBase {

//    private long acIdsBumExtPk;
    private String loginid;
    private String businessUnit;
    private String mdAccess;
    private String tcmAccess;
    private String dmViewerOnly;
    private String apqAccess;
    private String rskAccess;
    private String fmeAccess;
    private String cmAccess;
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
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
