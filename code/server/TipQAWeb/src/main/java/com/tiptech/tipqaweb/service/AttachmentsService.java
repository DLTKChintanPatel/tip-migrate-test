package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import java.sql.SQLException;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author rjw
 */

@Service
@Scope("singleton")
public class AttachmentsService {
    @Autowired
    private AttachmentsDAO attachmentsDAO;
    
    public List<AttachmentResponseDTO> getAttachmentList(AttachmentRequestDTO aRequest) throws SQLException {
        return attachmentsDAO.getAttachmentList(aRequest);
    }

    public AttachmentResponseDTO getAttachment(AttachmentRequestDTO aRequest) throws SQLException {
        return attachmentsDAO.getAttachment(aRequest);
    }
    
    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest) throws SQLException {
        return attachmentsDAO.updateAttachment(aRequest);
    }
    
}
