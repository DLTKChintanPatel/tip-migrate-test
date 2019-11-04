// LINT_TAG E5E2EAB53676EC425AA140284618DFC75FCBB4B17D49EB7310180569DB02315F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmAppr;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmNotifications;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.DmChildDocsResponseDTO;
import java.util.List;

/**
 *
 * @author CSD5597
 */
public class DmDocumentNextStatusResponseDTO extends BaseDTO{
    
    private DmDocument dmDocument;
    private Boolean isCreateApprovalGroup;
    private List<DmAppr> dmApprGroup;
    private List<DmNotifications> dmNotifications;
    
    //used for WR-REL Validation and processing DM's in same state
    List<DmChildDocsResponseDTO> childDocsFailures;

    public List<DmChildDocsResponseDTO> getChildDocsFailures() {
        return childDocsFailures;
    }

    public void setChildDocsFailures(List<DmChildDocsResponseDTO> childDocsFailures) {
        this.childDocsFailures = childDocsFailures;
    }

    public DmDocument getDmDocument() {
        return dmDocument;
    }

    public void setDmDocument(DmDocument dmDocument) {
        this.dmDocument = dmDocument;
    }

    public Boolean getIsCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setIsCreateApprovalGroup(Boolean isCreateApprovalGroup) {
        this.isCreateApprovalGroup = isCreateApprovalGroup;
    }

    public List<DmAppr> getDmApprGroup() {
        return dmApprGroup;
    }

    public void setDmApprGroup(List<DmAppr> dmApprGroup) {
        this.dmApprGroup = dmApprGroup;
    }

    public List<DmNotifications> getDmNotifications() {
        return dmNotifications;
    }

    public void setDmNotifications(List<DmNotifications> dmNotifications) {
        this.dmNotifications = dmNotifications;
    }
    
    
}
