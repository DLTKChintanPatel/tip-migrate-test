// LINT_TAG 4CCC3CFCB9AD6AF0AE1EBDA3CE1CADF4255A2191C73AB498835BC7368C2874D0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.math.BigDecimal;

public class ValidateInventoryForSingleUseItemNumberRequestDTO extends BaseRequestDTO{
    //Material Allocation and TraceableConfig
    private String inventoryItemNumber;
    private String partNumber;

    //TraceableConfig
    private long ulsn;
    private BigDecimal ulRev;

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public long getUlsn() {
        return ulsn;
    }

    public void setUlsn(long ulsn) {
        this.ulsn = ulsn;
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }
}
