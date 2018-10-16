// LINT_TAG E4E02ACCC918257D359B4227FAFA66961AA6E26ABC33B0DC8A5A37392649C16F

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CustomerSitesResponseDTO extends BaseDTO{
    List<GCustomerSites> customerSitesData;

    public List<GCustomerSites> getCustomerSitesData() {
        return customerSitesData;
    }

    public void setCustomerSitesData(List<GCustomerSites> customerSitesData) {
        this.customerSitesData = customerSitesData;
    }
    

}
