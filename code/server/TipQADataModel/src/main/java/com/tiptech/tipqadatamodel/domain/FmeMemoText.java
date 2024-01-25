// LINT_TAG D0368790EBF0713076208F64062749BDE66CCDE4F890B73E1463F0E5D9D0D54E
package com.tiptech.tipqadatamodel.domain;


import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import java.sql.Clob;


public class FmeMemoText extends DomainBase implements MemoTextIntfc {
    private long fmeMemoTextPk;
    private long mtsn;
    private String RStatus;
    private String businessUnit;
    private Clob memoText;

    public FmeMemoText() {
    }

    public FmeMemoText(long fmeMemoTextPk, long mtsn, String RStatus, String businessUnit) {
        this.fmeMemoTextPk = fmeMemoTextPk;
        this.mtsn = mtsn;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
    }

    public FmeMemoText(long fmeMemoTextPk, long mtsn, String RStatus, String businessUnit, Clob memoText) {
        this.fmeMemoTextPk = fmeMemoTextPk;
        this.mtsn = mtsn;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
        this.memoText = memoText;
    }

    public long getFmeMemoTextPk() {
        return fmeMemoTextPk;
    }

    public void setFmeMemoTextPk(long fmeMemoTextPk) {
        this.fmeMemoTextPk = fmeMemoTextPk;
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
        return getFmeMemoTextPk();
    }

    @Override
    public void setPk(Long pk) {
        this.setFmeMemoTextPk(pk);
    }
}