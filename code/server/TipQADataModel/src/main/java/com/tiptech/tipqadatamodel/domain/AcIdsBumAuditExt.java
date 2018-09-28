// LINT_TAG D6B2A1239039E148C3BFE436BF99EA7F17E3EEC7188B1C012F21A04B39D4D24C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;


public class AcIdsBumAuditExt implements java.io.Serializable {
    
    private long acIdsBumAuditExtPk;
    private String loginid;
    private String businessUnit;
    private long revision;
    private String mdAccess;

    public AcIdsBumAuditExt() {
        super();
        setMdAccess("F");
    }

    public long getAcIdsBumAuditExtPk() {
        return acIdsBumAuditExtPk;
    }

    public void setAcIdsBumAuditExtPk(long acIdsBumAuditExtPk) {
        this.acIdsBumAuditExtPk = acIdsBumAuditExtPk;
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

    @Override
    public String toString() {
        return "AcIdsBumAuditExt{" + "acIdsBumAuditExtPk=" + acIdsBumAuditExtPk + ", loginid=" + loginid + ", businessUnit=" + businessUnit + ", revision=" + revision + ", mdAccess=" + mdAccess + '}';
    }


}
