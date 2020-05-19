// LINT_TAG 3AA6C18454469642C678C49666837F3CA8D9B28461A02962489780CEFE02414D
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

    public AcIdsBumExt() {
        super();
        this.mdAccess = "F";
        this.tcmAccess = "F";
        this.dmViewerOnly = "F";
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

    @Override
    public String toString() {
        return "AcIdsBumExt{" + /*"acIdsBumExtPk=" + acIdsBumExtPk + */", loginid=" + loginid + ", businessUnit=" + businessUnit + ", mdAccess=" + mdAccess + ", tcmAccess=" + tcmAccess + '}';
    }

    @Override
    public int hashCode() {
        int hash = 7;
        hash = 83 * hash + Objects.hashCode(this.loginid);
        hash = 83 * hash + Objects.hashCode(this.businessUnit);
        hash = 83 * hash + Objects.hashCode(this.mdAccess);
        hash = 83 * hash + Objects.hashCode(this.tcmAccess);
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
        return true;
    }

}
