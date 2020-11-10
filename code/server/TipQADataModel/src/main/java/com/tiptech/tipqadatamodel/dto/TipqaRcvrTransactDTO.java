// LINT_TAG 75D6A02E9B8543435727BF4EAF5AF2077171D2231032655F30D62612A816FE25
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

public class TipqaRcvrTransactDTO extends TipqaHostSerialNumberDTO{
    private Long orgId;
    private String vendorSerialnum;

    public TipqaRcvrTransactDTO(){}

    public TipqaRcvrTransactDTO(Object[] queryResult){
        this.setHostlastImportDate((Date) queryResult[0]);
        this.setReceiptNum((String) queryResult[1]);
        this.setOrgId(( queryResult[2] != null ) ? ( (BigDecimal) queryResult[2] ).longValue() : 0L);
        this.setLotNum((String) queryResult[4]);
        this.setSerialNumber((String) queryResult[5]);
        this.setVendorLotNum((String) queryResult[6]);
        this.setVendorSerialnum((String) queryResult[7]);
    }

    public Long getOrgId() {
        return orgId;
    }

    public void setOrgId(Long orgId) {
        this.orgId = orgId;
    }

    public String getVendorSerialnum() {
        return vendorSerialnum;
    }

    public void setVendorSerialnum(String vendorSerialnum) {
        this.vendorSerialnum = vendorSerialnum;
    }
}
