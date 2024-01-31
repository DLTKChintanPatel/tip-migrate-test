// LINT_TAG 39EE1B8A74C3834B77A2BD4B057FCB0A61A84BB38492487EC28238BBD41FCF9E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Enosis
 */
public class EmailAttachmentDTO extends BaseDTO {
    
    private byte[] bytearray;
    private String title;

    public byte[] getBytearray() {
        return bytearray;
    }

    public void setBytearray(byte[] bytearray) {
        this.bytearray = bytearray;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }
}
