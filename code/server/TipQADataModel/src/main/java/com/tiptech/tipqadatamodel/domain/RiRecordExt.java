// LINT_TAG AFAF2163C59FDBA8E8A943FAE1778242E22754F011D8D57F50FA9CD21559A758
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
