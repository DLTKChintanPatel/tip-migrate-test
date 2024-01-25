// LINT_TAG 892676E961E5AAA793EF269C0566E2CDE09E019D5B7BAF4513C3F12A8C2EE5B7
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
