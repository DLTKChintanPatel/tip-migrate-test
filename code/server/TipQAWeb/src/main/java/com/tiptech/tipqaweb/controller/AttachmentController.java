// LINT_TAG 943942D2DDD9C7E14E2B4EDAFF10157993F91A6F992D472201439545B125F1F
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableAttachment;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.service.AttachmentsService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static java.util.Objects.isNull;
import static org.springframework.http.MediaType.APPLICATION_FORM_URLENCODED_VALUE;

/**
 *
 * @author rjw
 */
@RestController(value = "AttachmentController")
public class AttachmentController {

    final static Logger logger = LogManager.getLogger(AttachmentController.class);

    @Autowired
    AttachmentsService attachmentsService;
    
    @LoggableAttachment
    @RequestMapping(value = "/getAttachmentList", method = RequestMethod.PUT)
    public @ResponseBody
    List<AttachmentResponseDTO> getAttachmentList(@RequestBody AttachmentRequestDTO req) {
        List<AttachmentResponseDTO> response = null;
        try {
            if (req != null && req.validate()) {
                return attachmentsService.getAttachmentList(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            //List<AttachmentResponseDTO> response = new ArrayList();
            response = new ArrayList();
            response.add(new AttachmentResponseDTO());
            //response.get(0).setMessage("Service failed due to unexpected exception.");
            response.get(0).setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/getAttachment", method = RequestMethod.PUT)
    public @ResponseBody
    AttachmentResponseDTO getAttachment(@RequestBody AttachmentRequestDTO req) {
        AttachmentResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                return attachmentsService.getAttachment(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            //AttachmentResponseDTO response = new AttachmentResponseDTO();
            response = new AttachmentResponseDTO();
            //response.setMessage("Service failed due to unexpected exception.");
            response.setMessage(e.getMessage());
            //return response;
        }
        return response;
    }

    //JPC 4/15/16 ID#32377 Changed this method to use a ModelAttribute for the form data instead of RequestParams. http://stackoverflow.com/questions/32769203/spring-mvc-map-json-or-encoded-parameters-to-requestparam    
//    public ResponseEntity<byte[]> downloadAttachment(@RequestParam String moduleType, @RequestParam long atSn, 
//                @RequestParam long atRev, @RequestParam String businessUnit) {    
    @RequestMapping(value = "/downloadAttachment", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadAttachment(@ModelAttribute AttachmentRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        
        try {
//            AttachmentRequestDTO req = new AttachmentRequestDTO();
//            req.setModuleType(moduleType);
//            req.setAtSn(atSn);
//            req.setAtRev(atRev);
//            req.setBusinessUnit(businessUnit);
            if (req != null && req.validate()) {
                AttachmentResponseDTO attachment = attachmentsService.getAttachment(req);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                //lgh: need a good way to detect type baed on file extension or stream
                String filename = attachment.getFilename();
                Optional<String> extension = Optional.ofNullable(filename)
                        .filter(f -> f.contains("."))
                        .map(f -> f.substring(filename.lastIndexOf(".") + 1));
                String extension1 = extension.get();
                if(!isNull(req.getPage()) && !isNull(extension1) && extension1.toLowerCase().equals("pdf")) {
                    headers.setContentType(MediaType.APPLICATION_PDF);
                    headers.setContentDisposition(ContentDisposition.inline().filename(filename).build());
                } else {
                    headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                    headers.setContentDispositionFormData("attachment", filename);
                }

                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                //ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                return response;
            }
        //} catch (SQLException e) {
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            //ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/downloadDMDocument", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.POST)
    public ResponseEntity<byte[]> downloadDMDocument(@RequestParam(name = "dmsn", required = false) long dmsn, @RequestParam(name = "docRev", required = false) String docRev, @RequestParam(name = "fileName", required = false) String fileName, @RequestParam(name = "businessUnit", required = false) String businessUnit, @RequestParam(name = "useDmDocument", required = false) boolean useDmDocument) {
        ResponseEntity<byte[]> response = null;
        try {
            if (fileName != null && businessUnit != null && docRev != null && Long.valueOf(dmsn) != null) {
                AttachmentResponseDTO attachment = attachmentsService.getDMDocumentFile(dmsn, docRev, fileName, businessUnit, useDmDocument);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM); //lgh: need a good way to detect type based on file extension or stream
                //MediaType myMediaType = new MediaType("application","msword");
                //headers.setContentType(myMediaType);
                String filename = attachment.getFilename();

                headers.setContentDispositionFormData("attachment", filename);
                //headers.setContentDispositionFormData("inline", filename);
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                //ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                return response;
            }
        } catch (Exception e) {
            System.out.println(" dmsm : " + dmsn + ", docRev : " + docRev + ", fileName : " + fileName + ", businessUnit : " + businessUnit);
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            //ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
        return response;
    }

    @RequestMapping(value = "sm/DMDocumentGET", consumes = APPLICATION_FORM_URLENCODED_VALUE, method = RequestMethod.GET)
    public ResponseEntity<byte[]> DMDocument (@RequestParam(name = "dmsn", required = false) long dmsn, @RequestParam(name = "docRev", required = false) String docRev, @RequestParam(name = "fileName", required = false) String fileName, @RequestParam(name = "businessUnit", required = false) String businessUnit) {
        ResponseEntity<byte[]> response = null;
        try {
            if (fileName != null && businessUnit != null && docRev != null && Long.valueOf(dmsn) != null) {
                AttachmentResponseDTO attachment = attachmentsService.getDMDocumentFile(dmsn, docRev, fileName, businessUnit, false);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM); //lgh: need a good way to detect type based on file extension or stream
                //MediaType myMediaType = new MediaType("application","msword");
                //headers.setContentType(myMediaType);
                String filename = attachment.getFilename();

                headers.setContentDispositionFormData("attachment", filename);
                //headers.setContentDispositionFormData("inline", filename);
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                //ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);

                return response;
            }
        } catch (Exception e) {
            System.out.println(" dmsm : " + dmsn + ", docRev : " + docRev + ", fileName : " + fileName + ", businessUnit : " + businessUnit);
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            //ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/updateAttachment", method = RequestMethod.PUT)
    public @ResponseBody
    AttachmentResponseDTO updateAttachment(@RequestBody AttachmentUpdateRequestDTO req) {
        AttachmentResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                return attachmentsService.updateAttachment(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            //AttachmentResponseDTO 
            response = new AttachmentResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/copyAttachments", method = RequestMethod.PUT)
    public @ResponseBody
    long copyAttachments(@RequestBody AttachmentCopyRequestDTO req) {
        try {
            if (req != null) {
                return attachmentsService.copyAttachments(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            return 0;
        }
        return 0;
    }

    @RequestMapping(value = "/updateAttachmentWithMultipart", method = RequestMethod.POST, consumes = {"multipart/form-data"})
    public @ResponseBody
    AttachmentResponseDTO updateAttachmentWithMultipart(
            @RequestParam(name = "attachmentFile", required = false) MultipartFile attachmentFile,
            @ModelAttribute AttachmentUpdateRequestDTO req) {
        AttachmentResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                if(attachmentFile != null) {
                    req.setAttachment(attachmentFile.getBytes());
                }
                return attachmentsService.updateAttachment(req);
            }
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            //AttachmentResponseDTO
            response = new AttachmentResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/downloadDMDocumentGET", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> downloadDMDocumentGET(@RequestParam(name = "dmsn", required = false) long dmsn, @RequestParam(name = "docRev", required = false) String docRev, @RequestParam(name = "fileName", required = false) String fileName, @RequestParam(name = "businessUnit", required = false) String businessUnit) {
        ResponseEntity<byte[]> response = null;
        try {
            if (fileName != null && businessUnit != null && docRev != null && Long.valueOf(dmsn) != null) {
                AttachmentResponseDTO attachment = attachmentsService.getDMDocumentFile(dmsn, docRev, fileName, businessUnit, false);

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM); //lgh: need a good way to detect type based on file extension or stream
                String filename = attachment.getFilename();

                headers.setContentDispositionFormData("attachment", filename);
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                //ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);

                return response;
            }
        } catch (Exception e) {
            System.out.println(" dmsm : " + dmsn + ", docRev : " + docRev + ", fileName : " + fileName + ", businessUnit : " + businessUnit);
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            //ResponseEntity<byte[]> response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
            //response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
        return response;
    }

    @RequestMapping(value = "getActivateSecuredFileSystemAccess", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO getActivateSecuredFileSystemAccess() {
        try {
            return attachmentsService.getActivateSecuredFileSystemAccess();
        } catch (Exception e) {
            BaseDTO response = new BaseDTO();
            response.setMessage(e.getMessage());
            logger.error(e.getMessage(), e);
            return response;
        }
    }

}
