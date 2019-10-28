// LINT_TAG EBDAF04BDE4A01120F3D39AD6660D0012D36E9117EB74ADF6FCCAB9AFCBBC584
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.Correct;

import java.util.List;

public class CaResponsePendingResponseDTO {
    public String caType;
    public List<Correct> correctList;

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public List<Correct> getCorrectList() {
        return correctList;
    }

    public void setCorrectList(List<Correct> correctList) {
        this.correctList = correctList;
    }
}
