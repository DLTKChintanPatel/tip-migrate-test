// LINT_TAG AD6BBF70616630322684FDA49EB74966544D568CC18CC4920E0C18F8209C3869
package com.tiptech.tipqadatamodel.domain;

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
@Table(name = "APQ_MEMO_HIST")
public class ApqMemoHist extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "APQ_MEMO_HIST_PK")
    private long apqMemoHistPk;
    @Column(name = "MTSN", nullable = false)
    private long mtsn;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Lob
    @Column(name = "MEMO_TEXT")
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