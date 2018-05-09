/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.PsPwadmin;
import com.tiptech.tipqadatamodel.domain.RiPwadmin;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RiRecordListDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SiListResponseDTO extends BaseDTO{
    
    private List<RiRecordListDTO> siRecords;
    private RiPwadmin riPwadmin;
    private PsPwadmin psPwadmin;
    private RiSetup riSetup;

    public RiPwadmin getRiPwadmin() {
        return riPwadmin;
    }

    public void setRiPwadmin(RiPwadmin riPwadmin) {
        this.riPwadmin = riPwadmin;
    }

    public List<RiRecordListDTO> getSiRecords() {
        return siRecords;
    }

    public void setSiRecords(List<RiRecordListDTO> siRecords) {
        this.siRecords = siRecords;
    }

    public PsPwadmin getPsPwadmin() {
        return psPwadmin;
    }

    public void setPsPwadmin(PsPwadmin psPwadmin) {
        this.psPwadmin = psPwadmin;
    }

    public RiSetup getRiSetup() {
        return riSetup;
    }

    public void setRiSetup(RiSetup riSetup) {
        this.riSetup = riSetup;
    }

}
