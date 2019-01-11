/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.RiMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class RiMasterMassUpdateRequestDTO extends BaseDTO{
    private List<RiMaster> riMasterRecordList;
    private RiMaster massUpdateParams;

    public List<RiMaster> getRiMasterRecordList() {
        return riMasterRecordList;
    }

    public void setRiMasterRecordList(List<RiMaster> riMasterRecordList) {
        this.riMasterRecordList = riMasterRecordList;
    }

    public RiMaster getMassUpdateParams() {
        return massUpdateParams;
    }

    public void setMassUpdateParams(RiMaster massUpdateParams) {
        this.massUpdateParams = massUpdateParams;
    }
    
    
}
