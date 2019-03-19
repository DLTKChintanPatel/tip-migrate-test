// LINT_TAG 6350F5B30308B654AD12CAA72182D0D694C8B1021A4E161CA99C5DA717A90271
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class DmGetDocumentSubscriptionRelRequestDTO extends BaseRequestDTO {
    private long dmsn;

    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }
}
