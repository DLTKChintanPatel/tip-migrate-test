// LINT_TAG 8E09CE6E799E1DBC5BA8D90F5DC4F4B64EAD3283A554400C17E45B83BC350029
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GItemMasterHold;
import com.tiptech.tipqadatamodel.domain.GItemMasterHoldAudit;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class ItemMasterHoldListResponseDTO extends BaseDTO{
    private List<GItemMasterHold> gItemMasterHoldList;
    private List<GItemMasterHoldAudit> gItemMasterHoldAuditList;

    public List<GItemMasterHold> getgItemMasterHoldList() {
        return gItemMasterHoldList;
    }

    public void setgItemMasterHoldList(List<GItemMasterHold> gItemMasterHoldList) {
        this.gItemMasterHoldList = gItemMasterHoldList;
    }

    public List<GItemMasterHoldAudit> getgItemMasterHoldAuditList() {
        return gItemMasterHoldAuditList;
    }

    public void setgItemMasterHoldAuditList(List<GItemMasterHoldAudit> gItemMasterHoldAuditList) {
        this.gItemMasterHoldAuditList = gItemMasterHoldAuditList;
    }


    
}
