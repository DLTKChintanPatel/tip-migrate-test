// LINT_TAG 77DADFFA34D72C63A2237E6EEA7309820D300978C0C21A5D4155EC245C22FCF5

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.FactoryDisposionCommentRelDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class FactoryDispositionCommentDataResponseDTO extends BaseDTO{
    private List<FactoryDisposionCommentRelDTO> factoryDispositionData;

    public List<FactoryDisposionCommentRelDTO> getFactoryDispositionData() {
        return factoryDispositionData;
    }

    public void setFactoryDispositionData(List<FactoryDisposionCommentRelDTO> factoryDispositionData) {
        this.factoryDispositionData = factoryDispositionData;
    }
    
}
