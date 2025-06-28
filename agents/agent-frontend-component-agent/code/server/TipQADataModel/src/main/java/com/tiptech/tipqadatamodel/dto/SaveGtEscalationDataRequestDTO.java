package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.GtPreventMaintenance;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;


import java.util.Date;
import java.util.List;

public class SaveGtEscalationDataRequestDTO extends BaseDTO {
    private String gtype;
    private String stockRoom;
    private String toolNum;
    private String businessUnit;
    private String escCalibLoginid;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date escCalibDate;
    private String escTransLoginid;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date escTransDate;
    private GtMaster gtMaster;
    private List<GtPreventMaintenance> gtPreventMaintenances;
    private boolean escalationModified;


    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getEscCalibLoginid() {
        return escCalibLoginid;
    }

    public void setEscCalibLoginid(String escCalibLoginid) {
        this.escCalibLoginid = escCalibLoginid;
    }

    public Date getEscCalibDate() {
        return escCalibDate;
    }

    public void setEscCalibDate(Date escCalibDate) {
        this.escCalibDate = escCalibDate;
    }

    public String getEscTransLoginid() {
        return escTransLoginid;
    }

    public void setEscTransLoginid(String escTransLoginid) {
        this.escTransLoginid = escTransLoginid;
    }

    public Date getEscTransDate() {
        return escTransDate;
    }

    public void setEscTransDate(Date escTransDate) {
        this.escTransDate = escTransDate;
    }

    public GtMaster getGtMaster() {
        return gtMaster;
    }

    public void setGtMaster(GtMaster gtMaster) {
        this.gtMaster = gtMaster;
    }

    public List<GtPreventMaintenance> getGtPreventMaintenances() {
        return gtPreventMaintenances;
    }

    public void setGtPreventMaintenances(List<GtPreventMaintenance> gtPreventMaintenances) {
        this.gtPreventMaintenances = gtPreventMaintenances;
    }

    public boolean isEscalationModified() {
        return escalationModified;
    }

    public void setEscalationModified(boolean escalationModified) {
        this.escalationModified = escalationModified;
    }
}
