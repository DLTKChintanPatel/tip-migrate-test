// LINT_TAG 1601302B774220BF1AEE64732A9086B8F0E2E7D8C6E1964439CD068E11EF5777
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

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "CONDTNL_FRMT_EMAIL_RCPNT")
public class ConditionalFormatEmailRecipient extends DomainBase {

    @Column(name = "OWNER_ID", nullable = false, length = 8)
    private String ownerId;
    @Column(name = "FORMAT_NAME", nullable = false, length = 255)
    private String formatName;
    @Column(name = "MODULE_TYPE", nullable = false, length = 20)
    private String moduleType;
    @Column(name = "LOGIN_ID", nullable = false, length = 8)
    private String loginId;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 8)
    private Date dateRevised;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CONDTNL_FRMT_EMAIL_RCPNT_PK")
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