// LINT_TAG 8FFF40F78DAD4EC88FA0C8A6CF936B5675B36C5EEB9952A6FA1C24946C7577A9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmAppr;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author CSD5597
 */
public class DmDocumentNextStatusResponseDTO extends BaseDTO{
    
    private DmDocument dmDocument;
    private Boolean isCreateApprovalGroup;
    private List<DmAppr> dmApprGroup;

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
    
    
}
