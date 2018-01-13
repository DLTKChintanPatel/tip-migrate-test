/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmAuditToComm;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class AmAuditToCommSaveRequestDTO {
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
    
    
    
    
}
