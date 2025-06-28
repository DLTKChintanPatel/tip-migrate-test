// LINT_TAG 7098D02FEA743F6BC37DF25B5396EFA8D029123C819E57A7DD6F89834BC31E14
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
