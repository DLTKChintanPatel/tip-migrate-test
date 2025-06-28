// LINT_TAG 2E0C97F6A9EAFE8AB0D2D14CDFA98327B7D394ECC1C2B471EE001319BC016E2A

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCustomerSiteContacts;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CustomerSiteContactResponseDTO extends BaseDTO{
    private List<GCustomerSiteContacts> customerSiteContactsData;

    public List<GCustomerSiteContacts> getCustomerSiteContactsData() {
        return customerSiteContactsData;
    }

    public void setCustomerSiteContactsData(List<GCustomerSiteContacts> customerSiteContactsData) {
        this.customerSiteContactsData = customerSiteContactsData;
    }
    
}
