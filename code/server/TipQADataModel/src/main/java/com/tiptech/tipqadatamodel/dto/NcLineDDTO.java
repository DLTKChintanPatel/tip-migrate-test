// LINT_TAG 4CB0EE72F137175748BFB1A975A72291B4B67784BAC93D0F148E3B59002A8A9B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.NclineD;

/**
 *
 * @author sazzad
 */
public class NcLineDDTO extends NclineD{

    
    private String processCode;
    private String defectCode;
    private Long predispositionQty;
    private Long closureQty;

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public Long getPredispositionQty() {
        return predispositionQty;
    }

    public void setPredispositionQty(Long predispositionQty) {
        this.predispositionQty = predispositionQty;
    }

    public Long getClosureQty() {
        return closureQty;
    }

    public void setClosureQty(Long closureQty) {
        this.closureQty = closureQty;
    }

   
    
}
