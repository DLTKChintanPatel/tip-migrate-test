// LINT_TAG A1D79DAF569FC85281ABEA56C596D3F723C5303F98FE666C674DD8322629E940

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.GtCritRequiredTools;
import java.util.List;

/**
 *
 * @author Anand
 */
public class GtProcessResponseDTO extends BaseDTO{
     
    private List<gtToolCriteriaDTO> toolCriteria;
    private List<GtCritRequiredTools> requiredTools;
    private GtCalRecord gtCalRecord;
    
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
