// LINT_TAG 7BFE6FDEDD318CA38C4F433C6D861DC8C16A5CA3A14700FCC61B1F5156E514D9
package com.tiptech.tipqadatamodel.dto;

public class IpRecordRequestDTO extends BaseRequestDTO {
    private long sequenceNumber;

    public long getSequenceNumber() {
        return sequenceNumber;
    }

    public void setSequenceNumber(long sequenceNumber) {
        this.sequenceNumber = sequenceNumber;
    }
}
