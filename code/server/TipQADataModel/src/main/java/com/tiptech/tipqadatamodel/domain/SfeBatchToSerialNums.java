// LINT_TAG 5621DFB605EB0F08E818E2A28C3185D049B9E33A5D77EBA959567325FDE89E41
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;


public class SfeBatchToSerialNums extends DomainBase {
    private long sfeBatchToSerialNumsPk;
    private long sfeBatchRecordsPk;
    private long gSerialAssignPk;
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    private String rStatus;

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public long getSfeBatchToSerialNumsPk() {
        return sfeBatchToSerialNumsPk;
    }

    public void setSfeBatchToSerialNumsPk(long sfeBatchToSerialNumsPk) {
        this.sfeBatchToSerialNumsPk = sfeBatchToSerialNumsPk;
    }

    public long getSfeBatchRecordsPk() {
        return sfeBatchRecordsPk;
    }

    public void setSfeBatchRecordsPk(long sfeBatchRecordsPk) {
        this.sfeBatchRecordsPk = sfeBatchRecordsPk;
    }

    public long getgSerialAssignPk() {
        return gSerialAssignPk;
    }

    public void setgSerialAssignPk(long gSerialAssignPk) {
        this.gSerialAssignPk = gSerialAssignPk;
    }
    
    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }
    @Override
    public String toString() {
        return "SfeBatchToSerialNums{" +
                "sfeBatchToSerialNumsPk=" + sfeBatchToSerialNumsPk +
                ", sfeBatchRecordsPk=" + sfeBatchRecordsPk +
                ", gSerialAssignPk=" + gSerialAssignPk +
                ", whoModified='" + whoModified + '\'' +
                ", dateModified=" + dateModified +
                ", rStatus='" + rStatus + '\'' +
                '}';
    }
}
