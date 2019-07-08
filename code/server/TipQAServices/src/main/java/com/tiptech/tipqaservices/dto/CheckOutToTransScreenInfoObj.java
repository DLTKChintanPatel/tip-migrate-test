// LINT_TAG 6BE22B959717789DCF6A80F50DD67C181E7CEC5246759078D235E54FCAFB180C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class CheckOutToTransScreenInfoObj {
    private String newToolType;
    private String newStockRoom;
    private String commentsText;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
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
