// LINT_TAG 41E0A4717FF9E687C22454310754417464F578B1071DDB3208349EF8ACFF4CF1
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCustomerParts;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author Paul
 */
public class GCustomerPartResponseDTO extends BaseDTO {

    private GCustomerParts gCustomerParts;

    public GCustomerPartResponseDTO() {
    }

    public GCustomerParts getgCustomerParts() {
        return gCustomerParts;
    }

    public void setgCustomerParts(GCustomerParts gCustomerParts) {
        this.gCustomerParts = gCustomerParts;
    }

}
