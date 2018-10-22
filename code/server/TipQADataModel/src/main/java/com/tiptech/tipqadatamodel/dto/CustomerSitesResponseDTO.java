// LINT_TAG E450115580F8DB2EFBF4590DCCC53A31AA7233453C0F2D9B21649A7C43BE500C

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
