// LINT_TAG DE871FB7196AA8CAC6CE101FC0805F5691833CF0BD2726D6ED1E9F5AFA868C66
package com.tiptech.tipqadatamodel.dto;

public class ProcessedStgRecordCountDTO {
    private String agentName;
    private int totalProcessedRecord;

    public ProcessedStgRecordCountDTO() {
        totalProcessedRecord = 0;
    }

    public ProcessedStgRecordCountDTO( String agentName, int totalProcessedRecord) {
        this.agentName = agentName;
        this.totalProcessedRecord = totalProcessedRecord;
    }

    public String getAgentName() {
        return agentName;
    }

    public void setAgentName(String agentName) {
        this.agentName = agentName;
    }

    public int getTotalProcessedRecord() {
        return totalProcessedRecord;
    }

    public void setTotalProcessedRecord(int totalProcessedRecord) {
        this.totalProcessedRecord = totalProcessedRecord;
    }

    public void addRecordCount(int count) {
        this.totalProcessedRecord += count;
    }
}
