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
