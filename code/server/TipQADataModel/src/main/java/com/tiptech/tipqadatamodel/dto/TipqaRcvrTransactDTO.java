// LINT_TAG 238A28E00693C8FD5383AE261FB7A841A30F5286587EAB53553EEB9D203CFCAB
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
