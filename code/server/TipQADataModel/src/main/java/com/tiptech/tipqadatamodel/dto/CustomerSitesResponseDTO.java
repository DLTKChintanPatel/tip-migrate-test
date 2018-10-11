// LINT_TAG 7FCF1FB49F5D114C7BE2F2C9EBA7B235524A3FC8C0F4E8A33FD762B695FBFE26

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCustomerSites;

/**
 *
 * @author Anand
 */
public class CustomerSitesResponseDTO extends BaseDTO{
    GCustomerSites customerSitesData;

    public GCustomerSites getCustomerSitesData() {
        return customerSitesData;
    }

    public void setCustomerSitesData(GCustomerSites customerSitesData) {
        this.customerSitesData = customerSitesData;
    }

}
