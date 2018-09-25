// LINT_TAG 32033EA832968D3CDBD9E476970AF579935E775A5132CD83849C2CB713B8E991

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
