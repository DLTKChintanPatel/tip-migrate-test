// LINT_TAG D400BBE7590C10C098AF35D1536C7C7054A068EE3F674503F77B24194E297E60
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CharManagementDrawingUploadRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementQueryRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementQueryResponseDTO;
import com.tiptech.tipqaservices.dto.CharManagementSaveRequestDTO;
import com.tiptech.tipqaservices.service.CharManagementService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController(value = "CharManagementController")
public class CharManagementController {

    final static Logger logger = LogManager.getLogger(CaTypeController.class);

    @Autowired
    private CharManagementService charManagementService;

    @RequestMapping(value = "/saveUpdateCharManagement", method = RequestMethod.PUT)
    public @ResponseBody
    CharManagementSaveRequestDTO saveOrUpdateCharManagement(@RequestBody CharManagementSaveRequestDTO request) {
        CharManagementSaveRequestDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = charManagementService.saveOrUpdateCharManagement(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CharManagementSaveRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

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
    public @ResponseBody
    CharManagementQueryResponseDTO getCharManagementList(@RequestBody CharManagementQueryRequestDTO request) {
        CharManagementQueryResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = charManagementService.getCharManagementList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CharManagementQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
