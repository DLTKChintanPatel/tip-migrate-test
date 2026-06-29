// LINT_TAG FF1A40CEC54EE71BD304B3578B7823D4C3DC5685C54A4788F3FB83903B883C83
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableAttachment;
import com.tiptech.tipqadatamodel.dto.AttachmentRequestDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqadatamodel.dto.AttachmentUpdateRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.AllCombineAttachmentRequestDTO;
import com.tiptech.tipqaservices.dto.AttachmentCopyRequestDTO;
import com.tiptech.tipqaservices.dto.CombineAttachmentResponseDTO;
import com.tiptech.tipqaservices.service.AttachmentsService;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.TipUtils;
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

import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.service.UserInfo;

import com.tiptech.tipqadatamodel.domain.AcIdSupplierRel;
import com.tiptech.tipqadatamodel.domain.AcIdsBum;
import jakarta.servlet.http.HttpSession;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import com.tiptech.tipqaservices.service.ApprovalGroupService;


/**
 *
 * @author rjw
 */
@RestController(value = "AttachmentController")
public class AttachmentController {

    final static Logger logger = LogManager.getLogger(AttachmentController.class);

    @Autowired
    AttachmentsService attachmentsService;

    @Autowired
    UserInfo userInfo;

    @Autowired
    private HttpSession httpSession;

    @Autowired
    private ApprovalGroupService approvalGroupService;

    @Autowired
    private GSetupDAO gSetupDAO;

    @LoggableAttachment
    @RequestMapping(value = "/getAttachmentList", method = RequestMethod.PUT)
    public @ResponseBody
    List<AttachmentResponseDTO> getAttachmentList(@RequestBody AttachmentRequestDTO req) {
        List<AttachmentResponseDTO> response = null;
       //this end-point is being called from tip-attachment-bar-core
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

    /** Lightweight metadata-only attachment list (filename, atSn, atRev) with NO binary.
     *  No @LoggableAttachment aspect (which can stall on large attachments) and forces
     *  definitionOnly so the server never streams the file. Used by the CAD viewer to
     *  discover the GLB's atSn before downloading it as a raw binary stream. */
    @RequestMapping(value = "/getAttachmentMeta", method = RequestMethod.PUT)
    public @ResponseBody
    List<AttachmentResponseDTO> getAttachmentMeta(@RequestBody AttachmentRequestDTO req) {
        try {
            if (req != null && req.validate()) {
                req.setDefinitionOnly(true);
                return attachmentsService.getAttachmentList(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
        }
        return new ArrayList<>();
    }

    @RequestMapping(value = "/getAttachment", method = RequestMethod.PUT)
    public @ResponseBody
    AttachmentResponseDTO getAttachment(@RequestBody AttachmentRequestDTO req) {
        AttachmentResponseDTO response = null;
        //this end-point is being called from loginId component among the other ones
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
        //this end-point is being called from tip-attachment-bar-core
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
                String encodedFileName = URLEncoder.encode(filename, StandardCharsets.UTF_8.toString()).replace("+", "%20");
                if(!isNull(req.getPage()) && !isNull(extension1) && extension1.toLowerCase().equals("pdf")) {
                    headers.setContentType(MediaType.APPLICATION_PDF);
                    headers.setContentDisposition(ContentDisposition.inline().filename(encodedFileName).build());
                } else {
                    headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                    headers.setContentDispositionFormData("attachment", encodedFileName);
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
    public ResponseEntity<byte[]> downloadDMDocument(@RequestParam(name = "dmsn", required = false) long dmsn, @RequestParam(name = "docRev", required = false) String docRev, @RequestParam(name = "fileName", required = false) String fileName, @RequestParam(name = "businessUnit", required = false) String businessUnit, @RequestParam(name = "useDmDocument", required = false) boolean useDmDocument,
                                                     @RequestParam(name = "supplier", required = false) String supplier, @RequestParam(name = "siteCode", required = false) String siteCode, @RequestParam(name = "loginId", required = false) String loginId, @RequestParam(name = "customer", required = false) String customer, @RequestParam(name = "checkForCustomerRelation", required = false) boolean checkForCustomerRelation, @RequestParam(name = "documentStoredAs", required = false) String documentStoredAs) throws Throwable{
        ResponseEntity<byte[]> response = null;
        //this end-point is being called from document viewer
        try {
            if (fileName != null && businessUnit != null && docRev != null && Long.valueOf(dmsn) != null) {

                AttachmentResponseDTO attachment = attachmentsService.getDMDocumentFile(dmsn, docRev, fileName, businessUnit, useDmDocument, documentStoredAs);

                if(StringHelper.isNullorEmpty(loginId)){
                    loginId = userInfo.getLoginId();
                }

                if(attachmentsService.checkForViewVisibilityForRelForDoctype(dmsn, businessUnit)){
                    if(!StringHelper.isNullorEmpty(supplier) && !StringHelper.isNullorEmpty(siteCode)
                            && !StringHelper.isNullorEmpty(loginId)){
                        attachmentsService.updateDMNotificationsForViewedDocument(supplier, siteCode, loginId, dmsn, docRev,fileName, businessUnit, null, false);
                    }else if(StringHelper.isNullorEmpty(supplier) && StringHelper.isNullorEmpty(siteCode)){
                        List<AcIdSupplierRel> acSupplierLoginList =  attachmentsService.getSupplierSiteRelationForDocument(businessUnit, dmsn, loginId);
                        if(acSupplierLoginList != null && acSupplierLoginList.size() > 0){
                            for(AcIdSupplierRel acIdSupplierRel: acSupplierLoginList){
                                attachmentsService.updateDMNotificationsForViewedDocument(acIdSupplierRel.getSupplierNumber(), acIdSupplierRel.getSiteCode(), loginId, dmsn, docRev,fileName, businessUnit, null, false);
                            }
                        }
                    }

                    if(checkForCustomerRelation){
                        AcIdsBum acIdsBum = attachmentsService.getCustomerLoginForDocument(dmsn, loginId, businessUnit);
                        if(acIdsBum != null && !StringHelper.isNullorEmpty(acIdsBum.getRestrictCustomer())){
                            attachmentsService.updateDMNotificationsForViewedDocument(null, null, loginId, dmsn, docRev,fileName, businessUnit, acIdsBum.getRestrictCustomer(), false);
                        }
                    }

                    List<String> approvalGroupListFromLoginId = approvalGroupService.getApprGroupsUsingLoginIdAndBu(loginId, businessUnit);
                    if(approvalGroupListFromLoginId != null && approvalGroupListFromLoginId.size() > 0){
                        for(String approvalGrp: approvalGroupListFromLoginId){
                            if(!StringHelper.isNullorEmpty(approvalGrp)){
                                attachmentsService.updateDMNotificationsForViewedDocument(null, null, approvalGrp, dmsn, docRev, fileName, businessUnit, null, true);
                            }

                        }
                    }

                    // Bug 2511821 Fix: Update notification records for direct login IDs
                    // This handles cases where admin manually adds login ID to notification grid
                    attachmentsService.updateDMNotificationsForViewedDocument(null, null, loginId,
                            dmsn, docRev, fileName, businessUnit, null, false);

                }

                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM); //lgh: need a good way to detect type based on file extension or stream
                //MediaType myMediaType = new MediaType("application","msword");
                //headers.setContentType(myMediaType);
                String filename = attachment.getFilename();
                String encodedFileName = URLEncoder.encode(filename, StandardCharsets.UTF_8.toString()).replace("+", "%20");
                headers.setContentDispositionFormData("attachment", encodedFileName);
                //headers.setContentDispositionFormData("inline", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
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
    public ResponseEntity<byte[]> DMDocument (@RequestParam(name = "dmsn", required = false) long dmsn, @RequestParam(name = "docRev", required = false) String docRev, @RequestParam(name = "fileName", required = false) String fileName, @RequestParam(name = "businessUnit", required = false) String businessUnit , @RequestParam(name = "documentStoredAs", required = false) String documentStoredAs) {
        ResponseEntity<byte[]> response = null;
        //this end-point is not being called from front-end
        try {
            if (fileName != null && businessUnit != null && docRev != null && Long.valueOf(dmsn) != null) {

                AttachmentResponseDTO attachment = attachmentsService.getDMDocumentFile(dmsn, docRev, fileName, businessUnit, false, documentStoredAs);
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
        //this end-point is being called from tip-attachment-bar-maintenance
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
        //this end-point is being called from base component, standard text find form, tip-linked-ca-creation-prompt
        //and several other places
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
        //this end-point is being called from tip-attachment-bar
        try {
            if (req != null && req.validate()) {
                if(attachmentFile != null && !attachmentFile.isEmpty()) {
                    // Server-side validation against MAX_ATTACHMENT_SIZE from G_SETUP
                    GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);

                    if (gSetup.getMaxAttachmentSize() != null && gSetup.getMaxAttachmentSize() > 0) {
                        long maxSizeBytes = gSetup.getMaxAttachmentSize() * 1048576L; // Convert MB to bytes
                        long fileSizeBytes = attachmentFile.getSize();

                        if (fileSizeBytes > maxSizeBytes) {
                            response = new AttachmentResponseDTO();
                            long fileSizeMB = (long) Math.ceil((double) fileSizeBytes / 1048576L);
                            String message = PropertyUtil.getString("FILE_SIZE_OF_THE_FILE_BEING_SAVED_IS_GREATER_THAN_THE_MAXIMUM_ATTACHMENT_FILE_SIZE")
                                .replace("%1%", String.valueOf(fileSizeMB))
                                .replace("%2%", String.valueOf(gSetup.getMaxAttachmentSize()));
                            response.setMessage(message);
                            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                            return response;
                        }
                    }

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
        //this end-point is not being called from front-end
        try {
            if (fileName != null && businessUnit != null && docRev != null && Long.valueOf(dmsn) != null) {
                AttachmentResponseDTO attachment = attachmentsService.getDMDocumentFile(dmsn, docRev, fileName, businessUnit, false, "");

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

    @RequestMapping(value = "/getCombinedAttachmentGrp", method = RequestMethod.PUT)
    public @ResponseBody
    CombineAttachmentResponseDTO getCombinedAttachmentGrp(@RequestBody AllCombineAttachmentRequestDTO req) {
        CombineAttachmentResponseDTO response = null;
        try {
            if (req != null) {
                response =  attachmentsService.getCombinedAttachmentGrp(req);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CombineAttachmentResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
