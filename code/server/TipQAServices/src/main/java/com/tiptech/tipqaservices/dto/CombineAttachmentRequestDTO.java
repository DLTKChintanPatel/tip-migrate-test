package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.interfaces.TipQADataModelIF;

import java.util.List;

public class CombineAttachmentRequestDTO implements TipQADataModelIF {
    private List<AttachmentRequestDTO> attachListToCombine;
    private String destBusinessUnit;
    private String destModuleType;

    public List<AttachmentRequestDTO> getAttachListToCombine() {
        return attachListToCombine;
    }

    public void setAttachListToCombine(List<AttachmentRequestDTO> attachListToCombine) {
        this.attachListToCombine = attachListToCombine;
    }

    public String getDestBusinessUnit() {
        return destBusinessUnit;
    }

    public void setDestBusinessUnit(String destBusinessUnit) {
        this.destBusinessUnit = destBusinessUnit;
    }

    public String getDestModuleType() {
        return destModuleType;
    }

    public void setDestModuleType(String destModuleType) {
        this.destModuleType = destModuleType;
    }
}
