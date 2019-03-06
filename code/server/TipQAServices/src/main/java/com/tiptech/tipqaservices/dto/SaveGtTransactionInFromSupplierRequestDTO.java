// LINT_TAG 74B36AD048A7757C6CDBFB38D3350BECC716B04165BA99C624F6546CF15484FB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInFromSupplierDTO;
import java.util.List;

public class SaveGtTransactionInFromSupplierRequestDTO extends BaseRequestDTO{
    private List<GtTransactionInFromSupplierDTO> transactionList;
    private String gtType;
    private String stockRoom;
    private String employee;
    List<String> warningAccepted;

    public SaveGtTransactionInFromSupplierRequestDTO() {
    }

    public List<GtTransactionInFromSupplierDTO> getTransactionList() {
        return transactionList;
    }

    public void setTransactionList(List<GtTransactionInFromSupplierDTO> transactionList) {
        this.transactionList = transactionList;
    }

    public String getGtType() {
        return gtType;
    }

    public void setGtType(String gtType) {
        this.gtType = gtType;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getEmployee() {
        return employee;
    }

    public void setEmployee(String employee) {
        this.employee = employee;
    }

    public List<String> getWarningAccepted() {
        return warningAccepted;
    }

    public void setWarningAccepted(List<String> warningAccepted) {
        this.warningAccepted = warningAccepted;
    }
    
}
