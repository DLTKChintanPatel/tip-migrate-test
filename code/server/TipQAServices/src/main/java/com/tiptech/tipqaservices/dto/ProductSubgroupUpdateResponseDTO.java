// LINT_TAG A9894E5D0851EE2FE860A7C610A07C60F76C2B08E42B3B9B8952964DB41A0263
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.ChProductSubgroup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ProductSubgroupUpdateResponseDTO extends BaseRequestDTO {

    private ChProductSubgroup productSubgroupRecord;

    public ChProductSubgroup getProductSubgroupRecord() {
        return productSubgroupRecord;
    }

    public void setProductSubgroupRecord(ChProductSubgroup productSubgroupRecord) {
        this.productSubgroupRecord = productSubgroupRecord;
    }
    
}
