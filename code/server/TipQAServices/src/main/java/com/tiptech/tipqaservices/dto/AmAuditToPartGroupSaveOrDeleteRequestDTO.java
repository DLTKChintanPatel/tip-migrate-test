// LINT_TAG 956C455334D583E6185F4798FAA57F000EC661BA96094A911DB409681FE4B147
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmAuditToPgrp;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class AmAuditToPartGroupSaveOrDeleteRequestDTO extends BaseDTO{
    
   private List<AmAuditToPgrp> amAuditToPartGrp;
   private long amsn;

    public List<AmAuditToPgrp> getAmAuditToPartGrp() {
        return amAuditToPartGrp;
    }

    public void setAmAuditToPartGrp(List<AmAuditToPgrp> amAuditToPartGrp) {
        this.amAuditToPartGrp = amAuditToPartGrp;
    }

    public long getAmsn() {
        return amsn;
    }

    public void setAmsn(long amsn) {
        this.amsn = amsn;
    }
   
    @Override
   public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getAmAuditToPartGrp() == null) {
            String message = "AM Audit to Part Group Save or Delete request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getAmAuditToPartGrp();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "AmAuditToPartGroupSaveOrDeleteRequestDTO{" + "amAuditToPartGrp=" + amAuditToPartGrp + ", amsn=" + amsn + '}';
    }
   
   
    
}
