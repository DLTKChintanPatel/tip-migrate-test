// LINT_TAG 6BE75C8CED8BB5D8DF04885799F75B887A77ED282770E17BC2E0486F1063CE56

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.GtCritRequiredTools;
import com.tiptech.tipqadatamodel.domain.GtResultToolUsage;
import java.util.List;

/**
 *
 * @author Anand
 */
public class GtProcessResponseDTO extends BaseDTO{
     
    private List<gtToolCriteriaDTO> toolCriteria;
    private List<GtCritRequiredTools> requiredTools;
    private List<GtResultToolUsage> gtToolUsage;
    private GtCalRecord gtCalRecord;

    public List<GtResultToolUsage> getGtToolUsage() {
        return gtToolUsage;
    }

    public void setGtToolUsage(List<GtResultToolUsage> gtToolUsage) {
        this.gtToolUsage = gtToolUsage;
    }
    
    public List<gtToolCriteriaDTO> getToolCriteria() {
        return toolCriteria;
    }

    public void setToolCriteria(List<gtToolCriteriaDTO> toolCriteria) {
        this.toolCriteria = toolCriteria;
    }

    public List<GtCritRequiredTools> getRequiredTools() {
        return requiredTools;
    }

    public void setRequiredTools(List<GtCritRequiredTools> requiredTools) {
        this.requiredTools = requiredTools;
    }

    public GtCalRecord getGtCalRecord() {
        return gtCalRecord;
    }

    public void setGtCalRecord(GtCalRecord gtCalRecord) {
        this.gtCalRecord = gtCalRecord;
    }
     
}
