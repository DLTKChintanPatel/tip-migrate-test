// LINT_TAG D0368790EBF0713076208F64062749BDE66CCDE4F890B73E1463F0E5D9D0D54E
package com.tiptech.tipqadatamodel.domain;


import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import java.sql.Clob;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "FME_MEMO_TEXT")
public class FmeMemoText extends DomainBase implements MemoTextIntfc {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "FME_MEMO_TEXT_PK")
    private long fmeMemoTextPk;
    @Column(name = "MTSN", nullable = false)
    private long mtsn;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Lob
    @Column(name = "MEMO_TEXT")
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