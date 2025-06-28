package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class ValidationReportDTO extends BaseDTO {
    private String ncNumber;
    private boolean takeConfirmation;

    public ValidationReportDTO() {}

    public ValidationReportDTO(String ncNumber, String message, boolean takeConfirmation) {
        this.ncNumber = ncNumber;
        this.takeConfirmation = takeConfirmation;
        this.setMessage(message);
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public boolean isTakeConfirmation() {
        return takeConfirmation;
    }

    public void setTakeConfirmation(boolean takeConfirmation) {
        this.takeConfirmation = takeConfirmation;
    }
}
