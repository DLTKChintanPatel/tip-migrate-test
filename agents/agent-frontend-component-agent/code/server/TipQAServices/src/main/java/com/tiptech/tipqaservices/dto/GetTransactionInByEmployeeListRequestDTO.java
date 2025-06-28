// LINT_TAG F616BDA73B827A4C9DDEAFA77FFB728A29ABAF6EC12A56167EF4C100D7BA503C

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class GetTransactionInByEmployeeListRequestDTO extends BaseRequestDTO{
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
