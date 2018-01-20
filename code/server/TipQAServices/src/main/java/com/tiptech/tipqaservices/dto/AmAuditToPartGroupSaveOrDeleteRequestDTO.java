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
   
   
    
}
