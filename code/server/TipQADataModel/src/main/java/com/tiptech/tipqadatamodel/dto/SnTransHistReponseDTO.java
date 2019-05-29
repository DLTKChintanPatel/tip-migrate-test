// LINT_TAG 6F16A033F27446DAFC02F5BA83B3CDBC8370D817E30ACFA483BCBA1B9212885F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SnTransHist;
import java.util.List;


public class SnTransHistReponseDTO extends BaseDTO {
    
    private List<SnTransHist> snTransHist;

    public List<SnTransHist> getSnTransHist() {
        return snTransHist;
    }

    public void setSnTransHist(List<SnTransHist> snTransHist) {
        this.snTransHist = snTransHist;
    }
    
}
