// LINT_TAG D3C44292FEA111FECCEA904A911A7A2E30286BF284EE68F68B107076835EF235
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CharManagementSaveRequestDTO;
import com.tiptech.tipqaservices.service.CharManagementService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "CharManagementController")
public class CharManagementController {

    final static Logger logger = LogManager.getLogger(CaTypeController.class);

    @Autowired
    private CharManagementService charManagementService;

    @RequestMapping(value = "/saveUpdateCharManagement", method = RequestMethod.PUT)
    public @ResponseBody
    CharManagementSaveRequestDTO getCaTypeList(@RequestBody CharManagementSaveRequestDTO request) {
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

//    @RequestMapping(value = "/dm/uploadDmDocument", method = RequestMethod.POST, consumes = {"multipart/form-data"})
//    public CharManagementDrawingUploadRequestDTO uploadDmDocument(@RequestParam(name = "file", required = false) MultipartFile file,
//                                                                  @RequestParam(name = "request", required = false) CharManagementDrawingUploadRequestDTO request) {
//        CharManagementDrawingUploadRequestDTO response = null;
//        try {
////            response = charManagementService.uploadCharManagementDrawing(file, request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CharManagementDrawingUploadRequestDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
}
