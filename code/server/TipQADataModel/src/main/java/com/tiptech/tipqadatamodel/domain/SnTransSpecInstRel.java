// LINT_TAG 23A161446E4DE90F59FCF3969AF6E0F01007F92D8C5A4DD1BB3F9DB40F77AC98
package com.tiptech.tipqadatamodel.domain;

public class SnTransSpecInstRel extends DomainBase{
    private long snTransSpecInstRelPk;
    private long snsn;
    private long snrev;
    private String businessUnit;
    private Long specInstSn;
    private Long specInstRev;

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
    
    
}
