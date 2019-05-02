// LINT_TAG 31698D125AFAB1F01E85E8730135974190D39BB98B5C02D8344457F20AC74A98

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import java.util.List;

/**
 *
 * @author Anand
 */
public class GtProcessResponseDTO extends BaseDTO{
     
    private List<gtToolCriteriaDTO> toolCriteria;
    private GtCalRecord gtCalRecord;
    
    public List<gtToolCriteriaDTO> getToolCriteria() {
        return toolCriteria;
    }

    public void setToolCriteria(List<gtToolCriteriaDTO> toolCriteria) {
        this.toolCriteria = toolCriteria;
    }

    public GtCalRecord getGtCalRecord() {
        return gtCalRecord;
    }

    public void setGtCalRecord(GtCalRecord gtCalRecord) {
        this.gtCalRecord = gtCalRecord;
    }
     
}
