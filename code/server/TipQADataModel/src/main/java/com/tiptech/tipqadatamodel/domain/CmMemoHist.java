// LINT_TAG 664CB84C2BC4D28ADDF5519E0E8CA581903C975173C438061CE1982300ED4950
package com.tiptech.tipqadatamodel.domain;

import java.sql.Clob;

public class CmMemoHist extends DomainBase {
    private long cmMemoHistPk;
    private long mtsn;
    private String businessUnit;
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
