// LINT_TAG F5087EDE001A883F57438288D39FDF1BAFE77D4F8A82400978C4C5B5F31B26B3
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
@Table(name = "TCM_MEMO_HIST")
public class TcmMemoHist extends DomainBase implements MemoTextIntfc{

    @Column(name = "MTSN", nullable = false)
    private long mtsn;
    @Lob
    @Column(name = "MEMO_TEXT")
    private Clob memoText;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TCM_MEMO_HIST_PK")
    private long tcmMemoHistPk;

    public TcmMemoHist() {
    }

    public long getMtsn() {
        return mtsn;
    }

    public void setMtsn(long mtsn) {
        this.mtsn = mtsn;
    }

    public Clob getMemoText() {
        return memoText;
    }

    public void setMemoText(Clob memoText) {
        this.memoText = memoText;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getTcmMemoHistPk() {
        return tcmMemoHistPk;
    }

    public void setTcmMemoHistPk(long tcmMemoHistPk) {
        this.tcmMemoHistPk = tcmMemoHistPk;
    }
    
    public String getRStatus() {
        return "A";
    }

    public void setRStatus(String RStatus) {
        // do nothing
    }
    
    public long getPk() {
        return getTcmMemoHistPk();
    }

    public void setPk(Long pk) {
        this.setTcmMemoHistPk(pk);
    }

}