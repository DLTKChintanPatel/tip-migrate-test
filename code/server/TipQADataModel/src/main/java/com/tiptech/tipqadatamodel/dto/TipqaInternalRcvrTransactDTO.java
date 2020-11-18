// LINT_TAG DC6A6657110A77354586DDFAC3B241848362AFB2C9108C18596CDE5B8977044E
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

public class TipqaInternalRcvrTransactDTO extends TipqaHostSerialNumberDTO{
    private String transType;
    private String orgCode;
    private Long shipmentLineId;

    public TipqaInternalRcvrTransactDTO(){}

    public TipqaInternalRcvrTransactDTO(Object[] queryResult){
        this.setReceiptNum((String) queryResult[0]);
        this.setTransType((String) queryResult[1]);
        this.setOrgCode((String) queryResult[2]);
        this.setHostlastImportDate((Date) queryResult[4]);
        this.setShipmentLineId(( queryResult[5] != null ) ? ( (BigDecimal) queryResult[5] ).longValue() : 0L);
        this.setSerialNumber((String) queryResult[7]);
        this.setLotNum((String) queryResult[6]);
    }

    public String getTransType() {
        return transType;
    }

    public void setTransType(String transType) {
        this.transType = transType;
    }

    public String getOrgCode() {
        return orgCode;
    }

    public void setOrgCode(String orgCode) {
        this.orgCode = orgCode;
    }

    public Long getShipmentLineId() {
        return shipmentLineId;
    }

    public void setShipmentLineId(Long shipmentLineId) {
        this.shipmentLineId = shipmentLineId;
    }
}
