// LINT_TAG 2D459CCCD8991B163D1F0536572CA991E1AC4D153852ADF71211D92909F08B56

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtResultToolUsage;
import java.util.List;

/**
 *
 * @author Anand
 */
public class GtResultToolUsageResponseDTO extends BaseDTO{
    private List<GtResultToolUsage> gtResultToolUsageList;

    public List<GtResultToolUsage> getGtResultToolUsageList() {
        return gtResultToolUsageList;
    }

    public void setGtResultToolUsageList(List<GtResultToolUsage> gtResultToolUsageList) {
        this.gtResultToolUsageList = gtResultToolUsageList;
    }
    
} 
