// LINT_TAG 5FABF6797799C77C748664F02DDBD83BE548E0F2259903981A676F2B1FA2D5F6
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
        setMdAccess("F");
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
