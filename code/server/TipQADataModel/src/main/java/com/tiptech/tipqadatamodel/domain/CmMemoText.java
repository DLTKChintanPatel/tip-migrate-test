// LINT_TAG 3FC0DF348F5F9FA57C166150E0B62E32D96F99A8BCC77E1DDEEA81BBDF0DBA6F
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
@Table(name = "CM_MEMO_TEXT")
public class CmMemoText extends DomainBase implements MemoTextIntfc {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CM_MEMO_TEXT_PK")
    private long cmMemoTextPk;
    @Column(name = "MTSN", nullable = false)
    private long mtsn;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Lob
    @Column(name = "MEMO_TEXT")
    private Clob memoText;

    public CmMemoText() {}

    public CmMemoText(long cmMemoTextPk, long mtsn, String RStatus, String businessUnit, Clob memoText) {
        this.cmMemoTextPk = cmMemoTextPk;
        this.mtsn = mtsn;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
        this.memoText = memoText;
    }


    public CmMemoText(long cmMemoTextPk, long mtsn, String RStatus, String businessUnit) {
        this.cmMemoTextPk = cmMemoTextPk;
        this.mtsn = mtsn;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
    }


    public long getCmMemoTextPk() {
        return cmMemoTextPk;
    }

    public void setCmMemoTextPk(long cmMemoTextPk) {
        this.cmMemoTextPk = cmMemoTextPk;
    }

    @Override
    public long getMtsn() {
        return mtsn;
    }

    @Override
    public void setMtsn(long mtsn) {
        this.mtsn = mtsn;
    }

    @Override
    public String getRStatus() {
        return RStatus;
    }

    @Override
    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @Override
    public Clob getMemoText() {
        return memoText;
    }

    @Override
    public void setMemoText(Clob memoText) {
        this.memoText = memoText;
    }

    @Override
    public long getPk() {
        return getCmMemoTextPk();
    }

    @Override
    public void setPk(Long pk) {
        this.setCmMemoTextPk(pk);
    }
}