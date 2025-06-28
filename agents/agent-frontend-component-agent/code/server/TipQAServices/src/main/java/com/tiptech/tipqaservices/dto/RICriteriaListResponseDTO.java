// LINT_TAG 5A47F8B711E22F5FC051A20E7FFFDCC847A38B1F1E6F45176BB3701F47D2663C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RICriteriaRecordDTO;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import java.util.List;

public class RICriteriaListResponseDTO extends BaseDTO{
    private List<RICriteriaRecordDTO> riCriteriaRecords;
    private String sourceInspection;

    private List<String> criterionFailedCritList;
    private List<String> failedCritList;
    private List<String> passedCritList;
    private RiRecord riRecord;

    public RICriteriaListResponseDTO() {
    }

    public List<RICriteriaRecordDTO> getRiCriteriaRecords() {
        return riCriteriaRecords;
    }

    public void setRiCriteriaRecords(List<RICriteriaRecordDTO> riCriteriaRecords) {
        this.riCriteriaRecords = riCriteriaRecords;
    }

    public String getSourceInspection() {
        return sourceInspection;
    }

    public void setSourceInspection(String sourceInspection) {
        this.sourceInspection = sourceInspection;
    }

    public List<String> getCriterionFailedCritList() {
        return criterionFailedCritList;
    }

    public void setCriterionFailedCritList(List<String> criterionFailedCritList) {
        this.criterionFailedCritList = criterionFailedCritList;
    }

    public List<String> getFailedCritList() {
        return failedCritList;
    }

    public void setFailedCritList(List<String> failedCritList) {
        this.failedCritList = failedCritList;
    }

    public List<String> getPassedCritList() {
        return passedCritList;
    }

    public void setPassedCritList(List<String> passedCritList) {
        this.passedCritList = passedCritList;
    }
    
    public RiRecord getRiRecord() {
        return riRecord;
    }

    public void setRiRecord(RiRecord riRecord) {
        this.riRecord = riRecord;
    }

    @Override
    public String toString() {
        return "RICriteriaListResponseDTO{" + "riCriteriaRecords=" + riCriteriaRecords + '}';
    }
    
}
