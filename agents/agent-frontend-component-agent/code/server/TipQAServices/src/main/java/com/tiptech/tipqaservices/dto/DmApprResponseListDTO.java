/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmAppr;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author CSD5601
 */
public class DmApprResponseListDTO extends BaseDTO{
    
    private List<DmAppr> dmApprList;

    public List<DmAppr> getDmApprList() {
        return dmApprList;
    }

    public void setDmApprList(List<DmAppr> dmApprList) {
        this.dmApprList = dmApprList;
    }
    
    
}
