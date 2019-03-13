// LINT_TAG 395C36212FC2D257F81405BDEE6FB6734D0E913B507480D6C86749064E74F3D7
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
