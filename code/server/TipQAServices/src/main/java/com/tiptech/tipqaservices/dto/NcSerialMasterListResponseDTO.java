// LINT_TAG E8F3FE52EC99521A574592F546B4CF7ECC5B140BB148F62E0050528C36C5E9D1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcSerialCls;
import com.tiptech.tipqadatamodel.domain.NcSerialDisp;
import com.tiptech.tipqadatamodel.domain.NcSerialMaster;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class NcSerialMasterListResponseDTO extends BaseDTO{
    private List<NcSerialMaster> ncSerialMasterList;
    private List<NcSerialMaster> ncSerialMasterForUnassigned;
    private List<NcSerialCls> ncSerialClsList;
    private List<NcSerialDisp> ncSerialDispList;

    public List<NcSerialMaster> getNcSerialMasterList() {
        return ncSerialMasterList;
    }

    public void setNcSerialMasterList(List<NcSerialMaster> ncSerialMasterList) {
        this.ncSerialMasterList = ncSerialMasterList;
    }

    public List<NcSerialMaster> getNcSerialMasterForUnassigned() {
        return ncSerialMasterForUnassigned;
    }

    public void setNcSerialMasterForUnassigned(List<NcSerialMaster> ncSerialMasterForUnassigned) {
        this.ncSerialMasterForUnassigned = ncSerialMasterForUnassigned;
    }

    public List<NcSerialCls> getNcSerialClsList() {
        return ncSerialClsList;
    }

    public void setNcSerialClsList(List<NcSerialCls> ncSerialClsList) {
        this.ncSerialClsList = ncSerialClsList;
    }

    public List<NcSerialDisp> getNcSerialDispList() {
        return ncSerialDispList;
    }

    public void setNcSerialDispList(List<NcSerialDisp> ncSerialDispList) {
        this.ncSerialDispList = ncSerialDispList;
    }

    @Override
    public String toString() {
        return "NcSerialMasterListResponseDTO{" +
                "ncSerialMasterList=" + ncSerialMasterList +
                ", ncSerialMasterForUnassigned=" + ncSerialMasterForUnassigned +
                ", ncSerialClsList=" + ncSerialClsList +
                ", ncSerialDispList=" + ncSerialDispList +
                '}';
    }

}
