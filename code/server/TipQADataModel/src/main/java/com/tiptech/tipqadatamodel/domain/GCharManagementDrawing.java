// LINT_TAG 90360048D1B45B83DBC2D671D0A0C6F6A2A7E1FDD3DD4573B0F1F888ECE16FC8
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.sql.Blob;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_CHAR_MANAGEMENT_DRAWING")
public class GCharManagementDrawing extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_CHAR_MANAGEMENT_DRAWING_PK")
    private long gCharManagementDrawingPk;
    @Column(name = "G_CHAR_MANAGEMENT_PK", nullable = false)
    private long gCharManagementPk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", nullable = false, length = 7)
    private Date dateModified;
    @Column(name = "WHO_MODIFIED", nullable = false, length = 8)
    private String whoModified;
    @Column(name = "FILE_NAME", length = 255)
    private String fileName;
    @Lob
    @Column(name = "DRAWING_FILE", nullable = false)
    private Blob drawingFile;

    public long getgCharManagementDrawingPk() {
        return gCharManagementDrawingPk;
    }

    public void setgCharManagementDrawingPk(long gCharManagementDrawingPk) {
        this.gCharManagementDrawingPk = gCharManagementDrawingPk;
    }

    public long getgCharManagementPk() {
        return gCharManagementPk;
    }

    public void setgCharManagementPk(long gCharManagementPk) {
        this.gCharManagementPk = gCharManagementPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public Blob getDrawingFile() {
        return drawingFile;
    }

    public void setDrawingFile(Blob drawingFile) {
        this.drawingFile = drawingFile;
    }
}