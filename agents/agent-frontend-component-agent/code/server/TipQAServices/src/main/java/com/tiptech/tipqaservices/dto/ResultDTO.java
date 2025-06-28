// LINT_TAG CB2788346B8A3A0EC8C175CC1DD7E2F6BABCBCD61778513FDB633E98235421EA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;
import com.tiptech.tipqadatamodel.domain.DmNotifications;

/**
 *
 * @author Paul
 */
public class ResultDTO extends BaseDTO {

    private boolean success;
    private Long pkValue;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;
    private String revisedBy;
    private List<DmNotifications> dmNotifications;

    public ResultDTO() {
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public Long getPkValue() {
        return pkValue;
    }

    public void setPkValue(Long pkValue) {
        this.pkValue = pkValue;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public List<DmNotifications> getDmNotifications() {
        return dmNotifications;
    }

    public void setDmNotifications(List<DmNotifications> dmNotifications) {
        this.dmNotifications = dmNotifications;
    }
}
