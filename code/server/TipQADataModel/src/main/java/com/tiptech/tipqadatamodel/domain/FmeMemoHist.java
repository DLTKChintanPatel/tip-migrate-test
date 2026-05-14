// LINT_TAG D567F8D8A4A1F8C9C651467A8B47D931D121E5B3E66DFE9F33553636C316178E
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
@Table(name = "FME_MEMO_HIST")
public class FmeMemoHist extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "FME_MEMO_HIST_PK")
    private long fmeMemoHistPk;
    @Column(name = "MTSN", nullable = false)
    private long mtsn;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Lob
    @Column(name = "MEMO_TEXT")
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