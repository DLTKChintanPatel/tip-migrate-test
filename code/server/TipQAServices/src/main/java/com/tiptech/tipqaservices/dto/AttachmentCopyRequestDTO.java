// LINT_TAG E303CC404398B0DC257526A311DB52383FA8C68290BA9C534BEF2746BEC9A6D4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.interfaces.TipQADataModelIF;
import java.lang.reflect.Field;
import static java.util.Objects.isNull;

/**
 *
 * @author lgh
 */
public class AttachmentCopyRequestDTO implements TipQADataModelIF{
    private AttachmentRequestDTO copyFromAttachmentDTO;
    private AttachmentRequestDTO copyToAttachmentDTO;

    public AttachmentCopyRequestDTO() {
    }

    public AttachmentCopyRequestDTO(AttachmentRequestDTO copyFromAttachmentDTO, AttachmentRequestDTO copyToAttachmentDTO) {
        this.copyFromAttachmentDTO = copyFromAttachmentDTO;
        this.copyToAttachmentDTO = copyToAttachmentDTO;
    }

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
    public String toString() {
        StringBuilder strBuilder = new StringBuilder(100);
        strBuilder.append(this.getClass().getCanonicalName());
        strBuilder.append(" STARTS \n");
        strBuilder.append(super.toString());
        for (Field field : this.getClass().getDeclaredFields()){
            try {
                field.setAccessible(true);
                strBuilder.append(field.getName());
                strBuilder.append(" : ");
                if (!isNull(field.get(this))){
                    strBuilder.append(field.get(this).toString());
                } else {
                    strBuilder.append("null");
                }
                strBuilder.append("\n");
            } catch (IllegalArgumentException | IllegalAccessException e) {
                //do nothing since this method is only for logging
            }
        }
        strBuilder.append(this.getClass().getCanonicalName());
        strBuilder.append(" ENDS \n");
        return strBuilder.toString();
    }
}
