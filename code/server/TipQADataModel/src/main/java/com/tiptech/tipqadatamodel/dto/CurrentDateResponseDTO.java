// LINT_TAG BA5EDB5E02D1366FA7038ED3BA12BE228C05880C757160D18AD8810649CCB406
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
/**
 *
 * @author aef
 */
public class CurrentDateResponseDTO extends BaseDTO implements java.io.Serializable{
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @JsonSerialize(using= UTCDateSerializer.class)
    private Date currentDate;

    public Date getCurrentDate() {
        return currentDate;
    }

    public void setCurrentDate(Date currentDate) {
        this.currentDate = currentDate;
    }
    
}
