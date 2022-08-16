// LINT_TAG 5770CDEBC7FB8F94FB6FC25B4BB0B43FAB1E8C5D88B9656D6FA84194F7BDCB86
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;
import java.util.Map;

/**
 *
 * @author Dhaivat
 */
public class GtTransactionOutToCustResponseDTO extends BaseDTO{
    private Map<String, String> failsList;
    private List<GtCheckoutPreventValidInfo> failedToolListForPreventValid;
    private List<CheckOutToolDisplayMessageDTO> checkedOutToolMessageList;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateSent;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateOfExpectedReturn;
    private  boolean isFromCustomer;
    public Map<String, String> getFailsList() {
        return failsList;
    }

    public void setFailsList(Map<String, String> failsList) {
        this.failsList = failsList;
    }

    public List<GtCheckoutPreventValidInfo> getFailedToolListForPreventValid() {
        return failedToolListForPreventValid;
    }

    public void setFailedToolListForPreventValid(List<GtCheckoutPreventValidInfo> failedToolListForPreventValid) {
        this.failedToolListForPreventValid = failedToolListForPreventValid;
    }

    public List<CheckOutToolDisplayMessageDTO> getCheckedOutToolMessageList() {
        return checkedOutToolMessageList;
    }

    public void setCheckedOutToolMessageList(List<CheckOutToolDisplayMessageDTO> checkedOutToolMessageList) {
        this.checkedOutToolMessageList = checkedOutToolMessageList;
    }

    public Date getDateSent() {
        return dateSent;
    }

    public void setDateSent(Date dateSent) {
        this.dateSent = dateSent;
    }

    public Date getDateOfExpectedReturn() {
        return dateOfExpectedReturn;
    }

    public void setDateOfExpectedReturn(Date dateOfExpectedReturn) {
        this.dateOfExpectedReturn = dateOfExpectedReturn;
    }

    public void setFromCustomer(boolean fromCustomer) {
        isFromCustomer = fromCustomer;
    }

    public boolean isFromCustomer() {
        return isFromCustomer;
    }

}
