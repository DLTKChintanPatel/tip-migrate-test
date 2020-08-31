// LINT_TAG D3FE5ACD72860F70B48A30B97EE27DD51BB704495E1443F994B204B4DBEEC31F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class CheckOutToTransScreenInfoObj {
    private String newToolType;
    private String newStockRoom;
    private String commentsText;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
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
