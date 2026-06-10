// LINT_TAG 682EBD7512ECBE02E6C0968AE45DBBA23E244451CE225C70A3ACB637CB8F8188
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;

import java.util.List;

public class ChLetterReportDetailDTO {

    private String chLetter;
    private String partNumber;
    private String lotNumber;
    private List<MemoTextForReportDTO> investigationSummary;
    private String serialNumbers;
    private List<MemoTextForReportDTO> productComments;

    public ChLetterReportDetailDTO() {
    }

    public String getChLetter() {
        return chLetter;
    }

    public void setChLetter(String chLetter) {
        this.chLetter = chLetter;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getLotNumber() {
        return lotNumber;
    }

    public void setLotNumber(String lotNumber) {
        this.lotNumber = lotNumber;
    }

    public List<MemoTextForReportDTO> getInvestigationSummary() {
        return investigationSummary;
    }

    public void setInvestigationSummary(List<MemoTextForReportDTO> investigationSummary) {
        this.investigationSummary = investigationSummary;
    }

    public String getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(String serialNumbers) {
        this.serialNumbers = serialNumbers;
    }

    public List<MemoTextForReportDTO> getProductComments() {
        return productComments;
    }

    public void setProductComments(List<MemoTextForReportDTO> productComments) {
        this.productComments = productComments;
    }
}
