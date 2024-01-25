// LINT_TAG F6CBCE325371FEB4570EBAB70070271850E172D2466608DE5FCFEADC5DF632DC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author rs
 */
public class SFEInstructionConcatenatedDTO {
    private String memoText;
    private List<AttachmentResponseDTO> visableAttatchment = new ArrayList<>();
    private List<Long> attatchmentGrp = new ArrayList<>();

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }

    public List<AttachmentResponseDTO> getVisableAttatchment() {
        return visableAttatchment;
    }

    public void setVisableAttatchment(AttachmentResponseDTO visableAttatchment) {
        this.visableAttatchment.add(visableAttatchment);
    }

    public List<Long> getAttatchmentGrp() {
        return attatchmentGrp;
    }

    public void setAttatchmentGrp(Long attatchmentGrp) {
        this.attatchmentGrp.add(attatchmentGrp);
    }
}
