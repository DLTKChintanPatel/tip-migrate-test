// LINT_TAG FB5DB9BD685F59E132A4F75E1D925B5A5BC7CAA8E532D51F010C681115897B61
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rahman
 */
public class CaDataByNcNumber {
    private String ncNumber;
    private List<CAdataForNcToCaReport> caData;

    public List<CAdataForNcToCaReport> getCaData() {
        return caData;
    }

    public void setCaData(List<CAdataForNcToCaReport> caData) {
        this.caData = caData;
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }
}
