// LINT_TAG E27DB082907BAFDA7F229735A2FD9DB888FA6E213C44EAFA97CDD6BE63CF69D2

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
