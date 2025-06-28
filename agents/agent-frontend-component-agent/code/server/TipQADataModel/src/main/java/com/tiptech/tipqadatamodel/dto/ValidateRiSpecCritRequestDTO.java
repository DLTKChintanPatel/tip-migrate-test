// LINT_TAG 7CA4337348336F032199D31E00A97BF87FB82513455CDA4EAE6880FECFC8D717
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.RiCriteria;
import java.util.List;

/**
 *
 * @author rs
 */
public class ValidateRiSpecCritRequestDTO extends BaseDTO{
    private List<RiCriteria> riCritList;
    private String businessUnit;

    public List<RiCriteria> getRiCritList() {
        return riCritList;
    }

    public void setRiCritList(List<RiCriteria> riCritList) {
        this.riCritList = riCritList;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
