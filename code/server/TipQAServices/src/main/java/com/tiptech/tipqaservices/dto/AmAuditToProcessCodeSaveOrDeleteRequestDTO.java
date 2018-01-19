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
    
}
