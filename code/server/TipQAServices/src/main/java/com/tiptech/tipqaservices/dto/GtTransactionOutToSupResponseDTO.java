// LINT_TAG B164F7F4715A8EE1B549FCC94F276111915388333719D5F89EF162BCCEAEB8F7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;
import java.util.Map;

/**
 *
 * @author Dhaivat
 */
public class GtTransactionOutToSupResponseDTO extends BaseDTO{
    private Map<String, String> failsList;
    private List<GtCheckoutPreventValidInfo> failedToolListForPreventValid;
    private List<CheckOutToolDisplayMessageDTO> checkedOutToolMessageList;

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
    
    
}
