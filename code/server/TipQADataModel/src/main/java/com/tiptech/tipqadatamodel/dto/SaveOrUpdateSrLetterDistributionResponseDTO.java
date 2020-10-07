// LINT_TAG F150605B15D606FE1ADDA86B523B9F89F92A4549A63ABA1348AFA91D5708C807
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SrLetterDistribution;

public class SaveOrUpdateSrLetterDistributionResponseDTO extends BaseDTO{
    private SrLetterDistribution srLetterDistributionRecord;

    public SaveOrUpdateSrLetterDistributionResponseDTO() {
    }

    public SrLetterDistribution getSrLetterDistributionRecord() {
        return srLetterDistributionRecord;
    }

    public void setSrLetterDistributionRecord(SrLetterDistribution srLetterDistributionRecord) {
        this.srLetterDistributionRecord = srLetterDistributionRecord;
    }
}
