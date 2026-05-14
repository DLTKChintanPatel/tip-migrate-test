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
@Table(name = "RSK_MEMO_TEXT")
public class RskMemoText extends DomainBase implements MemoTextIntfc {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "RSK_MEMO_TEXT_PK")
    private long rskMemoTextPk;
    @Column(name = "MTSN", nullable = false)
    private long mtsn;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Lob
    @Column(name = "MEMO_TEXT")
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