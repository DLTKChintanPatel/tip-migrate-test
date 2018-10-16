// LINT_TAG A7717105EA93DB7170CD7A581B422391CF81789C9034455F18B5CE589858D1B
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCustomerSites;

/**
 *
 * @author Anand
 */
public class CustomerMasterSaveAddressResponseDTO extends BaseDTO{
    private GCustomerSites gCustomerSites;

    public GCustomerSites getgCustomerSites() {
        return gCustomerSites;
    }

    public void setgCustomerSites(GCustomerSites gCustomerSites) {
        this.gCustomerSites = gCustomerSites;
    }
}
