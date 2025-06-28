// LINT_TAG 3356C4ADC1370156CAF7ABE8456C6BC4FCD15181E32E31A0E431CCD716B74246
package com.tiptech.tipqadatamodel.domain;

public class CaAssociatedParts extends DomainBase {
    private long caAssociatedPartsPk;
    private long casn;
    private String partNumber;
    private String businessUnit;

    public long getCaAssociatedPartsPk() {
        return caAssociatedPartsPk;
    }

    public void setCaAssociatedPartsPk(long caAssociatedPartsPk) {
        this.caAssociatedPartsPk = caAssociatedPartsPk;
    }

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
