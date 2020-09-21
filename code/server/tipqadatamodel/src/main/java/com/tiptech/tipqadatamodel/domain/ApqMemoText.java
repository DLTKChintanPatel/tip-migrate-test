package com.tiptech.tipqadatamodel.domain;


import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import java.sql.Clob;


public class ApqMemoText extends DomainBase implements MemoTextIntfc {
    private long apqMemoTextPk;
    private long mtsn;
    private String RStatus;
    private String businessUnit;
    private Clob memoText;

    public ApqMemoText() {
    }

    public ApqMemoText(long apqMemoTextPk, long mtsn, String RStatus, String businessUnit) {
        this.apqMemoTextPk = apqMemoTextPk;
        this.mtsn = mtsn;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
    }

    public ApqMemoText(long apqMemoTextPk, long mtsn, String RStatus, String businessUnit, Clob memoText) {
        this.apqMemoTextPk = apqMemoTextPk;
        this.mtsn = mtsn;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
        this.memoText = memoText;
    }

    public long getApqMemoTextPk() {
        return apqMemoTextPk;
    }

    public void setApqMemoTextPk(long apqMemoTextPk) {
        this.apqMemoTextPk = apqMemoTextPk;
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
        return getApqMemoTextPk();
    }

    @Override
    public void setPk(Long pk) {
        this.setApqMemoTextPk(pk);
    }
}