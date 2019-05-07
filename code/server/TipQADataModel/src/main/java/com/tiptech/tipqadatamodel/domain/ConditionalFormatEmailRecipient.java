// LINT_TAG DA3EDD2DAAD8A940701C9BFDF60329EA8FB35841193551C3011785740F609128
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

public class ConditionalFormatEmailRecipient extends DomainBase {

    private String ownerId;
    private String formatName;
    private String moduleType;
    private String loginId;
    private String revisedBy;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date dateRevised;
    private Long conditionalFormatEmailRecipientPk;

    public ConditionalFormatEmailRecipient() {
    }

    public String getOwnerId() {
        return ownerId;
    }

    public void setOwnerId(String ownerId) {
        this.ownerId = ownerId;
    }

    public String getFormatName() {
        return formatName;
    }

    public void setFormatName(String formatName) {
        this.formatName = formatName;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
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

    public Long getConditionalFormatEmailRecipientPk() {
        return conditionalFormatEmailRecipientPk;
    }

    public void setConditionalFormatEmailRecipientPk(Long conditionalFormatEmailRecipientPk) {
        this.conditionalFormatEmailRecipientPk = conditionalFormatEmailRecipientPk;
    }
}
