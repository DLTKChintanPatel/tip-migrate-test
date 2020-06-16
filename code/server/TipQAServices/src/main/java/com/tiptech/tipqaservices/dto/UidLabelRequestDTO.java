// LINT_TAG 37C00FC6142ECAB0F88F3C1B3F1D904B350A7A9E03C60CA3162FBD8396598842
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Dhaivat
 */
public class UidLabelRequestDTO extends BaseRequestDTO {
    private String enterpriseIdentifier;
    private String partNumber;
    private String serialNumber;
    private String rawUid;
    private String withBarcode;

    public String getEnterpriseIdentifier() {
        return enterpriseIdentifier;
    }

    public void setEnterpriseIdentifier(String enterpriseIdentifier) {
        this.enterpriseIdentifier = enterpriseIdentifier;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getRawUid() {
        return rawUid;
    }

    public void setRawUid(String rawUid) {
        this.rawUid = rawUid;
    }

    public String getWithBarcode() {
        return withBarcode;
    }

    public void setWithBarcode(String withBarcode) {
        this.withBarcode = withBarcode;
    }
}
