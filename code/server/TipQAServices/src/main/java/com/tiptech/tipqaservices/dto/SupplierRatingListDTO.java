// LINT_TAG 37EA558A370748EA03B90EBF4D3F2B74150A22C98B6D1E8159A340C1FAE8D005
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


/**
 *
 * @author Rich Werning
 */

public class SupplierRatingListDTO extends BaseDTO {
    private List<SupplierRatingDTO> supplierRatingList;

    public List<SupplierRatingDTO> getSupplierRatingList() {
        return supplierRatingList;
    }

    public void setSupplierRatingList(List<SupplierRatingDTO> supplierRatingList) {
        this.supplierRatingList = supplierRatingList;
    }

    @Override
    public String toString() {
        return "SupplierRatingListDTO{" + "supplierRatingList=" + supplierRatingList + '}';
    }
    

}
