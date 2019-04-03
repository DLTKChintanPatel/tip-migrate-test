// LINT_TAG 2C74A5DD7D658A8F475186334ECD5B590AC191456A7DA388BA67451B0E7CC914

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class GtProcessResponseDTO extends BaseDTO{
    List<gtToolCriteriaDTO> toolCriteria;

    public List<gtToolCriteriaDTO> getToolCriteria() {
        return toolCriteria;
    }

    public void setToolCriteria(List<gtToolCriteriaDTO> toolCriteria) {
        this.toolCriteria = toolCriteria;
    }
}
