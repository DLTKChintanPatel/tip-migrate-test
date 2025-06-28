// LINT_TAG 448ABB93DA3CB8A85BA1859EA9F824FD15E513D79A8ACFDBBA02BD48B0EFF182
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class MinStepSnResponseDTO extends BaseDTO{
    
    public long stepSn;

    public long getStepSn() {
        return stepSn;
    }

    public void setStepSn(long stepSn) {
        this.stepSn = stepSn;
    }

}
