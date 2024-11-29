// LINT_TAG 675DEFD6F27D6539B92F1CA8C91C9C424EE10DF1627142B2D7D432EE6F7D7A4B
package com.tiptech.tipqadatamodel.dto;

public class RiRecordRequestDTO extends BaseRequestDTO {
    private String receiverNumber;
    private String partNumber;
    private boolean useAllMbuCbu;

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public boolean isUseAllMbuCbu() {
        return useAllMbuCbu;
    }

    public void setUseAllMbuCbu(boolean useAllMbuCbu) {
        this.useAllMbuCbu = useAllMbuCbu;
    }
}
