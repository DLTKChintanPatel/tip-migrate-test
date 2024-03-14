// LINT_TAG D567F8D8A4A1F8C9C651467A8B47D931D121E5B3E66DFE9F33553636C316178E
package com.tiptech.tipqadatamodel.domain;

import java.sql.Clob;

public class FmeMemoHist extends DomainBase {
    private long fmeMemoHistPk;
    private long mtsn;
    private String businessUnit;
    private Clob memoText;

    public FmeMemoHist() {
    }

    public FmeMemoHist(long fmeMemoHistPk, long mtsn, String businessUnit) {
        this.fmeMemoHistPk = fmeMemoHistPk;
        this.mtsn = mtsn;
        this.businessUnit = businessUnit;
    }

    public FmeMemoHist(long fmeMemoHistPk, long mtsn, String businessUnit, Clob memoText) {
        this.fmeMemoHistPk = fmeMemoHistPk;
        this.mtsn = mtsn;
        this.businessUnit = businessUnit;
        this.memoText = memoText;
    }

    public long getFmeMemoHistPk() {
        return fmeMemoHistPk;
    }

    public void setFmeMemoHistPk(long fmeMemoHistPk) {
        this.fmeMemoHistPk = fmeMemoHistPk;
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