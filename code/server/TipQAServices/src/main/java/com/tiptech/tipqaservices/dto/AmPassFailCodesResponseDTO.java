// LINT_TAG C60EC6A8A01573D6AE043C694A67B4CBB1BC886240904FA277123ECC37E21A9D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmPfCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class AmPassFailCodesResponseDTO extends BaseDTO {

    private List<AmPfCodes> amPfCodes;
    private boolean maxExceeded;

    public AmPassFailCodesResponseDTO() {
    }

    public List<AmPfCodes> getAmPfCodes() {
        return amPfCodes;
    }

    public void setAmPfCodes(List<AmPfCodes> amPfCodes) {
        this.amPfCodes = amPfCodes;
    }

    public boolean isMaxExceeded() {
        return maxExceeded;
    }

    public void setMaxExceeded(boolean maxExceeded) {
        this.maxExceeded = maxExceeded;
    }

}
