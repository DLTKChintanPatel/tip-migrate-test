// LINT_TAG 6B1A9177E3AD5B23E92111B7387AECE4CB304BF914429FAEBA1D0B777D589570
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.OpCritRequiredTools;
import java.util.List;

/**
 *
 * @author Anand
 */
public class SFEToolUsageResponseDTO extends BaseDTO{
    
    private List<SFEToolUsageDTO> sfeToolUsage;
    private List<OpCritRequiredTools> requiredToolsList;

    public List<SFEToolUsageDTO> getSfeToolUsage() {
        return sfeToolUsage;
    }

    public void setSfeToolUsage(List<SFEToolUsageDTO> sfeToolUsage) {
        this.sfeToolUsage = sfeToolUsage;
    }

    public List<OpCritRequiredTools> getRequiredToolsList() {
        return requiredToolsList;
    }

    public void setRequiredToolsList(List<OpCritRequiredTools> requiredToolsList) {
        this.requiredToolsList = requiredToolsList;
    }
}
