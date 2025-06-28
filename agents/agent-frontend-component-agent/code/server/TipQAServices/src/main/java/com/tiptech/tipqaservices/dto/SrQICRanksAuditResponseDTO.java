/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SrQicRanksAudit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author cbp
 */
public class SrQICRanksAuditResponseDTO extends BaseDTO{
     private List<SrQicRanksAudit> srQICRanksAuditList;

    public List<SrQicRanksAudit> getSrQICRanksAuditList() {
        return srQICRanksAuditList;
    }

    public void setSrQICRanksAuditList(List<SrQicRanksAudit> srQICRanksAuditList) {
        this.srQICRanksAuditList = srQICRanksAuditList;
    }  
}
