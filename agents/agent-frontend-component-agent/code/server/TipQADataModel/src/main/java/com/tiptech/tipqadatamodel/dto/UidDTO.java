/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class UidDTO {

    private String storedUid;
    private String rawUid;
    private String concatenatedUid;

    public UidDTO () {
    }

    public String getStoredUid () {
        return storedUid;
    }

    public void setStoredUid ( String storedUid ) {
        this.storedUid = storedUid;
    }

    public String getRawUid () {
        return rawUid;
    }

    public void setRawUid ( String rawUid ) {
        this.rawUid = rawUid;
    }

    public String getConcatenatedUid () {
        return concatenatedUid;
    }

    public void setConcatenatedUid ( String concatenatedUid ) {
        this.concatenatedUid = concatenatedUid;
    }

}
