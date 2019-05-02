// LINT_TAG 8CC634A18D3C224CAC847855D2D644DC8DA31A725C1A6C5960C624BBE8E034EA

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtIssuedToUpdateDTO;
import java.util.List;


public class SaveGtIssuedToUpdateRequestDTO extends BaseRequestDTO{
    List<GtIssuedToUpdateDTO> transactionList;
    private String gtType;
    private String stockRoom;
    private String employee;
    List<String> warningAccepted;

    public SaveGtIssuedToUpdateRequestDTO() {
    }

    public List<GtIssuedToUpdateDTO> getTransactionList() {
        return transactionList;
    }

    public void setTransactionList(List<GtIssuedToUpdateDTO> transactionList) {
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
