// LINT_TAG C9FDE9158021B6EC211D33C883D798037A690F9CD8C45347E53A432FA4E0C974

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GCustomer;
import java.util.List;

/**
 *
 * @author Anand
 */
public class InactiveOrActiveCustomerResponseDTO extends BaseDTO{
    List<GCustomer> customerMasterQueryList;

    public List<GCustomer> getCustomerMasterQueryList() {
        return customerMasterQueryList;
    }

    public void setCustomerMasterQueryList(List<GCustomer> customerMasterQueryList) {
        this.customerMasterQueryList = customerMasterQueryList;
    }
    
}
