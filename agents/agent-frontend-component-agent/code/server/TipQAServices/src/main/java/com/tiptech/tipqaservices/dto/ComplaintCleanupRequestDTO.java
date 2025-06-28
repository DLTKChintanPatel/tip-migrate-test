// LINT_TAG 8E58985EADB2591479579D2F4D9D5CA3682F69121D5D3BE9454A563326EE84B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChCca;
import com.tiptech.tipqadatamodel.domain.ChClosure;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import java.util.List;


public class ComplaintCleanupRequestDTO extends ChBaseDTO {
    
    private boolean isChCreating;
    private boolean isChUpdating;
    private boolean isChDeleting;
    private boolean isSerialized;
    private boolean isLotControlled;
    private ChIdentification chRecord;
    private List<ChProductComplaintDTO> chProductComplaint;
    private List<ChEvaluationDTO> chEvaluation;
    private List<ChCca> causeCorrectiveActions;
    private List<ChClosure> chClosures;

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

    public List<ChProductComplaintDTO> getChProductComplaint() {
        return chProductComplaint;
    }

    public void setChProductComplaint(List<ChProductComplaintDTO> chProductComplaint) {
        this.chProductComplaint = chProductComplaint;
    }

    public List<ChEvaluationDTO> getChEvaluation() {
        return chEvaluation;
    }

    public void setChEvaluation(List<ChEvaluationDTO> chEvaluation) {
        this.chEvaluation = chEvaluation;
    }

    public List<ChCca> getCauseCorrectiveActions() {
        return causeCorrectiveActions;
    }

    public void setCauseCorrectiveActions(List<ChCca> causeCorrectiveActions) {
        this.causeCorrectiveActions = causeCorrectiveActions;
    }

    public List<ChClosure> getChClosures() {
        return chClosures;
    }

    public void setChClosures(List<ChClosure> chClosures) {
        this.chClosures = chClosures;
    }

    
}
