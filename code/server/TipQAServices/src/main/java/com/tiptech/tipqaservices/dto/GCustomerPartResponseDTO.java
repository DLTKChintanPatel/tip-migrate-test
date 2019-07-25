// LINT_TAG 847F52CF6624D071755346E18D711AAC7D8CBA19A82823C2FAE00DA6B31ECC28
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
