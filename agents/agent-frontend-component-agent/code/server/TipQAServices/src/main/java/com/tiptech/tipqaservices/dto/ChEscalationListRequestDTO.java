// LINT_TAG D7CF2078E119B7203E422F5BDBA395ED4420F2165B8DF3AE9BCE2BA43FC65160
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.Date;
import java.util.List;


public class ChEscalationListRequestDTO extends BaseRequestDTO{
    private List<String> chType;
    private String chnumber;
    private Date nextEscDateFrom;
    private Date nextEscDateTo;
    private List<String> selectedChStatus;

    public void setChType(List<String>  chType) {
        this.chType = chType;
    }

    public void setChnumber(String chnumber) {
        this.chnumber = chnumber;
    }

    public void setNextEscDateFrom(Date nextEscDateFrom) {
        this.nextEscDateFrom = nextEscDateFrom;
    }

    public void setNextEscDateTo(Date nextEscDateTo) {
        this.nextEscDateTo = nextEscDateTo;
    }

    public void setSelectedChStatus(List<String> selectedChStatus) {
        this.selectedChStatus = selectedChStatus;
    }

    public List<String>  getChType() {
        return chType;
    }

    public String getChnumber() {
        return chnumber;
    }

    public Date getNextEscDateFrom() {
        return nextEscDateFrom;
    }

    public Date getNextEscDateTo() {
        return nextEscDateTo;
    }

    public List<String> getSelectedChStatus() {
        return selectedChStatus;
    }
}
