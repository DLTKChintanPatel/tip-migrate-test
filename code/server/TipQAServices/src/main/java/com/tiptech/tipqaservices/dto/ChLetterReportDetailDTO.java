// LINT_TAG 1A13589477CC5AED4F71F1494729643B2B07A5AFAD3D40E6318B3D478677D6FF
package com.tiptech.tipqaservices.dto;

public class ChLetterReportDetailDTO {

    private String chLetter;
    private String partNumber;
    private String lotNumber;
    private String investigationSummary;
    private String serialNumbers;
    private String productComments;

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

    public String getInvestigationSummary() {
        return investigationSummary;
    }

    public void setInvestigationSummary(String investigationSummary) {
        this.investigationSummary = investigationSummary;
    }

    public String getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(String serialNumbers) {
        this.serialNumbers = serialNumbers;
    }

    public String getProductComments() {
        return productComments;
    }

    public void setProductComments(String productComments) {
        this.productComments = productComments;
    }
}
