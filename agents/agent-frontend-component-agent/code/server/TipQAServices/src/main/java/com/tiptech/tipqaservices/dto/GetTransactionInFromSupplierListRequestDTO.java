// LINT_TAG 1B0697F1FAC01E0FD74CC9969CDCBCBB88947192739F63055EBBB4B255AF93EC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class GetTransactionInFromSupplierListRequestDTO extends BaseRequestDTO{
    private String gtype;
    private String stockRoom;
    private List<String> toolNumList;

    public GetTransactionInFromSupplierListRequestDTO() {
    }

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
