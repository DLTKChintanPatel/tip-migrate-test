// LINT_TAG 5F3221CDFCEFC2AF5AB8C26A9B4194A712C755754BF36B99683B2BC3CD44CF23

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
