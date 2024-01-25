// LINT_TAG 8408B890963915A98A783DE8B5A33582CF4AD60259DFB57EA5D4B17D13407DB8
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
public class GtTransactionOutToTransResponseDTO extends BaseDTO{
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
