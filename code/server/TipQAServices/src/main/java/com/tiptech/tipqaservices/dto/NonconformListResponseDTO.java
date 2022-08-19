// LINT_TAG 7D761FBB8C46E9FFAD602040BB52E58D8071A234FC777C0D5F82E9B07E846506
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcSerialList;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class NonconformListResponseDTO extends BaseDTO {
    private List<Nonconform> ncList;
    private List<NcSerialList> serialMasterList;

    public List<Nonconform> getNcList() {
        return ncList;
    }

    public void setNcList(List<Nonconform> ncList) {
        this.ncList = ncList;
    }

    public List<NcSerialList> getSerialMasterList() {
        return serialMasterList;
    }

    public void setSerialMasterList(List<NcSerialList> serialMasterList) {
        this.serialMasterList = serialMasterList;
    }
}
