//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dto;

import java.util.ArrayList;
import java.util.List;

public class NcApprovalResultListDTO {

    private List<NcApprovalResultDTO> ncApprovalResultList;

    public NcApprovalResultListDTO(){
        ncApprovalResultList = new ArrayList();
    }
    
    public List<NcApprovalResultDTO> getNcApprovalResultList() {
        return ncApprovalResultList;
    }

    public void setNcApprovalResultList(List<NcApprovalResultDTO> ncApprovalResultList) {
        this.ncApprovalResultList = ncApprovalResultList;
    }
}
