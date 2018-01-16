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
    
    
    
    
}
