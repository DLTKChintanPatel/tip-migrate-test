// LINT_TAG ACB27D80C08F0E2E98DA5B8CA9239A087B00833ED04BD090435401D2431D39FD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.IPInspectRecord;
import com.tiptech.tipqadatamodel.dto.IpRecordToProcDTO;
import com.tiptech.tipqadatamodel.dto.SerialDTO;
import java.util.List;

/**
 *
 * @author rs
 */
public class SaveIpMaintenanceRequestDTO extends BaseRequestDTO {
    private IPInspectRecord ipRec;
    private List<SerialDTO> serialList;
    private List<IpRecordToProcDTO> processCodeRel;

    public SaveIpMaintenanceRequestDTO(IPInspectRecord ipRec, List<SerialDTO> serialList, List<IpRecordToProcDTO> processCodeRel) {
        this.ipRec = ipRec;
        this.serialList = serialList;
        this.processCodeRel = processCodeRel;
    }

    public SaveIpMaintenanceRequestDTO() {
    }

    public IPInspectRecord getIpRec() {
        return ipRec;
    }

    public void setIpRec(IPInspectRecord ipRec) {
        this.ipRec = ipRec;
    }

    public List<SerialDTO> getSerialList() {
        return serialList;
    }

    public void setSerialList(List<SerialDTO> serialList) {
        this.serialList = serialList;
    }

    public List<IpRecordToProcDTO> getProcessCodeRel() {
        return processCodeRel;
    }

    public void setProcessCodeRel(List<IpRecordToProcDTO> processCodeRel) {
        this.processCodeRel = processCodeRel;
    }
 
}
