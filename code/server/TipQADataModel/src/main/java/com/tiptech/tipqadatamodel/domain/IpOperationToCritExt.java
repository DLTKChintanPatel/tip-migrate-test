// LINT_TAG 1F63B01C3E1165FBDA6DB8FAECDD6CED4F6927089771A7952798A97F499950CD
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
public class IpOperationToCritExt extends DomainBase{
    private IpOperationToCritExtId ipOperationToCritExtId;
    private Long ipOperationToCritPk;
    private String revisedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateRevised;
    private String RStatus;

    public IpOperationToCritExt() {
        this.ipOperationToCritExtId = new IpOperationToCritExtId();
    }

    public Long getIpOperationToCritPk() {
        return ipOperationToCritPk;
    }

    public void setIpOperationToCritPk(Long ipOperationToCritPk) {
        this.ipOperationToCritPk = ipOperationToCritPk;
        this.ipOperationToCritExtId.setIpOperationToCritPk(ipOperationToCritPk);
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

    public IpOperationToCritExtId getIpOperationToCritExtId() {
        return ipOperationToCritExtId;
    }

    public void setIpOperationToCritExtId(IpOperationToCritExtId ipOperationToCritExtId) {
        this.ipOperationToCritExtId = ipOperationToCritExtId;
        this.ipOperationToCritPk = this.ipOperationToCritExtId.getIpOperationToCritPk();
    }
}
