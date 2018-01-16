/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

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
    private long typeRev;
    private String caType;
    private String supplierNumber;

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

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }
     
}
