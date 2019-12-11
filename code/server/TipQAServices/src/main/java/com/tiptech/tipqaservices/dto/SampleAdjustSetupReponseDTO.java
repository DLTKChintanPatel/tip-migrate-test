// LINT_TAG 8C68AFFEB8053FE7345617F94DB2370350711738F989E8BD38CAA864315A8839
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
