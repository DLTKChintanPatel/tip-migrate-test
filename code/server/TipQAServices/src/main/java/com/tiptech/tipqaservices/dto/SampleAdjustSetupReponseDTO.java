// LINT_TAG 511A738BA96381F637BE34DB612892FDFA65B570A71DA86ED40DCB72DFBFAB13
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
