// LINT_TAG 7142035B58F1BFDB175222825A817FB29AD8C28EAE908ED575592ADC81CA2363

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
