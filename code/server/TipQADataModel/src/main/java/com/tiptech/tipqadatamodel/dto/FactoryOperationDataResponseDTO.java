// LINT_TAG BE9B1DEF1D1C6008B063ED9B81A0CB3AEBD2AADC0D7315E770C55B29ED0C21B9

package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Anand
 */
public class FactoryOperationDataResponseDTO extends BaseDTO{
    private List<FactoryOperationRelDTO> factoryOperationData;

    public List<FactoryOperationRelDTO> getFactoryOperationData() {
        return factoryOperationData;
    }

    public void setFactoryOperationData(List<FactoryOperationRelDTO> factoryOperationData) {
        this.factoryOperationData = factoryOperationData;
    }

}
