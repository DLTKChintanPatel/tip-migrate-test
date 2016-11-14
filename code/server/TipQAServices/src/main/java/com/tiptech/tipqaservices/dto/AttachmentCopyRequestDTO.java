/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;

/**
 *
 * @author lgh
 */
public class AttachmentCopyRequestDTO {
    private AttachmentRequestDTO copyFromAttachmentDTO;
    private AttachmentRequestDTO copyToAttachmentDTO;

    public AttachmentRequestDTO getCopyFromAttachmentDTO() {
        return copyFromAttachmentDTO;
    }

    public void setCopyFromAttachmentDTO(AttachmentRequestDTO copyFromAttachmentDTO) {
        this.copyFromAttachmentDTO = copyFromAttachmentDTO;
    }

    public AttachmentRequestDTO getCopyToAttachmentDTO() {
        return copyToAttachmentDTO;
    }

    public void setCopyToAttachmentDTO(AttachmentRequestDTO copyToAttachmentDTO) {
        this.copyToAttachmentDTO = copyToAttachmentDTO;
    }
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n copyFromAttachmentDTO : ")
                .append(this.copyFromAttachmentDTO)
                .append("/n copyToAttachmentDTO : ")
                .append(this.copyToAttachmentDTO);

            return strBu.toString(); 
    }
}
