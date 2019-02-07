// LINT_TAG 6D34EB9BFAD23F945791634C793DBBA3CD4E7E3CB5C3253CC2199D4241DDB15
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

