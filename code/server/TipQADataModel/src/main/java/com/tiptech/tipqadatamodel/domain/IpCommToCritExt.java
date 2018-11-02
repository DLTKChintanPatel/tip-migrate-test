// LINT_TAG 97BE2BB6DE66013ED8DBFD23D15000A4717141E0BE040A309E5B5A5A668B209E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class IpCommToCritExt extends DomainBase{
    
    private long ipCommToCritPk;
    private String revisedBy;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevised;
    private String rStatus;

    public IpCommToCritExt() {
    }

    public IpCommToCritExt(long ipCommToCritPk, String revisedBy, Date dateRevised, String rStatus) {
        this.ipCommToCritPk = ipCommToCritPk;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.rStatus = rStatus;
    }

    public long getIpCommToCritPk() {
        return ipCommToCritPk;
    }

    public void setIpCommToCritPk(long ipCommToCritPk) {
        this.ipCommToCritPk = ipCommToCritPk;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }
    
    
}
