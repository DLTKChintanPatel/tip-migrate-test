/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author avmin
 */
public class SnTransSpecInstRel{
    private long snsn;
    private long snrev;
    private String businessUnit;
    private Long specInstSn;
    private Long specInstRev;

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
