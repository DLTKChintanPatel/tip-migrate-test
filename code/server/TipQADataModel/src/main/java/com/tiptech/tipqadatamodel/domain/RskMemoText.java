package com.tiptech.tipqadatamodel.domain;


import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import java.sql.Clob;


public class RskMemoText extends DomainBase implements MemoTextIntfc {
    private long rskMemoTextPk;
    private long mtsn;
    private String RStatus;
    private String businessUnit;
    private Clob memoText;

    public RskMemoText() {
    }

    public RskMemoText(long rskMemoTextPk, long mtsn, String RStatus, String businessUnit) {
        this.rskMemoTextPk = rskMemoTextPk;
        this.mtsn = mtsn;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
    }

    public RskMemoText(long rskMemoTextPk, long mtsn, String RStatus, String businessUnit, Clob memoText) {
        this.rskMemoTextPk = rskMemoTextPk;
        this.mtsn = mtsn;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
        this.memoText = memoText;
    }

    public long getRskMemoTextPk() {
        return rskMemoTextPk;
    }

    public void setRskMemoTextPk(long rskMemoTextPk) {
        this.rskMemoTextPk = rskMemoTextPk;
    }

    public long getMtsn() {
        return this.mtsn;
    }

    public void setMtsn(long mtsn) {
        this.mtsn = mtsn;
    }

    public String getRStatus() {
        return this.RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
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

    @Override
    public long getPk() {
        return getRskMemoTextPk();
    }

    @Override
    public void setPk(Long pk) {
        this.setRskMemoTextPk(pk);
    }
}