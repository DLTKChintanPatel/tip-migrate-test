// LINT_TAG 7E61D75F3C3FC5C01197D5EEAB5A1D0594EC606C6475F5C63D70114FDE16A13F

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCustomer;

/**
 *
 * @author Anand
 */
public class CustomerMasterSaveGeneralResponseDTO extends BaseDTO{
    private GCustomer gCustomer;

    public GCustomer getgCustomer() {
        return gCustomer;
    }

    public void setgCustomer(GCustomer gCustomer) {
        this.gCustomer = gCustomer;
    }
    
}
