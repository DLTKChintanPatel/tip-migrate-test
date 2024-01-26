// LINT_TAG 6F10B5BC4730A8BF361B5C36460863CAB5A7AE06558C74272C7D1C96FA1844BC

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCustomer;
import java.util.List;

/**
 *
 * @author Anand
 */
public class CustomerMasterQueryResponseDTO extends BaseDTO{
    
    List<GCustomer> customerMasterQueryList;

    public List<GCustomer> getCustomerMasterQueryList() {
        return customerMasterQueryList;
    }

    public void setCustomerMasterQueryList(List<GCustomer> customerMasterQueryList) {
        this.customerMasterQueryList = customerMasterQueryList;
    }
    
}
