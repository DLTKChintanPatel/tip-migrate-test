// LINT_TAG 9FE60EFA475987000C40AEE6C48548B27C73F2AC7E57A9A8788D479622AC26A7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtCalResult;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class GtCalResultResponseDTO extends BaseDTO {

    private List<GtCalResult> calResults;

    public GtCalResultResponseDTO() {
    }

    public List<GtCalResult> getCalResults() {
        return calResults;
    }

    public void setCalResults(List<GtCalResult> calResults) {
        this.calResults = calResults;
    }

}
