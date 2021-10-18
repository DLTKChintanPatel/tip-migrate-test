// LINT_TAG BEA5785D0668D00545C2BC35BAC0208879BD2E238367ADF2D0B2D4CD650C2CA9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GtInventoryTrans;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class GtInventoryTransListResponseDTO extends BaseDTO {
    private List<GtInventoryTrans> viewConsumableTransactionsList;

    public List<GtInventoryTrans> getViewConsumableTransactionsList() {
        return viewConsumableTransactionsList;
    }

    public void setViewConsumableTransactionsList(List<GtInventoryTrans> viewConsumableTransactionsList) {
        this.viewConsumableTransactionsList = viewConsumableTransactionsList;
    }
}
