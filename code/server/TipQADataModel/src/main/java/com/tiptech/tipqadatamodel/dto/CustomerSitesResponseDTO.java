// LINT_TAG C0B6DB0CB42D0D85A08F98D2549A2953B918542A7BDFD513B07EE0777BF1A1CD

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
