// LINT_TAG 2AC7F7229FAB1C73B895BEB9F3C88469342F2866036019DE9D8EAAE66B7E3ADE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author rafiul
 */

public class RiRecordExt extends DomainBase {
    private long riRecordPk;
    private String certNum;
    private String businessUnit;

    public RiRecordExt() {
    }

    public RiRecordExt(long riRecordPk, String certNum, String businessUnit) {
        this.riRecordPk = riRecordPk;
        this.certNum = certNum;
        this.businessUnit = businessUnit;
    }

    public long getRiRecordPk() {
        return riRecordPk;
    }

    public void setRiRecordPk(long riRecordPk) {
        this.riRecordPk = riRecordPk;
    }

    public String getCertNum() {
        return certNum;
    }

    public void setCertNum(String certNum) {
        this.certNum = certNum;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
