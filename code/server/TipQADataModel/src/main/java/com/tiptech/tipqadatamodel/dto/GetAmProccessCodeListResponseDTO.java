// LINT_TAG CDBC4E5707C011A9ADF91D84B5D4729D78EF8F9BF71FC724F67F66B7224CBE0A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GProcessCodes;
import java.util.List;

/**
 *
 * @author rs
 */
public class GetAmProccessCodeListResponseDTO extends BaseDTO{
    private List<GProcessCodes> processCodeList;

    public List<GProcessCodes> getProcessCodeList() {
        return processCodeList;
    }

    public void setProcessCodeList(List<GProcessCodes> processCodeList) {
        this.processCodeList = processCodeList;
    }
}
