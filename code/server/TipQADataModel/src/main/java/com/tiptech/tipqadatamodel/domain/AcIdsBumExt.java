// LINT_TAG 883DC2B63D7D9EBC878AD810F02CB7588BC38BF687FC7D1DA65ABFF0238AA2A8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


public class AcIdsBumExt implements java.io.Serializable {

    private long acIdsBumExtPk;
    private String loginid;
    private String businessUnit;
    private String mdAccess;

    public AcIdsBumExt() {
        super();
        this.mdAccess = "F";
    }

    public long getAcIdsBumExtPk() {
        return acIdsBumExtPk;
    }

    public void setAcIdsBumExtPk(long acIdsBumExtPk) {
        this.acIdsBumExtPk = acIdsBumExtPk;
    }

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
        return "AcIdsBumExt{" + "acIdsBumExtPk=" + acIdsBumExtPk + ", loginid=" + loginid + ", businessUnit=" + businessUnit + ", mdAccess=" + mdAccess + '}';
    }

}
