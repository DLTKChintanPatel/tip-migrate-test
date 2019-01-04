// LINT_TAG 1CE2B37565F15F849D0606B6F61E7A2F68E22AC2F672F34DAB875FDDA1DC1681
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcHoldRel;
import com.tiptech.tipqadatamodel.domain.Ncline;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcCreateAndUpdateRequestDTO extends NcBaseDTO {

    private boolean isNcCreating;
    private boolean isNcUpdating;
    private boolean isNcTypeModified;
    private boolean isNcHoldOrRelUpdating;
    private boolean isNcDeleting;
    private boolean isPaCommentsUpdating;
    private boolean isSerialized;
    private boolean isLotControlled;
    private boolean createFromSi;
    private boolean createFromSFE;
    private Nonconform nonconformance;
    private NcHoldRel ncHoldRel;
    private boolean userAcceptedAllWarnings;
    private List<Ncline> ncLineList;
    private List<TraceableElementDTO> serialMaster;
    private List<NcCreateRequestDTO> serialCreate;
    private List<DefectDTO> defects;
    private String paDateCheckedStatus;
    private String paComments;

    public boolean isIsNcCreating() {
        return isNcCreating;
    }

    public void setIsNcCreating(boolean isNcCreating) {
        this.isNcCreating = isNcCreating;
    }

    public boolean isIsNcUpdating() {
        return isNcUpdating;
    }

    public void setIsNcUpdating(boolean isNcUpdating) {
        this.isNcUpdating = isNcUpdating;
    }

    public boolean isIsNcTypeModified() {
        return isNcTypeModified;
    }

    public void setIsNcTypeModified(boolean isNcTypeModified) {
        this.isNcTypeModified = isNcTypeModified;
    }

    public boolean isIsNcHoldOrRelUpdating() {
        return isNcHoldOrRelUpdating;
    }

    public void setIsNcHoldOrRelUpdating(boolean isNcHoldOrRelUpdating) {
        this.isNcHoldOrRelUpdating = isNcHoldOrRelUpdating;
    }
    
    public boolean isIsNcDeleting() {
        return isNcDeleting;
    }

    public void setIsNcDeleting(boolean isNcDeleting) {
        this.isNcDeleting = isNcDeleting;
    }

    public boolean isIsPaCommentsUpdating() {
        return isPaCommentsUpdating;
    }

    public void setIsPaCommentsUpdating(boolean isPaCommentsUpdating) {
        this.isPaCommentsUpdating = isPaCommentsUpdating;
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

    public boolean isCreateFromSi() {
        return createFromSi;
    }

    public void setCreateFromSi(boolean createFromSi) {
        this.createFromSi = createFromSi;
    }

    public boolean getUserAcceptedAllWarnings() {
        return userAcceptedAllWarnings;
    }

    public void setUserAcceptedAllWarnings(boolean userAcceptedAllWarnings) {
        this.userAcceptedAllWarnings = userAcceptedAllWarnings;
    }
    
    public Nonconform getNonconformance() {
        return nonconformance;
    }

    public void setNonconformance(Nonconform nonconformance) {
        this.nonconformance = nonconformance;
    }

    public NcHoldRel getNcHoldRel() {
        return ncHoldRel;
    }

    public void setNcHoldRel(NcHoldRel ncHoldRel) {
        this.ncHoldRel = ncHoldRel;
    }
    
    public List<Ncline> getNcLineList() {
        return ncLineList;
    }

    public void setNcLineList(List<Ncline> ncLineList) {
        this.ncLineList = ncLineList;
    }

    public List<TraceableElementDTO> getSerialMaster() {
        return serialMaster;
    }

    public void setSerialMaster(List<TraceableElementDTO> serialMaster) {
        this.serialMaster = serialMaster;
    }

    public List<NcCreateRequestDTO> getSerialCreate() {
        return serialCreate;
    }

    public void setSerialCreate(List<NcCreateRequestDTO> serialCreate) {
        this.serialCreate = serialCreate;
    }

    public List<DefectDTO> getDefects() {
        return defects;
    }

    public void setDefects(List<DefectDTO> defects) {
        this.defects = defects;
    }

    public String getPaComments() {
        return paComments;
    }

    public void setPaComments(String paComments) {
        this.paComments = paComments;
    }

    public String getPaDateCheckedStatus() {
        return paDateCheckedStatus;
    }

    public void setPaDateCheckedStatus(String paDateCheckedStatus) {
        this.paDateCheckedStatus = paDateCheckedStatus;
    }

    public boolean isCreateFromSFE() {
        return createFromSFE;
    }

    public void setCreateFromSFE(boolean createFromSFE) {
        this.createFromSFE = createFromSFE;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getNonconformance() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nNonconformance : " + getNonconformance();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
