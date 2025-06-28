// LINT_TAG 9A09A0BD7BC1A7DFA97F958A63DF5EDA836C3EEFC311626885662A3FED49C88D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class ProcessCodeListResponseDTO extends BaseDTO{
    List<GProcessCodes> processCodeList;

    public List<GProcessCodes> getProcessCodeList() {
        return processCodeList;
    }

    public void setProcessCodeList(List<GProcessCodes> processCodeList) {
        this.processCodeList = processCodeList;
    }

    @Override
    public String toString() {
        return "ProcessCodeListResponseDTO{" + "processCodeList=" + processCodeList + '}';
    }

}

