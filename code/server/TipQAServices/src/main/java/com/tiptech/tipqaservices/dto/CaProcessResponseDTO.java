// LINT_TAG 938C54465B3A96F783D147AE78599CC46E6CF7C68A6FEA8787052C03339FFD0A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.CalineCls;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CaProcessResponseDTO extends BaseDTO{
    
    private Correct caRecord;
    private List<CalineCaCo> calineCaCo;
    private List<CalineCls> calineCls;
    private Boolean isCreateApprovalGroup;

    public Correct getCaRecord() {
        return caRecord;
    }

    public void setCaRecord(Correct caRecord) {
        this.caRecord = caRecord;
    }

    public List<CalineCaCo> getCalineCaCo() {
        return calineCaCo;
    }

    public void setCalineCaCo(List<CalineCaCo> calineCaCo) {
        this.calineCaCo = calineCaCo;
    }

    public List<CalineCls> getCalineCls() {
        return calineCls;
    }

    public void setCalineCls(List<CalineCls> calineCls) {
        this.calineCls = calineCls;
    }

    public Boolean getIsCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setIsCreateApprovalGroup(Boolean isCreateApprovalGroup) {
        this.isCreateApprovalGroup = isCreateApprovalGroup;
    }

    @Override
    public String toString() {
        return "CaProcessResponseDTO{" + "caRecord=" + caRecord + ", calineCaCo=" + calineCaCo + ", calineCls=" + calineCls + ", isCreateApprovalGroup=" + isCreateApprovalGroup + '}';
    }
  

}
