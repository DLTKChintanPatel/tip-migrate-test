// LINT_TAG 664CB84C2BC4D28ADDF5519E0E8CA581903C975173C438061CE1982300ED4950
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
@Table(name = "CM_MEMO_HIST")
public class CmMemoHist extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CM_MEMO_HIST_PK")
    private long cmMemoHistPk;
    @Column(name = "MTSN", nullable = false)
    private long mtsn;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Lob
    @Column(name = "MEMO_TEXT")
    private Clob memoText;

    public long getCmMemoHistPk() {
        return cmMemoHistPk;
    }

    public void setCmMemoHistPk(long cmMemoHistPk) {
        this.cmMemoHistPk = cmMemoHistPk;
    }

    public long getMtsn() {
        return mtsn;
    }

    public void setMtsn(long mtsn) {
        this.mtsn = mtsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Clob getMemoText() {
        return memoText;
    }

    public void setMemoText(Clob memoText) {
        this.memoText = memoText;
    }

}