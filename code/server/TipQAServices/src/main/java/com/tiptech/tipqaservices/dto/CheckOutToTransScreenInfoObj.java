// LINT_TAG 8F5354439D973D896956580DE663FA53241FC08339921F0D9F5C453ED39405B3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class CheckOutToTransScreenInfoObj {
    private String newToolType;
    private String newStockRoom;
    private String commentsText;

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
    
    
}
