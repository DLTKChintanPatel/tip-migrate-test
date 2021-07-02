// LINT_TAG 14C49C7EDFBB81C228D0FF0A6EBCAE3E7D581F674F88218B8C9CC8DE7D805331
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.sql.Blob;
import java.util.Date;

public class GCharManagementDrawing extends DomainBase {
    private long gCharManagementDrawingPk;
    private long gCharManagementPk;
    private String businessUnit;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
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
