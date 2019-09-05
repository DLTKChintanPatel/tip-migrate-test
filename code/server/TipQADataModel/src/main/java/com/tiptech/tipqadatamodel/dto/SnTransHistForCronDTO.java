// LINT_TAG 651F6B5FD78889D0E7A588B38FBED5FDE98FC207A53B39C8AF3B15EC399F4523

package com.tiptech.tipqadatamodel.dto;


public class SnTransHistForCronDTO {
    private String partNumber;
    private String operationCode;
    private long defectQty;
    private long lineQty;
    private long snTransHistPk;

    public SnTransHistForCronDTO(Object[] element) {
        int i = 0;
        this.partNumber = (String) element[i++];
        this.operationCode = (String) element[i++];
        this.defectQty = element[i] == null ? 0 : ((Number) element[i]).longValue();
        i++;
        this.lineQty = element[i] == null ? 0 : ((Number) element[i]).longValue();
        i++;
        this.snTransHistPk = element[i] == null ? 0 : ((Number) element[i]).longValue();
    }

    public String getPartNumber() {
        return partNumber;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public long getDefectQty() {
        return defectQty;
    }

    public long getLineQty() {
        return lineQty;
    }

    public long getSnTransHistPk() {
        return snTransHistPk;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public void setDefectQty(long defectQty) {
        this.defectQty = defectQty;
    }

    public void setLineQty(long lineQty) {
        this.lineQty = lineQty;
    }

    public void setSnTransHistPk(long snTransHistPk) {
        this.snTransHistPk = snTransHistPk;
    }   
}
