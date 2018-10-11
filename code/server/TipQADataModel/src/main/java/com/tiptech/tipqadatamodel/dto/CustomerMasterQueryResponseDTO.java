// LINT_TAG DD41797D6FB917F2C832C6C59F5B6D04CA31E886EE6B797B47B07CC93579A84B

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
