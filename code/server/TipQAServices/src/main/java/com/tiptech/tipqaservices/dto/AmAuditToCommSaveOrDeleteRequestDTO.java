// LINT_TAG 901034D46F4197B40FD41DB1E3A1FDC496EDEAF8F0D48818C8A0A361AD09F619
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmAuditToComm;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class AmAuditToCommSaveOrDeleteRequestDTO extends BaseDTO{
    private List<AmAuditToComm> amAuditToCommList;
    private long amsn;

    public List<AmAuditToComm> getAmAuditToCommList() {
        return amAuditToCommList;
    }

    public void setAmAuditToCommList(List<AmAuditToComm> amAuditToCommList) {
        this.amAuditToCommList = amAuditToCommList;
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
        if (this.getAmAuditToCommList() == null) {
            String message = "AM Audit to Comm Save or Delete request expects a value for the following : \nReceived the values :\nAM Audit to Comm List : " + getAmAuditToCommList();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "AmAuditToCommSaveOrDeleteRequestDTO{" + "amAuditToCommList=" + amAuditToCommList + ", amsn=" + amsn + '}';
    }
    
    
       
}
