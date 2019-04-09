// LINT_TAG D5389269FD948B852996D973C3A19FBF2E8F2740CA293832B490FD372B88D6D6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtRrDetail;
import com.tiptech.tipqadatamodel.domain.GtRrResults;
import java.util.List;

/**
 *
 * @author Paul
 */
public class GtRrDetailsResultsDTO extends GtRrDetail {

    private List<GtRrResults> trial;

    public GtRrDetailsResultsDTO() {
    }

    public List<GtRrResults> getTrial() {
        return trial;
    }

    public void setTrial(List<GtRrResults> trial) {
        this.trial = trial;
    }

}
