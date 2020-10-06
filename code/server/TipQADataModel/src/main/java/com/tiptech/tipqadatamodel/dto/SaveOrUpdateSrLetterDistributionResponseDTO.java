// LINT_TAG 212BA80157F2AB37662D6283F1FC3B5ACABCC1188EB46DEF9AD601849D61C351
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
