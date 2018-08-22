/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class WoOpStepResultTextDTO extends WoOpStepResultDTO{
    private String text;
    private boolean textEdited;

    public boolean isTextEdited() {
        return textEdited;
    }

    public void setTextEdited(boolean textEdited) {
        this.textEdited = textEdited;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

}
