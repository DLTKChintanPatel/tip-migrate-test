// LINT_TAG 5739A48A8D7274058B611279955458CACC7F7C7FC3B1D42E83DC6CA9A16EA91F
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GModelToLoginidRel;

import java.util.List;

public class MassUpdateEndUsePartModelLoginIdRelResponseDTO extends BaseDTO {
    private boolean success;
    private Long numberOfRecordsToBeAffected;
    private List<GModelToLoginidRel> realationsToBeSaved;

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public Long getNumberOfRecordsToBeAffected() {
        return numberOfRecordsToBeAffected;
    }

    public void setNumberOfRecordsToBeAffected(Long numberOfRecordsToBeAffected) {
        this.numberOfRecordsToBeAffected = numberOfRecordsToBeAffected;
    }


    public List<GModelToLoginidRel> getRealationsToBeSaved() {
        return realationsToBeSaved;
    }

    public void setRealationsToBeSaved(List<GModelToLoginidRel> realationsToBeSaved) {
        this.realationsToBeSaved = realationsToBeSaved;
    }


}
