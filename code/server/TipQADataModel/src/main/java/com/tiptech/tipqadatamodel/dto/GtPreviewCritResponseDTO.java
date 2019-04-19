
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class GtPreviewCritResponseDTO extends BaseDTO{
    private List<GtCriteriaDTO> gtPreviewCriteria;

    public List<GtCriteriaDTO> getGtPreviewCriteria() {
        return gtPreviewCriteria;
    }

    public void setGtPreviewCriteria(List<GtCriteriaDTO> gtPreviewCriteria) {
        this.gtPreviewCriteria = gtPreviewCriteria;
    }
    
}
