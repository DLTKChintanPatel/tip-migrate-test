/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.dto.CaCreateOrUpdateRequestDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CreateLinkedCAFromAMRequestDTO {
    private CaCreateOrUpdateRequestDTO caRecordDataInfo;
    private List<CalineD> calineList;
    private List<AmResult> amResultList;
//    private long typeRev;
//    private String caType;
//    private String supplierNumber;

    public CaCreateOrUpdateRequestDTO getCaRecordDataInfo() {
        return caRecordDataInfo;
    }

    public void setCaRecordDataInfo(CaCreateOrUpdateRequestDTO caRecordDataInfo) {
        this.caRecordDataInfo = caRecordDataInfo;
    }

    public List<CalineD> getCalineList() {
        return calineList;
    }

    public void setCalineList(List<CalineD> calineList) {
        this.calineList = calineList;
    }

    public List<AmResult> getAmResultList() {
        return amResultList;
    }

    public void setAmResultList(List<AmResult> amResultList) {
        this.amResultList = amResultList;
    }
     
    
}
