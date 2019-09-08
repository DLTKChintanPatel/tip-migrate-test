// LINT_TAG 50370ECC887AB854185C9E5A7E593E4B3FF2A4E4BFD34E7A3B30F38D1198330C

package com.tiptech.tipqadatamodel.dto;


public class GPnToOperationForCronDTO {
    private String partNumber;
    private String operationCode;
    private long groupSize;
    private long opportunityCount;
    private long ipRecordPk;

    public GPnToOperationForCronDTO(Object[] element) {
        int i = 0;
        this.partNumber = (String) element[i++];
        this.operationCode = (String) element[i++];
        this.groupSize = element[i] == null ? 0 : ((Number) element[i]).longValue();
        i++;
        this.opportunityCount = element[i] == null ? 0 : ((Number) element[i]).longValue();
        i++;
        this.ipRecordPk = element[i] == null ? 0 : ((Number) element[i]).longValue();
    }

    public String getPartNumber() {
        return partNumber;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public long getGroupSize() {
        return groupSize;
    }

    public long getOpportunityCount() {
        return opportunityCount;
    }

    public long getIpRecordPk() {
        return ipRecordPk;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public void setGroupSize(long groupSize) {
        this.groupSize = groupSize;
    }

    public void setOpportunityCount(long opportunityCount) {
        this.opportunityCount = opportunityCount;
    }

    public void setIpRecordPk(long ipRecordPk) {
        this.ipRecordPk = ipRecordPk;
    }
}
