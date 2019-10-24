// LINT_TAG 31B270F144CAEA6399032717A77464046D9F8F95359A69765395228A1C1BFBF3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rs
 */
public class CaProcessReportSetupRequest extends BaseRequestDTO {
     private List<String> caList;

    public List<String> getCaList() {
        return caList;
    }

    public void setCaList(List<String> caList) {
        this.caList = caList;
    }

}
