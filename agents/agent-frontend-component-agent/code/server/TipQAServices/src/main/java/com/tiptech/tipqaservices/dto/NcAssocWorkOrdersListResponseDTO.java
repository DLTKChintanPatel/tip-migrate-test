// LINT_TAG 80D9AB40CDF9F3A50431DFEB829CBD1A6D2A7CFCCBCBF76626BD317FBC0230FA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcAssocWorkOrder;
import java.util.List;

/**
 *
 * @author rjw
 */
public class NcAssocWorkOrdersListResponseDTO extends BaseDTO{

    private Long ncsn;
    private String businessUnit;
    private List<NcAssocWorkOrder> workOrderList;

   public Long getNcsn() {
        return ncsn;
    }

    public void setNcsn(Long ncsn) {
        this.ncsn = ncsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
     
    public List<NcAssocWorkOrder> getWorkOrderList() {
        return workOrderList;
    }

    public void setWorkOrderList(List<NcAssocWorkOrder> workOrderList) {
        this.workOrderList = workOrderList;
    }

}
