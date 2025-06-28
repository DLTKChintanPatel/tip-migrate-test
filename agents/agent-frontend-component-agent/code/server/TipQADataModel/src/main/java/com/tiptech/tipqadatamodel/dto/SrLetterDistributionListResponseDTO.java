// LINT_TAG 6C4BB1276DF0C51CBB069573ED67D7A6E04F4D8F27D18D2BF094D8DE56C7CA71
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SrLetterDistribution;

import java.util.List;

public class SrLetterDistributionListResponseDTO extends BaseDTO{
    public List<SrLetterDistribution> getSrLetterDistributionList() {
        return srLetterDistributionList;
    }

    public void setSrLetterDistributionList(List<SrLetterDistribution> srLetterDistributionList) {
        this.srLetterDistributionList = srLetterDistributionList;
    }

    private List<SrLetterDistribution> srLetterDistributionList;
    
}
