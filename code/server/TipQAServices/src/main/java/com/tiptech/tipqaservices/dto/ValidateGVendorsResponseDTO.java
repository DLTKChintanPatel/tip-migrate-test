// LINT_TAG 68BF2A3BCD6A7C6D44E4B57DDC0D2804ACB1CE298A7DB86256A6D6759F9BC0C6

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class ValidateGVendorsResponseDTO extends BaseDTO{
    private List<GVendor> suppliers;
    private boolean isValid;

    public List<GVendor> getSuppliers() {
        return suppliers;
    }

    public void setSuppliers(List<GVendor> suppliers) {
        this.suppliers = suppliers;
    }
    
    public boolean isIsValid() {
        return isValid;
    }

    public void setIsValid(boolean isValid) {
        this.isValid = isValid;
    }
}
