/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.dto.NcLineDTO;
import com.tiptech.tipqadatamodel.dto.NcSerialCreateDTO;
import java.util.List;

/**
 *
 * @author lgh
 */
public class NonconformanceDTO extends BaseNonconformanceDTO {
    private List<TraceableElementDTO> serialMaster;
    private List<NcLineDTO> ncline;
    private List<NcSerialCreateDTO> serialCreate;
    private NcType ncTypeObject; 
    private NcPwadmin ncPwadminObject;
    private Nonconform ncRecord;


    public List<TraceableElementDTO> getSerialMaster() {
        return serialMaster;
    }

    public void setSerialMaster(List<TraceableElementDTO> serialMaster) {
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

    public NcPwadmin getNcPwadminObject() {
        return ncPwadminObject;
    }

    public void setNcPwadminObject(NcPwadmin ncPwadminObject) {
        this.ncPwadminObject = ncPwadminObject;
    }

    public Nonconform getNcRecord() {
        return ncRecord;
    }

    public void setNcRecord(Nonconform ncRecord) {
        this.ncRecord = ncRecord;
    }

    @Override
    public String toString() {
        return super.toString(); //To change body of generated methods, choose Tools | Templates.
    }
    
    
}
