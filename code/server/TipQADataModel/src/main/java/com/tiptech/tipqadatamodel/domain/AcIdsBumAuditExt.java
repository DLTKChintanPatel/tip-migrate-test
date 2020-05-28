// LINT_TAG A224B6E206ACF64C699B59C3859CB230AE88B4119BAB9C38FD8FE9CC9CA75C05
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.util.Objects;


public class AcIdsBumAuditExt extends DomainBase {
    
//    private long acIdsBumAuditExtPk;
    private String loginid;
    private String businessUnit;
    private long revision;
    private String mdAccess;
    private String tcmAccess;
    private String dmViewerOnly;

    public AcIdsBumAuditExt() {
        super();
        this.mdAccess = "F";
        this.tcmAccess = "F";
        this.dmViewerOnly = "F";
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
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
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

    @Override
    public String toString() {
        return "AcIdsBumAuditExt{" + /*"acIdsBumAuditExtPk=" + acIdsBumAuditExtPk +*/ ", loginid=" + loginid + ", businessUnit=" + businessUnit + ", revision=" + revision + ", mdAccess=" + mdAccess + ", tcmAccess=" + tcmAccess + '}';
    }

    @Override
    public int hashCode() {
        int hash = 7;
        hash = 53 * hash + Objects.hashCode(this.loginid);
        hash = 53 * hash + Objects.hashCode(this.businessUnit);
        hash = 53 * hash + (int) (this.revision ^ (this.revision >>> 32));
        hash = 53 * hash + Objects.hashCode(this.mdAccess);
        hash = 53 * hash + Objects.hashCode(this.tcmAccess);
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
        return true;
    }


}
