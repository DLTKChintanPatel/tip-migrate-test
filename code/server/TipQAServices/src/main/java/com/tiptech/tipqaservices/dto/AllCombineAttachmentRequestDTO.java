package com.tiptech.tipqaservices.dto;

import java.util.List;

public class AllCombineAttachmentRequestDTO {
    List<CombineAttachmentRequestDTO> allAttachListToCombine;

    public List<CombineAttachmentRequestDTO> getAllAttachListToCombine() {
        return allAttachListToCombine;
    }

    public void setAllAttachListToCombine(List<CombineAttachmentRequestDTO> allAttachListToCombine) {
        this.allAttachListToCombine = allAttachListToCombine;
    }
}
