// LINT_TAG E331F65096A1B0491F8263E26C54E030FBEF1E30BEA55FDAD59879370E707119
package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "SN_TRANS_SPEC_INST_REL")
public class SnTransSpecInstRel extends DomainBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SN_TRANS_SPEC_INST_REL_PK")
    private long snTransSpecInstRelPk;
    @Column(name = "SNSN", nullable = false)
    private long snsn;
    @Column(name = "REVISION", nullable = false)
    private long snrev;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "SPEC_INST_SN", nullable = false)
    private Long specInstSn;
    @Column(name = "SPEC_INST_REV", nullable = false)
    private Long specInstRev;
    @Column(name = "ORG_BUSINESS_UNIT", length = 3)
    private String orgGusinessUnit;

    public SnTransSpecInstRel() {
        super();
    }

    public long getSnTransSpecInstRelPk() {
        return snTransSpecInstRelPk;
    }

    public void setSnTransSpecInstRelPk(long snTransSpecInstRelPk) {
        this.snTransSpecInstRelPk = snTransSpecInstRelPk;
    }

    public long getSnsn(){
        return snsn;
    }

    public void setSnsn(long snsn){
        this.snsn = snsn;
    }

    public long getSnrev(){
        return snrev;
    }

    public void setSnrev(long snrev){
        this.snrev = snrev;
    }

    public String getBusinessUnit(){
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit){
        this.businessUnit = businessUnit;
    }

    public Long getSpecInstSn(){
        return specInstSn;
    }

    public void setSpecInstSn(Long specInstSn){
        this.specInstSn = specInstSn;
    }

    public Long getSpecInstRev(){
        return specInstRev;
    }

    public void setSpecInstRev(Long specInstRev){
        this.specInstRev = specInstRev;
    }

    public String getOrgGusinessUnit() {
        return orgGusinessUnit;
    }

    public void setOrgGusinessUnit(String orgGusinessUnit) {
        this.orgGusinessUnit = orgGusinessUnit;
    }
}