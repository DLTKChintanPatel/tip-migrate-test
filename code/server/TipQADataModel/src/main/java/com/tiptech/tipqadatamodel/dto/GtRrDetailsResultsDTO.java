// LINT_TAG 99B9B0CE3DB84E6C3B147E90C70F930055300A0F37A5DBE1E97DDAE0FEC170A4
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
