// LINT_TAG 7A6205943431E178FB51D1B712523DACF40C51F502ECA39B324FF30EAA5AB832
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChComplaint;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.ChProduct;
import com.tiptech.tipqadatamodel.domain.ChSerialMaster;
import java.util.List;


public class ChCreateAndUpdateRequestDTO extends ChBaseDTO {
    
    private boolean isChCreating;
    private boolean isChUpdating;
    private boolean isChDeleting;
    private boolean isSerialized;
    private boolean isLotControlled;
    private ChIdentification chRecord;
    private boolean userAcceptedAllWarnings;
    private List<ChProduct> chProducts;
    private List<ChComplaint> chComplaints;
    private List<ChSerialMaster> serialMaster;

    public boolean isIsChCreating() {
        return isChCreating;
    }

    public void setIsChCreating(boolean isChCreating) {
        this.isChCreating = isChCreating;
    }

    public boolean isIsChUpdating() {
        return isChUpdating;
    }

    public void setIsChUpdating(boolean isChUpdating) {
        this.isChUpdating = isChUpdating;
    }

    public boolean isIsChDeleting() {
        return isChDeleting;
    }

    public void setIsChDeleting(boolean isChDeleting) {
        this.isChDeleting = isChDeleting;
    }

    public boolean isIsSerialized() {
        return isSerialized;
    }

    public void setIsSerialized(boolean isSerialized) {
        this.isSerialized = isSerialized;
    }

    public boolean isIsLotControlled() {
        return isLotControlled;
    }

    public void setIsLotControlled(boolean isLotControlled) {
        this.isLotControlled = isLotControlled;
    }

    public ChIdentification getChRecord() {
        return chRecord;
    }

    public void setChRecord(ChIdentification chRecord) {
        this.chRecord = chRecord;
    }

    public boolean isUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }

    public List<ChProduct> getChProducts() {
        return chProducts;
    }

    public void setChProducts(List<ChProduct> chProducts) {
        this.chProducts = chProducts;
    }

    public List<ChComplaint> getChComplaints() {
        return chComplaints;
    }

    public void setChComplaints(List<ChComplaint> chComplaints) {
        this.chComplaints = chComplaints;
    }

    public List<ChSerialMaster> getSerialMaster() {
        return serialMaster;
    }

    public void setSerialMaster(List<ChSerialMaster> serialMaster) {
        this.serialMaster = serialMaster;
    }  

}
