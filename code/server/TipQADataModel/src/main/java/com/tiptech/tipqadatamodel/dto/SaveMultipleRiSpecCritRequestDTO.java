// LINT_TAG D275FA062403C4973842A9F4E90EC3590C125CC61B68B5B8F349DA6768B959FE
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
public class SaveMultipleRiSpecCritRequestDTO extends BaseDTO{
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
