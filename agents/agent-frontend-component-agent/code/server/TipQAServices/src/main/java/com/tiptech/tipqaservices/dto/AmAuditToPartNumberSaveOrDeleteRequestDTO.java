// LINT_TAG E00B03476481E74A11FBD41F462606AB34AE427005CC15F3D78A25BF035E1A93
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmAuditToPn;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class AmAuditToPartNumberSaveOrDeleteRequestDTO extends BaseDTO{
    private List<AmAuditToPn> amAuditToPnList;
    private long amsn;

    public List<AmAuditToPn> getAmAuditToPnList() {
        return amAuditToPnList;
    }

    public void setAmAuditToPnList(List<AmAuditToPn> amAuditToPnList) {
        this.amAuditToPnList = amAuditToPnList;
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
        if (this.getAmAuditToPnList() == null) {
            String message = "Audit Identification request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getAmAuditToPnList();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "AmAuditToPartNumberSaveOrDeleteRequestDTO{" + "amAuditToPnList=" + amAuditToPnList + ", amsn=" + amsn + '}';
    }
    
    
    
}
