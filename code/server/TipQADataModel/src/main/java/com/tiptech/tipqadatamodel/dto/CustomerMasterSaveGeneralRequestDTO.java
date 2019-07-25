// LINT_TAG 3D1F16F8FF4B5EFF9071F95BA7FFA94CD3FF2283C70EB6C8AD4CA1B6C8D34778
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCustomer;

/**
 *
 * @author Anand
 */
public class CustomerMasterSaveGeneralRequestDTO {

    private GCustomer gCustomer;

    public CustomerMasterSaveGeneralRequestDTO() {
    }

    public GCustomer getgCustomer() {
        return gCustomer;
    }

    public void setgCustomer(GCustomer gCustomer) {
        this.gCustomer = gCustomer;
    }

}
