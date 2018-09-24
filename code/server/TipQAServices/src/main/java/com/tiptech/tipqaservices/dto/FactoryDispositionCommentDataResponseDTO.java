// LINT_TAG AE4C03A944CDB2A087CB1F99BEC71F01FA4DD46D347F65F183BF79A11DBBD663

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
