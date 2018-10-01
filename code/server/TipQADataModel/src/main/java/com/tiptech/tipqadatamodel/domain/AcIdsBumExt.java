// LINT_TAG 38E252770DFBAA77FBDF1FE34D593224DB1B78900E180413F633ABE691424C98
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.util.Objects;


public class AcIdsBumExt implements java.io.Serializable {

//    private long acIdsBumExtPk;
    private String loginid;
    private String businessUnit;
    private String mdAccess;

    public AcIdsBumExt() {
        super();
        this.mdAccess = "F";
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

    public String getMdAccess() {
        return mdAccess;
    }

    @Override
    public String toString() {
        return "AcIdsBumExt{" + /*"acIdsBumExtPk=" + acIdsBumExtPk + */", loginid=" + loginid + ", businessUnit=" + businessUnit + ", mdAccess=" + mdAccess + '}';
    }

    @Override
    public int hashCode() {
        int hash = 7;
        hash = 83 * hash + Objects.hashCode(this.loginid);
        hash = 83 * hash + Objects.hashCode(this.businessUnit);
        hash = 83 * hash + Objects.hashCode(this.mdAccess);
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
        return true;
    }

}
