package com.tiptech.tipqaportal.controller;

import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqaservices.service.AttachmentsService;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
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
    
    @RequestMapping(value="/downloadAttachment", consumes=APPLICATION_FORM_URLENCODED_VALUE, method=RequestMethod.POST)
    public ResponseEntity<byte[]> downloadAttachment(@RequestParam String moduleType, @RequestParam long atSn, @RequestParam long atRev, @RequestParam String businessUnit) {
        try {
            AttachmentRequestDTO req = new AttachmentRequestDTO();
            req.setModuleType(moduleType);
            req.setAtSn(atSn);
            req.setAtRev(atRev);
            req.setBusinessUnit(businessUnit);
            
            AttachmentResponseDTO attachment = attachmentsService.getAttachment(req);
            
            byte[] contents = attachment.getAttachment();
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM); //lgh: need a good way to detect type based on file extension or stream
            String filename = attachment.getFilename();

            headers.setContentDispositionFormData("attachment", filename);
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            
            return response;
        } catch (SQLException e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value="/downloadDMDocument", consumes=APPLICATION_FORM_URLENCODED_VALUE, method=RequestMethod.POST)
    public ResponseEntity<byte[]> downloadDMDocument(@RequestParam long dmsn, @RequestParam String docRev, @RequestParam String fileName, @RequestParam String businessUnit) {
        try {

            AttachmentResponseDTO attachment = attachmentsService.getDMDocumentFile(dmsn, docRev, fileName, businessUnit);
            
            byte[] contents = attachment.getAttachment();
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_OCTET_STREAM); //lgh: need a good way to detect type based on file extension or stream
            String filename = attachment.getFilename();

            headers.setContentDispositionFormData("attachment", filename);
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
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
