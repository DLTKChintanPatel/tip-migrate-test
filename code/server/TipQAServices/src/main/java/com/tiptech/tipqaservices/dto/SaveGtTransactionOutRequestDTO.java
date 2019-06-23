// LINT_TAG 806877E85628F541E4EF03833B912F5DB71D8DCD5A0F06D586443EC444B7D57D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class SaveGtTransactionOutRequestDTO extends BaseRequestDTO{
    private List<String> transactionToolList;
    private String gtType;
    private String stockRoom;
    private String employee;
    private List<String> warningAccepted;
    private String empSupervisor;
//    private String businessUnit;
    private CheckOutByEmpScreenInfoObj employeeScreenInfo;
    private CheckOutToSupScreenInfoObj supplierScreenInfo;
    private CheckOutToCustScreenInfoObj customerScreenInfo;

    public List<String> getTransactionToolList() {
        return transactionToolList;
    }

    public void setTransactionToolList(List<String> transactionToolList) {
        this.transactionToolList = transactionToolList;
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

//    public String getBusinessUnit() {
//        return businessUnit;
//    }
//
//    public void setBusinessUnit(String businessUnit) {
//        this.businessUnit = businessUnit;
//    }

    public CheckOutByEmpScreenInfoObj getEmployeeScreenInfo() {
        return employeeScreenInfo;
    }

    public void setEmployeeScreenInfo(CheckOutByEmpScreenInfoObj employeeScreenInfo) {
        this.employeeScreenInfo = employeeScreenInfo;
    }

    public CheckOutToSupScreenInfoObj getSupplierScreenInfo() {
        return supplierScreenInfo;
    }

    public void setSupplierScreenInfo(CheckOutToSupScreenInfoObj supplierScreenInfo) {
        this.supplierScreenInfo = supplierScreenInfo;
    }

    public CheckOutToCustScreenInfoObj getCustomerScreenInfo() {
        return customerScreenInfo;
    }

    public void setCustomerScreenInfo(CheckOutToCustScreenInfoObj customerScreenInfo) {
        this.customerScreenInfo = customerScreenInfo;
    }

    public String getEmpSupervisor() {
        return empSupervisor;
    }

    public void setEmpSupervisor(String empSupervisor) {
        this.empSupervisor = empSupervisor;
    }
    
    
    
}
