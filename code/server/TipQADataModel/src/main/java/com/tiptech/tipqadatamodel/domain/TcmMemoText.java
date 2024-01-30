// LINT_TAG 142847CFD176016506C411985C8B47C723BF0C0DCFBEE92DA153548E424B9CEE
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import java.sql.Clob;

public class TcmMemoText extends DomainBase implements MemoTextIntfc{

    private long mtsn;
    private Clob memoText;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;
    private long tcmMemoTextPk;

    public TcmMemoText() {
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

    public long getTcmMemoTextPk() {
        return tcmMemoTextPk;
    }

    public void setTcmMemoTextPk(long tcmMemoTextPk) {
        this.tcmMemoTextPk = tcmMemoTextPk;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    
    @Override
    public long getPk() {
        throw new UnsupportedOperationException("Not supported yet.");
    }

    @Override
    public void setPk(Long pk) {
        throw new UnsupportedOperationException("Not supported yet.");
    }

}
