// LINT_TAG FDDD0134F4666B2533BC354A905BD50A081E4F552C392EC3601E023FC9C47717
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TmTrainingClassHist;

import java.util.List;

public class TmClassHistResponseDTO extends BaseDTO {
    private List<TmTrainingClassHist> classHist;

    public List<TmTrainingClassHist> getClassHist() {
        return classHist;
    }

    public void setClassHist(List<TmTrainingClassHist> classHist) {
        this.classHist = classHist;
    }
}
