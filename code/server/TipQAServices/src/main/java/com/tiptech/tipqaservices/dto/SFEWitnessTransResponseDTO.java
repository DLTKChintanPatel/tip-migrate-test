/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SfeWitnessTrans;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author aef
 */
public class SFEWitnessTransResponseDTO extends BaseDTO{
    private List<SfeWitnessTrans> hasWitnessedList;
    private List<SfeWitnessTrans> cancelledWitnessedList;

    public List<SfeWitnessTrans> getHasWitnessedList() {
        return hasWitnessedList;
    }

    public void setHasWitnessedList(List<SfeWitnessTrans> hasWitnessedList) {
        this.hasWitnessedList = hasWitnessedList;
    }

    public List<SfeWitnessTrans> getCancelledWitnessedList() {
        return cancelledWitnessedList;
    }

    public void setCancelledWitnessedList(List<SfeWitnessTrans> canceledWitnessedList) {
        this.cancelledWitnessedList = canceledWitnessedList;
    }
    
    
}
