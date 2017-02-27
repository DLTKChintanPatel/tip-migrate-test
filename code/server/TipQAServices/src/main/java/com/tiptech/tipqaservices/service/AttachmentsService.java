package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AttachmentsDAO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.enums.UpdateKind;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.PropertyHelper.getNullPropertyNames;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.sql.SQLException;
import java.util.List;
import static java.util.Objects.isNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author rjw
 */

@Service(value = "AttachmentsService")
@Scope("singleton")
public class AttachmentsService {
    @Autowired
    private AttachmentsDAO attachmentsDAO;
    
    public List<AttachmentResponseDTO> getAttachmentList(AttachmentRequestDTO aRequest) throws SQLException {
        return attachmentsDAO.getAttachmentList(aRequest);
    }

    public AttachmentResponseDTO getAttachment(AttachmentRequestDTO aRequest) throws SQLException {
        if (isNull(aRequest)) {
            throw new IllegalArgumentException(DebugUtility.objToString(aRequest, AttachmentRequestDTO.class));
        }
        AttachmentResponseDTO response = attachmentsDAO.getAttachment(aRequest);
        //lgh: kind of a way to get one attachment in an adhoc manner. implemented for the ip result image that displays inline.
        if (aRequest.getAtSn() == 0 && aRequest.getAttachmentGrp() > 0) {
            List<AttachmentResponseDTO> responses = attachmentsDAO.getAttachmentList(aRequest);
            
            if (responses != null && responses.size() > 0) {
                AttachmentResponseDTO attachmentDTO = responses.get(0);
                AttachmentRequestDTO tempRequest = new AttachmentRequestDTO();
                
                tempRequest.setAtSn(attachmentDTO.getAtSn());
                tempRequest.setAtRev(attachmentDTO.getAtRev());
                tempRequest.setAttachmentGrp(attachmentDTO.getAttachmentGrp());
                tempRequest.setBusinessUnit(attachmentDTO.getBusinessUnit());
                
                tempRequest.setModuleType(aRequest.getModuleType());
                tempRequest.setrStatus(aRequest.getrStatus());
                
                response = attachmentsDAO.getAttachment(tempRequest);
            } 
        }
        return response;
    }
    
    public AttachmentResponseDTO updateAttachment(AttachmentUpdateRequestDTO aRequest) throws SQLException {
        return attachmentsDAO.updateAttachment(aRequest);
    }
    
    public AttachmentResponseDTO getDMDocumentFile(long dmsn, String docRev, String fileName, String businessUnit) throws SQLException {
        String newFileName = "Rev" + docRev + fileName;
        AttachmentResponseDTO response = attachmentsDAO.getDMDocumentFile(dmsn, businessUnit);
        
        //TODO lgh: we also need to update DM_NOTIFICATIONS?
        
        response.setFilename(newFileName);
        return response;
    }
	
    public long copyAttachments(AttachmentCopyRequestDTO request) throws SQLException {
        if (isNull(request) || isNull(request.getCopyToAttachmentDTO()) || isNull(request.getCopyFromAttachmentDTO())){
            throw new IllegalArgumentException(DebugUtility.objToString(request, AttachmentCopyRequestDTO.class));
        }
        long attachGrp;
        AttachmentRequestDTO attachmentTo = request.getCopyToAttachmentDTO();
        
        AttachmentRequestDTO fromCopy = request.getCopyFromAttachmentDTO();
        List<AttachmentResponseDTO> attachmentsFrom = attachmentsDAO.getAttachmentList(fromCopy);
        
        
        AttachmentUpdateRequestDTO updateRequest = new AttachmentUpdateRequestDTO();
        PropertyHelper.copyProperties(attachmentTo, updateRequest, getNullPropertyNames(attachmentTo));
        updateRequest.setUpdateKind(UpdateKind.MoveGroup);
        
        AttachmentResponseDTO moveGroupResponse = attachmentsDAO.updateAttachment(updateRequest);

        attachGrp = moveGroupResponse.getAttachmentGrp();
        
        AttachmentRequestDTO dto = new AttachmentRequestDTO();
        for (AttachmentResponseDTO attachmentFrom : attachmentsFrom) {
            PropertyHelper.copyProperties(attachmentFrom, dto, getNullPropertyNames(attachmentFrom));
            dto.setModuleType(fromCopy.getModuleType());
            dto.setrStatus(fromCopy.getrStatus());
            
            AttachmentResponseDTO attachment = attachmentsDAO.getAttachment(dto); 
            
            PropertyHelper.copyProperties(attachment, updateRequest, getNullPropertyNames(attachment));
            updateRequest.setUpdateKind(UpdateKind.Insert);
            updateRequest.setModuleType(attachmentTo.getModuleType());
            updateRequest.setAttachmentGrp(0);
            attachmentsDAO.updateAttachment(updateRequest, attachGrp);
        }
        
        return attachGrp;
    }
    
}
