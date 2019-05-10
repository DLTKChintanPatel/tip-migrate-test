// LINT_TAG 3FF6E952D1CD3E7788993F9A7BDEFB0EDC05E3028E579BAF77755416E01D43F2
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
