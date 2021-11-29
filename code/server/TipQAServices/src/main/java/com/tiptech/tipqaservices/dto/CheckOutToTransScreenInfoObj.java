// LINT_TAG 7F2341715AEB3AE11C33ACA89A98F1D6790DFA3E831094C82CBB65CAF006C972
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class CheckOutToTransScreenInfoObj {
    private String newToolType;
    private String newStockRoom;
    private String commentsText;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateTransferOut;

    public String getNewToolType() {
        return newToolType;
    }

    public void setNewToolType(String newToolType) {
        this.newToolType = newToolType;
    }

    public String getNewStockRoom() {
        return newStockRoom;
    }

    public void setNewStockRoom(String newStockRoom) {
        this.newStockRoom = newStockRoom;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public Date getDateTransferOut() {
        return dateTransferOut;
    }

    public void setDateTransferOut(Date dateTransferOut) {
        this.dateTransferOut = dateTransferOut;
    }
    
    
}
