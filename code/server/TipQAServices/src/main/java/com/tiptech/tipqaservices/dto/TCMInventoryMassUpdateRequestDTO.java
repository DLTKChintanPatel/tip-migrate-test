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
public class TCMInventoryMassUpdateRequestDTO extends BaseRequestDTO{
    private String newInvnStatus;
    private String massComments;
    private Long attachmentGroup;
    private List<String> inverntoryList;
    private List<Long> inverntoryPkList;

    public String getNewInvnStatus(){
        return newInvnStatus;
    }

    public void setNewInvnStatus(String newInvnStatus) {
        this.newInvnStatus = newInvnStatus;
    }

    public String getMassComments() {
        return massComments;
    }

    public void setMassComments(String massComments) {
        this.massComments = massComments;
    }

    public List<String> getInverntoryList() {
        return inverntoryList;
    }

    public void setInverntoryList(List<String> inverntoryList) {
        this.inverntoryList = inverntoryList;
    }

    public Long getAttachmentGroup() {
        return attachmentGroup;
    }

    public void setAttachmentGroup(Long attachmentGroup) {
        this.attachmentGroup = attachmentGroup;
    }

    public List<Long> getInverntoryPkList() {
        return inverntoryPkList;
    }

    public void setInverntoryPkList(List<Long> inverntoryPkList) {
        this.inverntoryPkList = inverntoryPkList;
    }
    
    
}
