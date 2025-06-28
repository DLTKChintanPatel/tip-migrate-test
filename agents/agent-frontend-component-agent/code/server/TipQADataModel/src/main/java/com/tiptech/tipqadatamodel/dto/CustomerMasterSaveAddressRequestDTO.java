// LINT_TAG 17A1ADD019EC089C1BF96BE187138CD8C70C4DB7F3235C2C8AE8B5064F985BAE

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCustomerSites;

/**
 *
 * @author Anand
 */
public class CustomerMasterSaveAddressRequestDTO {
   private GCustomerSites gCustomerSites;

    public GCustomerSites getgCustomerSites() {
        return gCustomerSites;
    }

    public void setgCustomerSites(GCustomerSites gCustomerSites) {
        this.gCustomerSites = gCustomerSites;
    }
}
