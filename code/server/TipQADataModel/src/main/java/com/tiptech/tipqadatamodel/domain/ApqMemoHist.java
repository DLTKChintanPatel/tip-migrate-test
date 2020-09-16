// LINT_TAG 2188C0678ECB8FB8795BFA3FFE28F758ED165AEBAFCA8D135971E36A02929E64
package com.tiptech.tipqadatamodel.domain;

import java.sql.Clob;

public class ApqMemoHist extends DomainBase {


    private long apqMemoHistPk;
    private long mtsn;
    private String businessUnit;
    private Clob memoText;

    public ApqMemoHist() {
    }


    public ApqMemoHist(long apqMemoHistPk, long mtsn, String businessUnit) {
        this.apqMemoHistPk = apqMemoHistPk;
        this.mtsn = mtsn;
        this.businessUnit = businessUnit;
    }
    public ApqMemoHist(long apqMemoHistPk, long mtsn, String businessUnit, Clob memoText) {
        this.apqMemoHistPk = apqMemoHistPk;
        this.mtsn = mtsn;
        this.businessUnit = businessUnit;
        this.memoText = memoText;
    }

    public long getApqMemoHistPk() {
        return apqMemoHistPk;
    }

    public void setApqMemoHistPk(long apqMemoHistPk) {
        this.apqMemoHistPk = apqMemoHistPk;
    }

    public long getMtsn() {
        return this.mtsn;
    }

    public void setMtsn(long mtsn) {
        this.mtsn = mtsn;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public Clob getMemoText() {
        return this.memoText;
    }

    public void setMemoText(Clob memoText) {
        this.memoText = memoText;
    }
}