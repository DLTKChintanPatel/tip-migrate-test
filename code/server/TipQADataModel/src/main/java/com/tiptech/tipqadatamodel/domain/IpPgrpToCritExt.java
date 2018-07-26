// LINT_TAG 7C3D4CB705CF299A10107A60F2DF7AF2A9EBBA66D618A3FBA35503137F04FCE9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

/**
 *
 * @author aef
 */
public class IpPgrpToCritExt implements java.io.Serializable{
    
    private long ipPgrpToCritPk;
    private String revisedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateRevised;
    private String RStatus;

    public IpPgrpToCritExt() {
    }
    
    public long getIpPgrpToCritPk() {
        return ipPgrpToCritPk;
    }

    public void setIpPgrpToCritPk(long ipPgrpToCritPk) {
        this.ipPgrpToCritPk = ipPgrpToCritPk;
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

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
    
}
