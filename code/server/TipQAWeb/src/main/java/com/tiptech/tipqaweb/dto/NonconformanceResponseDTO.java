/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.dto;

import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.dto.NcLineDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialCreateDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialMasterDTO;
import java.util.List;

/**
 *
 * @author lgh
 */
public class NonconformanceResponseDTO extends BaseNonconformanceDTO {
    private List<NcSerialMasterDTO> serialMaster;
    private List<NcLineDTO> ncline;
    private List<NcSerialCreateDTO> serialCreate;
    private NcType ncTypeObject;    


    public List<NcSerialMasterDTO> getSerialMaster() {
        return serialMaster;
    }

    public void setSerialMaster(List<NcSerialMasterDTO> serialMaster) {
        this.serialMaster = serialMaster;
    }

    public List<NcLineDTO> getNcline() {
        return ncline;
    }

    public void setNcline(List<NcLineDTO> ncline) {
        this.ncline = ncline;
    }

    public List<NcSerialCreateDTO> getSerialCreate() {
        return serialCreate;
    }

    public void setSerialCreate(List<NcSerialCreateDTO> serialCreate) {
        this.serialCreate = serialCreate;
    }

    public NcType getNcTypeObject() {
        return ncTypeObject;
    }

    public void setNcTypeObject(NcType ncTypeObject) {
        this.ncTypeObject = ncTypeObject;
    }
}
