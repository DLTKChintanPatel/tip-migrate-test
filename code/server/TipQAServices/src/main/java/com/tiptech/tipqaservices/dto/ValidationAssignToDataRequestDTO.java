// LINT_TAG 8501AA2F78150D2B69BE37730C02AAC0D0C5A035EA706B05814E5D20EF7DAE5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


/**
 *
 * @author Mohibur
 */
public class ValidationAssignToDataRequestDTO extends NcBaseDTO {
    private String supplier;
    private String siteCode;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    @Override
    public String toString() {
        return "ValidationAssignToDataRequestDTO{" +
                "supplier='" + supplier + '\'' +
                ", siteCode='" + siteCode + '\'' +
                '}';
    }
}
