// LINT_TAG B95BA185CA0E090D52DC1AA2DFFE584F648AA15CF452133BBAA1287AB57A65AA
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInFromCustomerDTO;
import java.util.List;

public class SaveGtTransactionInFromCustomerRequestDTO extends BaseRequestDTO{
    private List<GtTransactionInFromCustomerDTO> transactionList;
    private String gtType;
    private String stockRoom;
    private String employee;
    List<String> warningAccepted;

    public SaveGtTransactionInFromCustomerRequestDTO() {
    }

    public List<GtTransactionInFromCustomerDTO> getTransactionList() {
        return transactionList;
    }

    public void setTransactionList(List<GtTransactionInFromCustomerDTO> transactionList) {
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
