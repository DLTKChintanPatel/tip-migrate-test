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
    
    
}
