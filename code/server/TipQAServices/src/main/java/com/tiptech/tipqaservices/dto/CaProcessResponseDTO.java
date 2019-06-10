// LINT_TAG 2B0B3FEABE8744C8C0AD75B86C01DA87E87145AA81F9392A8EC60D3B036396FE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.CalineCaCo;
import com.tiptech.tipqadatamodel.domain.CalineCls;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class CaProcessResponseDTO extends BaseDTO{
    
    private Correct caRecord;
    private List<CalineCaCo> calineCaCo;
    private List<CalineCls> calineCls;
    private Boolean isCreateApprovalGroup;
    private List<GApprGroupsToLoginRel> loginIdList;

    public List<GApprGroupsToLoginRel> getLoginIdList() {
        return loginIdList;
    }

    public void setLoginIdList(List<GApprGroupsToLoginRel> loginIdList) {
        this.loginIdList = loginIdList;
    }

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
