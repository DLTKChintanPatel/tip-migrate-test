// LINT_TAG 4DF79694121108EF1C0B16957920BB0567E7BE4AC6BFDF1EC9EAB44E63C57DB3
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

/**
 *
 * @author Dhaivat
 */
public class IpCommToCritExt extends DomainBase{
    private IpCommToCritExtId ipCommToCritExtId;
    
    private long ipCommToCritPk;
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;
    private String rStatus;

    public IpCommToCritExt() {
        this.ipCommToCritExtId = new IpCommToCritExtId();
    }

    public IpCommToCritExt(long ipCommToCritPk, String revisedBy, Date dateRevised, String rStatus) {
        this.ipCommToCritPk = ipCommToCritPk;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.rStatus = rStatus;
        this.ipCommToCritExtId = new IpCommToCritExtId();
        this.ipCommToCritExtId.setIpCommToCritPk(ipCommToCritPk);
    }

    public long getIpCommToCritPk() {
        return ipCommToCritPk;
    }

    public void setIpCommToCritPk(long ipCommToCritPk) {
        this.ipCommToCritPk = ipCommToCritPk;
        this.ipCommToCritExtId.setIpCommToCritPk(ipCommToCritPk);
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

    public IpCommToCritExtId getIpCommToCritExtId() {
        return ipCommToCritExtId;
    }

    public void setIpCommToCritExtId(IpCommToCritExtId ipCommToCritExtId) {
        this.ipCommToCritExtId = ipCommToCritExtId;
        this.ipCommToCritPk = this.ipCommToCritExtId.getIpCommToCritPk();
    }
}
