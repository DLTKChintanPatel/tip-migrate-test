// LINT_TAG E331F65096A1B0491F8263E26C54E030FBEF1E30BEA55FDAD59879370E707119
package com.tiptech.tipqadatamodel.domain;

public class SnTransSpecInstRel extends DomainBase{
    private long snTransSpecInstRelPk;
    private long snsn;
    private long snrev;
    private String businessUnit;
    private Long specInstSn;
    private Long specInstRev;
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
