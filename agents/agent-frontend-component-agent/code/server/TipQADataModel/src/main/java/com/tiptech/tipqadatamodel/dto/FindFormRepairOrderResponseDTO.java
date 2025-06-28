package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GRepairOrders;
import java.util.List;

/**
 *
 * @author Anand
 */
public class FindFormRepairOrderResponseDTO extends BaseDTO{
    private List<GRepairOrders> repairOrderList;

    public List<GRepairOrders> getRepairOrderList() {
        return repairOrderList;
    }

    public void setRepairOrderList(List<GRepairOrders> repairOrderList) {
        this.repairOrderList = repairOrderList;
    }
        
}
