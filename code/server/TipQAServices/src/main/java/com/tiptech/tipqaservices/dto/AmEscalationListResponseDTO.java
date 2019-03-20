// LINT_TAG F49A686D17A9BFBF40FFC2D2E1FD7575BC8DEBDC35C44EC77BA397B9DC613721
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AmEscalationDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class AmEscalationListResponseDTO extends BaseDTO {

    private List<AmEscalationDTO> escRecords;
    private boolean maxExceeded;

    public AmEscalationListResponseDTO() {
    }

    public List<AmEscalationDTO> getEscRecords() {
        return escRecords;
    }

    public void setEscRecords(List<AmEscalationDTO> escRecords) {
        this.escRecords = escRecords;
    }

    public boolean isMaxExceeded() {
        return maxExceeded;
    }

    public void setMaxExceeded(boolean maxExceeded) {
        this.maxExceeded = maxExceeded;
    }

}
