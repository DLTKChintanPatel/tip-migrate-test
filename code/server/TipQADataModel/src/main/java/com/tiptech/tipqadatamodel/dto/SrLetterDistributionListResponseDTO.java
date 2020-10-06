// LINT_TAG 42A9688266BA68B4FD1DB6349D79748E7B0F87968B9C96FC58F432C06BA7CD5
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
