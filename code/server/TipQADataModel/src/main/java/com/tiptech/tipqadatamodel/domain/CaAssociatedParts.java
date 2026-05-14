// LINT_TAG 3356C4ADC1370156CAF7ABE8456C6BC4FCD15181E32E31A0E431CCD716B74246
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "CA_ASSOCIATED_PARTS")
public class CaAssociatedParts extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CA_ASSOCIATED_PARTS_PK")
    private long caAssociatedPartsPk;
    @Column(name = "CASN", nullable = false)
    private long casn;
    @Column(name = "PART_NUMBER", nullable = false, length = 50)
    private String partNumber;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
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