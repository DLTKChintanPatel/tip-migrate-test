// LINT_TAG 8BC6B22AD97F1E20C4FA1117025E1907DFF4FE9EC88BE684AAE9DF38C3CB79EB

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;


public class GtTransactionInTransferInDTO {
    private String location; // GT_LOCATION
    
    private String toolNum; //GT_Trans_USE
    private String inToolType;
    
    // Additional Fields
    private long gtMasterPk;
    private long gtTransUsePk;
    private Long frequency;
    private String frequencyType;
    private String gtype;
    private String stockRoom;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date calDueDate;
    private long inQty;
    private String commentInText;
    @JsonSerialize(using= JsonDateSerializer.class)
    @JsonDeserialize(using= JsonDateDeserializer.class)
    private Date inDate;

    public void setInDate(Date inDate) {
        this.inDate = inDate;
    }

    public Date getInDate() {
        return inDate;
    }

    public GtTransactionInTransferInDTO() {
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getInToolType() {
        return inToolType;
    }

    public void setInToolType(String inToolType) {
        this.inToolType = inToolType;
    }

    public long getGtMasterPk() {
        return gtMasterPk;
    }

    public void setGtMasterPk(long gtMasterPk) {
        this.gtMasterPk = gtMasterPk;
    }

    public long getGtTransUsePk() {
        return gtTransUsePk;
    }

    public void setGtTransUsePk(long gtTransUsePk) {
        this.gtTransUsePk = gtTransUsePk;
    }

    public Long getFrequency() {
        return frequency;
    }

    public void setFrequency(Long frequency) {
        this.frequency = frequency;
    }

    public String getFrequencyType() {
        return frequencyType;
    }

    public void setFrequencyType(String frequencyType) {
        this.frequencyType = frequencyType;
    }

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

    public Date getCalDueDate() {
        return calDueDate;
    }

    public void setCalDueDate(Date calDueDate) {
        this.calDueDate = calDueDate;
    }

    public long getInQty() {
        return inQty;
    }

    public void setInQty(long inQty) {
        this.inQty = inQty;
    }

    public String getCommentInText() {
        return commentInText;
    }

    public void setCommentInText(String commentInText) {
        this.commentInText = commentInText;
    }
    
}
