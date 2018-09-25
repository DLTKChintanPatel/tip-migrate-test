// LINT_TAG 1DEAF4BBB25213BAC7EC0C56F22390A2B94CBEC7099B8EA267FEA81D6ACB3A6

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
