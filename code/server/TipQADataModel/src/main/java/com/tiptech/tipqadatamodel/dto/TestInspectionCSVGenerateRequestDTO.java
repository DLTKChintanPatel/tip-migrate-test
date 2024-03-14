package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class TestInspectionCSVGenerateRequestDTO extends BaseRequestDTO{
    
    private String operator;
    private String operationCode;
    private String serialNumber;
    private String partNumber;
    private String defectCode;
    private String defectDesc;
    private String retest;
    private String comments;

    public String getOperator() {
        return operator;
    }

    public TestInspectionCSVGenerateRequestDTO () {

    }
    
    public TestInspectionCSVGenerateRequestDTO(String operator, String operationCode, String serialNumber, String partNumber,
        String defectCode, String defectDesc, String retest, String comments) {
        this.operator = operator;
        this.operationCode = operationCode;
        this.serialNumber = serialNumber;
        this.partNumber = partNumber;
        this.defectCode = defectCode;
        this.defectDesc = defectDesc;
        this.retest = retest;
        this.comments = comments;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }
    
    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getDefectDesc() {
        return defectDesc;
    }

    public void setDefectDesc(String defectDesc) {
        this.defectDesc = defectDesc;
    }

    public String getRetest() {
        return retest;
    }

    public void setRetest(String retest) {
        this.retest = retest;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }
    
    
    
}
