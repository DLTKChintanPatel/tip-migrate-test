package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

public class AcceptedMrbAndWriteWoDTO {
    private boolean writeWoUpdates;
    private BigDecimal acceptedMrbQuantity;
    public boolean getWriteWoUpdates() {
        return writeWoUpdates;
    }

    public void setWriteWoUpdates(boolean writeWoUpdates) {
        this.writeWoUpdates = writeWoUpdates;
    }
    public BigDecimal getAcceptedMrbQuantity() {
        return acceptedMrbQuantity;
    }

    public void setAcceptedMrbQuantity(BigDecimal acceptedMrbQuantity) {
        this.acceptedMrbQuantity = acceptedMrbQuantity;
    }

}
