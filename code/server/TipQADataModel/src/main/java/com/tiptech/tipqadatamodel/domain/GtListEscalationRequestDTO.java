package com.tiptech.tipqadatamodel.domain;



import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;

public class GtListEscalationRequestDTO extends BaseDTO {
    private String gtype;
    private String stockRoom;
    private String toolNum;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date escCalibDate;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date escTransDate;
    private String businessUnit;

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

    public Date getEscCalibDate() {
        return escCalibDate;
    }

    public void setEscCalibDate(Date escCalibDate) {
        this.escCalibDate = escCalibDate;
    }

    public Date getEscTransDate() {
        return escTransDate;
    }

    public void setEscTransDate(Date escTransDate) {
        this.escTransDate = escTransDate;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @Override
    public String toString() {
        return "GtListEscalationRequestDTO{" +
                "gtype='" + gtype + '\'' +
                ", stockRoom='" + stockRoom + '\'' +
                ", toolNum='" + toolNum + '\'' +
                ", escCalibDate=" + escCalibDate +
                ", escTransDate=" + escTransDate +
                ", businessUnit='" + businessUnit + '\'' +
                '}';
    }
}
