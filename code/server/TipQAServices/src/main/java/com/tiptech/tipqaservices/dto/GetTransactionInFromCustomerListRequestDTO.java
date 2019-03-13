// LINT_TAG ABEB64A48E1AD4FF4C36602022652C7B540683B18F3A6BE179CFAC8ED6D5F9AA

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class GetTransactionInFromCustomerListRequestDTO extends BaseRequestDTO{
    private String gtype;
    private String stockRoom;
    private List<String> toolNumList;
    
    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public List<String> getToolNumList() {
        return toolNumList;
    }

    public void setToolNumList(List<String> toolNumList) {
        this.toolNumList = toolNumList;
    }
    
}
