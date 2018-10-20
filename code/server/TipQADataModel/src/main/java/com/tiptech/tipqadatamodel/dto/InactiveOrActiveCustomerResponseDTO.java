// LINT_TAG FCB556ED4CDFA49515E161D4AF2BA4577B9DBE159F75AD64CC6C8BBCE7F843E3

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
