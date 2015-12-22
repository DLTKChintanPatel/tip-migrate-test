package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqaweb.service.AttachmentsService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author rjw
 */

@Controller
public class AttachmentController {
    final static Logger logger = LogManager.getLogger(AttachmentController.class);

    @Autowired
    AttachmentsService attachmentsService;

    @RequestMapping(value = "/getAttachmentList", method = RequestMethod.PUT)
    public @ResponseBody List<AttachmentResponseDTO> getAttachmentList(@RequestBody AttachmentRequestDTO req){
        try {
            return attachmentsService.getAttachmentList(req);
        } catch (Exception e) {
            logger.error(e.getMessage());
            List<AttachmentResponseDTO> response = new ArrayList();
            response.add(new AttachmentResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/getAttachment", method = RequestMethod.PUT)
    public @ResponseBody AttachmentResponseDTO getAttachment(@RequestBody AttachmentRequestDTO req){
        try {
            return attachmentsService.getAttachment(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            AttachmentResponseDTO response = new AttachmentResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/updateAttachment", method = RequestMethod.PUT)
    public @ResponseBody AttachmentResponseDTO updateAttachment(@RequestBody AttachmentUpdateRequestDTO req){
        try {
            return attachmentsService.updateAttachment(req);
        } catch (Exception e) {
            logger.error(e.getMessage());
            AttachmentResponseDTO response = new AttachmentResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
}
