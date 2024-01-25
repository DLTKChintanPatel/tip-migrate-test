/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SupplierMonthlyResult;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import java.util.List;

/**
 *
 * @author mob
 */
public class SupplierMonthlyResultResponseDTO extends BaseDTO {
    
    private List<SupplierMonthlyResult> monthlyResultList;
    
    private List<SupplierRating> monthlyResultBySupplier;
    private List<SupplierRating> monthlyResultByPart;
    private List<SupplierRating> monthlyResultByCommodity;

    public List<SupplierMonthlyResult> getMonthlyResultList() {
        return monthlyResultList;
    }

    public void setMonthlyResultList(List<SupplierMonthlyResult> monthlyResultList) {
        this.monthlyResultList = monthlyResultList;
    }

    public List<SupplierRating> getMonthlyResultBySupplier() {
        return monthlyResultBySupplier;
    }

    public void setMonthlyResultBySupplier(List<SupplierRating> monthlyResultBySupplier) {
        this.monthlyResultBySupplier = monthlyResultBySupplier;
    }

    public List<SupplierRating> getMonthlyResultByPart() {
        return monthlyResultByPart;
    }

    public void setMonthlyResultByPart(List<SupplierRating> monthlyResultByPart) {
        this.monthlyResultByPart = monthlyResultByPart;
    }

    public List<SupplierRating> getMonthlyResultByCommodity() {
        return monthlyResultByCommodity;
    }

    public void setMonthlyResultByCommodity(List<SupplierRating> monthlyResultByCommodity) {
        this.monthlyResultByCommodity = monthlyResultByCommodity;
    }


}
