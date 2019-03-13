// LINT_TAG B848F6221DD1433AC427661BA20F7531B5EFCBA94352055542F26E944A00629E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;


public class GetTransactionInFromTransferListRequestDTO extends BaseRequestDTO{
    private String gtype;
    private String stockRoom;
    private List<String> toolNumList;

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public void setToolNumList(List<String> toolNumList) {
        this.toolNumList = toolNumList;
    }

    public String getGtype() {
        return gtype;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public List<String> getToolNumList() {
        return toolNumList;
    }
}
