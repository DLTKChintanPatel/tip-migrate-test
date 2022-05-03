// LINT_TAG B1184E32CD81FB1DE9F5A2FC1E88C4012F938B37A1E8B6E3DF415E2A597752EB
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CharManagementAllBubblesRequestDTO;
import com.tiptech.tipqadatamodel.dto.CharManagementQueryRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.*;
import com.tiptech.tipqaservices.service.CharManagementService;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController(value = "CharManagementController")
public class CharManagementController {

    final static Logger logger = LogManager.getLogger(CaTypeController.class);

    @Autowired
    private CharManagementService charManagementService;

    @RequestMapping(value = "/saveUpdateCharManagement", method = RequestMethod.PUT)
    public CharManagementSaveRequestDTO saveOrUpdateCharManagement(@RequestBody CharManagementSaveRequestDTO request) {
        CharManagementSaveRequestDTO response = new CharManagementSaveRequestDTO();
        try {
            if (request != null && request.validate()) {
                response = charManagementService.saveOrUpdateCharManagement(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    //TODO: Change method name
    @RequestMapping(value = "/uploadCharManagementDrawing", method = RequestMethod.POST, consumes = {"multipart/form-data"})
    public BaseDTO uploadDmDocument(@RequestParam(name = "file", required = false) MultipartFile file,
                                    @ModelAttribute CharManagementDrawingUploadRequestDTO request) {
        BaseDTO response = new BaseDTO();
        try {
            charManagementService.uploadCharManagementDrawing(file, request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/queryCharManagement", method = RequestMethod.PUT)
    public CharManagementQueryResponseDTO getCharManagementList(@RequestBody CharManagementQueryRequestDTO request) {
        CharManagementQueryResponseDTO response = new CharManagementQueryResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = charManagementService.getCharManagementList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            String message = StringUtils.isNotEmpty(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getCharManagementDrawingFile", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getCharManagementDrawingFile(@RequestBody CharManagementDataRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            ReportResponseDTO result = charManagementService.getCharManagementDrawingFile(req);
            byte[] contents = result.getAttachment();
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            String filename = result.getFilename();
            ContentDisposition contentDisposition = ContentDisposition.builder("inline").filename(filename).build();
            headers.setContentDisposition(contentDisposition);
            headers.add("Access-Control-Expose-Headers", "Content-Disposition");
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getCharManagementBubbles", method = RequestMethod.PUT)
    public CharManagementBubblesDTO getCharManagementBubbleList(@RequestBody CharManagementDataRequestDTO request) {
        CharManagementBubblesDTO response = new CharManagementBubblesDTO();
        try {
            if (request != null && request.validate()) {
                response = charManagementService.getCharManagementBubbleList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/completeCharManagement", method = RequestMethod.PUT)
    public CharManagementCompleteResponseDTO completeCharManagement(@RequestBody CharManagementSaveRequestDTO request) {
        CharManagementCompleteResponseDTO response = new CharManagementCompleteResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = charManagementService.completeCharManagement(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    @RequestMapping(value = "/getCharManagementPartNumbers", method = RequestMethod.PUT)
    public CharManagementPartNumbersDTO getCharManagementPartNumberRelList(@RequestBody CharManagementDataRequestDTO request) {
        CharManagementPartNumbersDTO response = new CharManagementPartNumbersDTO();
        try {
            if (request != null && request.validate()) {
                response = charManagementService.getCharManagementPartNumberRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    @RequestMapping(value = "/getCharManagementActivePartNumRelList", method = RequestMethod.PUT)
    public CharManagementActivePartNumRelListResponseDTO getCharManagementPartNumberRelList(@RequestBody CharManagementActivePartNumRelListRequestDTO request) {
        CharManagementActivePartNumRelListResponseDTO response = new CharManagementActivePartNumRelListResponseDTO();
        try {
            if (request != null && request.validate()) {
                response = charManagementService.getActivePartNumberRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    @RequestMapping(value = "/getCharManagementAllBubbles", method = RequestMethod.PUT)
    public CharManagementBubblesDTO getCharManagementBubbleList(@RequestBody CharManagementAllBubblesRequestDTO request) {
        CharManagementBubblesDTO response = new CharManagementBubblesDTO();
        try {
            if (request != null && request.validate()) {
                response = charManagementService.getCharManagementAllBubbleList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
