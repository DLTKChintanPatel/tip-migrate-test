// LINT_TAG 8F5731136F6BBD9BAC85F7F68247ED064D100425C08888BE2CFA2731C07BAE96
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;
import com.tiptech.tipqadatamodel.domain.AmAuditToProc;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class AmAuditToProcessCodeSaveOrDeleteRequestDTO  extends BaseDTO{
    
    private List<AmAuditToProc> amAuditToProcessCode;
    private long amsn;

    public List<AmAuditToProc> getAmAuditToProcessCode() {
        return amAuditToProcessCode;
    }

    public void setAmAuditToProcessCode(List<AmAuditToProc> amAuditToProcessCode) {
        this.amAuditToProcessCode = amAuditToProcessCode;
    }

    public long getAmsn() {
        return amsn;
    }

    public void setAmsn(long amsn) {
        this.amsn = amsn;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getAmAuditToProcessCode() == null) {
            String message = "AM Audit to Process Code Save or Delete request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getAmAuditToProcessCode();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "AmAuditToProcessCodeSaveOrDeleteRequestDTO{" + "amAuditToProcessCode=" + amAuditToProcessCode + ", amsn=" + amsn + '}';
    }
    
    
    
}
