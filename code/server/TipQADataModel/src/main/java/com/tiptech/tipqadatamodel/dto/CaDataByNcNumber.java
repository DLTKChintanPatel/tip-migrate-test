// LINT_TAG B053E5A3DB1584F3E3BF024A7EA4C03CE5FD98FA30B2DDDD4BED50128AFC52BD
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
