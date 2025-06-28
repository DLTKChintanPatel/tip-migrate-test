// LINT_TAG 35B7E56595F7CF343C11B506E4130DF300B975CA5352D34E4A8A4574C2B5F230
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GFindingCodes;
import java.util.List;

/**
 *
 * @author rs
 */
public class FindingCodeListResponseDTO extends BaseDTO{
    private List<GFindingCodes> findingCodeList;

    public List<GFindingCodes> getFindingCodeList() {
        return findingCodeList;
    }

    public void setFindingCodeList(List<GFindingCodes> findingCodeList) {
        this.findingCodeList = findingCodeList;
    }
}
