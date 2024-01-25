// LINT_TAG 1801B64C5360B8E3E1B8B688597622509DEC0FC9BECC4502960E566AF9FBB2BB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author rafiul
 */
public class UpdateAssociatedInventoriesRequestDTO extends BaseRequestDTO{
    private List<RiTransactWithInventoriesDTO> transactList;
    private String inspectedBy;

    public UpdateAssociatedInventoriesRequestDTO() {}

    public List<RiTransactWithInventoriesDTO> getTransactList() {
        return transactList;
    }

    public void setTransactList(List<RiTransactWithInventoriesDTO> transactList) {
        this.transactList = transactList;
    }

    public String getInspectedBy() {
        return inspectedBy;
    }

    public void setInspectedBy(String inspectedBy) {
        this.inspectedBy = inspectedBy;
    }
}
