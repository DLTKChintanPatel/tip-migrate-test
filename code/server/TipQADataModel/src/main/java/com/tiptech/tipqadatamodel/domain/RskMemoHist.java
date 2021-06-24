// LINT_TAG AD6BBF70616630322684FDA49EB74966544D568CC18CC4920E0C18F8209C3869
package com.tiptech.tipqadatamodel.domain;

import java.sql.Clob;

public class RskMemoHist extends DomainBase {
    private long rskMemoHistPk;
    private long mtsn;
    private String businessUnit;
    private Clob memoText;

    public RskMemoHist() {
    }

    public RskMemoHist(long rskMemoHistPk, long mtsn, String businessUnit) {
        this.rskMemoHistPk = rskMemoHistPk;
        this.mtsn = mtsn;
        this.businessUnit = businessUnit;
    }

    public RskMemoHist(long rskMemoHistPk, long mtsn, String businessUnit, Clob memoText) {
        this.rskMemoHistPk = rskMemoHistPk;
        this.mtsn = mtsn;
        this.businessUnit = businessUnit;
        this.memoText = memoText;
    }

    public long getRskMemoHistPk() {
        return rskMemoHistPk;
    }

    public void setRskMemoHistPk(long rskMemoHistPk) {
        this.rskMemoHistPk = rskMemoHistPk;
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