// LINT_TAG 99154EC34A06A5BAED9836EEB50AF5FB8AA03A56A6B80677AECAF452489B077D
/*
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GAqlSample;
import com.tiptech.tipqadatamodel.domain.GSampleLevels;
import com.tiptech.tipqadatamodel.domain.GSamplePlans;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Paul
 */
public class SampleAdjustSetupReponseDTO extends BaseDTO {

    private List<GSamplePlans> samplePlans;
    private List<GSampleLevels> sampleLevels;
    private List<GAqlSample> aqlSample;

    public SampleAdjustSetupReponseDTO() {
    }

    public List<GSamplePlans> getSamplePlans() {
        return samplePlans;
    }

    public void setSamplePlans(List<GSamplePlans> samplePlans) {
        this.samplePlans = samplePlans;
    }

    public List<GSampleLevels> getSampleLevels() {
        return sampleLevels;
    }

    public void setSampleLevels(List<GSampleLevels> sampleLevels) {
        this.sampleLevels = sampleLevels;
    }

    public List<GAqlSample> getAqlSample() {
        return aqlSample;
    }

    public void setAqlSample(List<GAqlSample> aqlSample) {
        this.aqlSample = aqlSample;
    }

}
