// LINT_TAG 71BEED1BCEAE5ABC57F9FC03F1D3AA51EC47EBC671C48A8B72F616F3D4BF479E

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
