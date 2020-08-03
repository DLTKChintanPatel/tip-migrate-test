// LINT_TAG BCEBC6B533C4803EF5EE1C895442FE1A6AD3303CB5183F4783912D20DE277532
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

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
    private List<NcSerialMaster> ncSerialClsList;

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

    public List<NcSerialMaster> getNcSerialClsList() {
        return ncSerialClsList;
    }

    public void setNcSerialClsList(List<NcSerialMaster> ncSerialClsList) {
        this.ncSerialClsList = ncSerialClsList;
    }

    @Override
    public String toString() {
        return "NcSerialMasterListResponseDTO{" + "ncSerialMasterList=" + ncSerialMasterList + ", ncSerialMasterForUnassigned=" + ncSerialMasterForUnassigned + '}';
    }
    
    

}
