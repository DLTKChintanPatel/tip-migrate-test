// LINT_TAG DD19D5BAD0D6DBD3462C6C5FEA33B4A864CC85F431CE41B0D22A4BCF0FBE35CA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;
import com.tiptech.tipqadatamodel.domain.GtTstStationHst;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class GtTestStaionAuditTrailObj extends GtTstStationHst{
    private String subToolNumDesc;

    public GtTestStaionAuditTrailObj(Object[] element) {
        this.toolNum = (String)element[0];
        this.subToolNum = (String)element[1];
        this.whoModified = (String) element[2];
        this.dateModified = (Date) element[3];
        this.reasonModified = (String) element[4];
        this.businessUnit = (String)element[5];
        this.subToolNumDesc = (String) element[7];
    }
    
    public String getSubToolNumDesc() {
        return subToolNumDesc;
    }

    public void setSubToolNumDesc(String subToolNumDesc) {
        this.subToolNumDesc = subToolNumDesc;
    }
    
    
}
