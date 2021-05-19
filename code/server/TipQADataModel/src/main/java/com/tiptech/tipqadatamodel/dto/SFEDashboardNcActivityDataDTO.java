// LINT_TAG FEB4ECB65767E0B263D67478A56DFC7B401A7965C83A8D1B91EB192782A3964B
package com.tiptech.tipqadatamodel.dto;
import java.io.IOException;
import java.io.Serializable;
import java.math.BigDecimal;
import java.util.Date;
import java.sql.SQLException;


public class SFEDashboardNcActivityDataDTO  extends BaseDTO implements Serializable {
    private String ncNumber;
    private String operatorCode;
    private String partNumber;
    private String author;
    private String responsible;
    private Date dateCreated;
    private String workOrder;

    public SFEDashboardNcActivityDataDTO() {
    }

    public SFEDashboardNcActivityDataDTO(Object[] element) {
        this.ncNumber = (String) element[0];
        this.operatorCode = (String) element[1];
        this.partNumber = (String) element[2];
        this.author = (String) element[3];
        this.responsible = (String) element[4];
        this.dateCreated = (Date)element[5];
        this.workOrder = (String) element[6];
    }

    public String getNcNumber() {
        return ncNumber;
    }

    public void setNcNumber(String ncNumber) {
        this.ncNumber = ncNumber;
    }

    public String getOperatorCode() {
        return operatorCode;
    }

    public void setOperatorCode(String operatorCode) {
        this.operatorCode = operatorCode;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getResponsible() {
        return responsible;
    }

    public void setResponsible(String responsible) {
        this.responsible = responsible;
    }

    public Date getDateCreated() {
        return dateCreated;
    }

    public void setDateCreated(Date dateCreated) {
        this.dateCreated = dateCreated;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }
}