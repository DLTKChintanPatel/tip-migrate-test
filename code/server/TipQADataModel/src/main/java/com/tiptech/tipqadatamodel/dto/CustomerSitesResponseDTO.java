// LINT_TAG CA05DCAA7F239760FA908BA6E6804F252DC72EA44AE60BB5F7823931F48A4DCF

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCustomerSites;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CustomerSitesResponseDTO extends BaseDTO{
    List<GCustomerSites> customerSitesData;
    List<CustomerPartNumberRelDTO> customerPartNumberRel;
    
    public List<GCustomerSites> getCustomerSitesData() {
        return customerSitesData;
    }

    public void setCustomerSitesData(List<GCustomerSites> customerSitesData) {
        this.customerSitesData = customerSitesData;
    }

    public List<CustomerPartNumberRelDTO> getCustomerPartNumberRel() {
        return customerPartNumberRel;
    }

    public void setCustomerPartNumberRel(List<CustomerPartNumberRelDTO> customerPartNumberRel) {
        this.customerPartNumberRel = customerPartNumberRel;
    }

}
