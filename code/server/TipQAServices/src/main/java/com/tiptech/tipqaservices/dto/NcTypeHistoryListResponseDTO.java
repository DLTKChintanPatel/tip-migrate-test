// LINT_TAG 1587895C19EEED22536E5BD72F6F3C5219D86E815B3462E2D38753F7D09702CB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcTypeHistoryListResponseDTO extends BaseDTO{
    private List<NcTypeHist> ncTypeHistList;

    public List<NcTypeHist> getNcTypeHistList() {
        return ncTypeHistList;
    }

    public void setNcTypeHistList(List<NcTypeHist> ncTypeHistList) {
        this.ncTypeHistList = ncTypeHistList;
    }
    
}
