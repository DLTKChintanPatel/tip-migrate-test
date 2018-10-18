// LINT_TAG EDE55B56BA18A0BD997B40EE8AA6D1A3F658D1ADFFF15A227274B34DEDF52307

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
