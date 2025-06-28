// LINT_TAG 90360048D1B45B83DBC2D671D0A0C6F6A2A7E1FDD3DD4573B0F1F888ECE16FC8
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.sql.Blob;
import java.util.Date;

public class GCharManagementDrawing extends DomainBase {
    private long gCharManagementDrawingPk;
    private long gCharManagementPk;
    private String businessUnit;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String fileName;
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
