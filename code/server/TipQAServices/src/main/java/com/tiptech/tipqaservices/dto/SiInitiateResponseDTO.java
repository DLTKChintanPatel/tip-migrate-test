/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.domain.RiCommCrit;
import com.tiptech.tipqadatamodel.domain.RiCriteria;
import com.tiptech.tipqadatamodel.domain.RiPoLineItemClause;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SourceInspectionCriteriaDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SiInitiateResponseDTO extends BaseDTO{
    
     private GItemMaster siPartRecord;
     private RiRecord riRecord;
     private RiSetup riSetup;
     private List<RiCommCrit> riCommCrit;
     private List<RiCriteria> riCriteria;
     private List<SourceInspectionCriteriaDTO> siCriteriaDTO;
     private List<SerialDTO> serialList;

    public List<SerialDTO> getSerialList() {
        return serialList;
    }

    public void setSerialList(List<SerialDTO> serialList) {
        this.serialList = serialList;
    }
 
    public RiRecord getRiRecord() {
        return riRecord;
    }

    public void setRiRecord(RiRecord riRecord) {
        this.riRecord = riRecord;
    }

    public List<SourceInspectionCriteriaDTO> getSiCriteriaDTO() {
        return siCriteriaDTO;
    }

    public void setSiCriteriaDTO(List<SourceInspectionCriteriaDTO> siCriteriaDTO) {
        this.siCriteriaDTO = siCriteriaDTO;
    }

    public List<RiCriteria> getRiCriteria() {
        return riCriteria;
    }

    public void setRiCriteria(List<RiCriteria> riCriteria) {
        this.riCriteria = riCriteria;
    }
     
    public List<RiCommCrit> getRiCommCrit() {
        return riCommCrit;
    }

    public void setRiCommCrit(List<RiCommCrit> riCommCrit) {
        this.riCommCrit = riCommCrit;
    }
     
    public RiSetup getRiSetup() {
        return riSetup;
    }

    public void setRiSetup(RiSetup riSetup) {
        this.riSetup = riSetup;
    }

     
    public GItemMaster getSiPartRecord() {
        return siPartRecord;
    }

    public void setSiPartRecord(GItemMaster siPartRecord) {
        this.siPartRecord = siPartRecord;
    }
    
}
