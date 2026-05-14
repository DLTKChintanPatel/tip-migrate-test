// LINT_TAG 76EBD349FEA197DEF575A999F84E9E9ACE3F96A5F217A4B65C15F90C04E41FBA
/*
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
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

/**
 *
 * @author Paul
 */
@Entity
@Table(name = "G_AUTO_LEVEL_EXT")
public class GAutoLevelExt {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_AUTO_LEVEL_PK")
    private long GAutoLevelPk;
    @Column(name = "REVISED_BY", nullable = false, length = 8)
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;

    // one-to-one
    @JsonIgnore
    @Transient
    private GAutoLevel gAutoLevel;

    public GAutoLevelExt() {
    }

    public long getGAutoLevelPk() {
        return GAutoLevelPk;
    }

    public void setGAutoLevelPk(long GAutoLevelPk) {
        this.GAutoLevelPk = GAutoLevelPk;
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

    public GAutoLevel getgAutoLevel() {
        return gAutoLevel;
    }

    public void setgAutoLevel(GAutoLevel gAutoLevel) {
        this.gAutoLevel = gAutoLevel;
    }
}