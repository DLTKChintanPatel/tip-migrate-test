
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
