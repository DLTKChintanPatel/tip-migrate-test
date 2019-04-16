// LINT_TAG 44D7AB3B0FC966B73073B47EF277B86AA208F49E2AA761176B4452259E0DE4F1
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
