// LINT_TAG 3688F19BEDE9AAA4217B77D3A27D6479B6C8E0B64B7BD7FA22C80F8DB820B7F6
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CharManagementAllBubblesRequestDTO;
import com.tiptech.tipqadatamodel.dto.CharManagementQueryRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CharManagementActivePartNumRelListRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementActivePartNumRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CharManagementBubblesDTO;
import com.tiptech.tipqaservices.dto.CharManagementCompleteResponseDTO;
import com.tiptech.tipqaservices.dto.CharManagementDataRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementDrawingUploadRequestDTO;
import com.tiptech.tipqaservices.dto.CharManagementPartNumbersDTO;
import com.tiptech.tipqaservices.dto.CharManagementQueryResponseDTO;
import com.tiptech.tipqaservices.dto.CharManagementSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.dto.ServerIpResponseDTO;
import com.tiptech.tipqaservices.service.CharManagementService;
import org.apache.commons.lang3.StringUtils;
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
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

@RestController(value = "CharManagementController")
public class CharManagementController {

    final static Logger logger = LogManager.getLogger(CaTypeController.class);

    @Autowired
    private CharManagementService charManagementService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/saveUpdateCharManagement", method = RequestMethod.PUT)
    public CharManagementSaveRequestDTO saveOrUpdateCharManagement(@RequestBody CharManagementSaveRequestDTO request) {
        CharManagementSaveRequestDTO response = new CharManagementSaveRequestDTO();
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4", "RIfrmRiCharacteristicManagement2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = charManagementService.saveOrUpdateCharManagement(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4", "RIfrmRiCharacteristicManagement2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                charManagementService.uploadCharManagementDrawing(file, request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4", "RIfrmRiCharacteristicManagement2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = charManagementService.getCharManagementList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4", "RIfrmRiCharacteristicManagement2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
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
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4", "RIfrmRiCharacteristicManagement2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = charManagementService.getCharManagementBubbleList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4", "RIfrmRiCharacteristicManagement2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = charManagementService.completeCharManagement(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4", "RIfrmRiCharacteristicManagement2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = charManagementService.getCharManagementPartNumberRelList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4", "RIfrmRiCharacteristicManagement2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = charManagementService.getActivePartNumberRelList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCharacteristicManagement4", "RIfrmRiCharacteristicManagement2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = charManagementService.getCharManagementAllBubbleList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/getServerIp", method = RequestMethod.PUT)
    public ServerIpResponseDTO getServerIp(@RequestBody BaseRequestDTO request) {
        ServerIpResponseDTO response = new ServerIpResponseDTO();
        //this end-point is being called from baseComponent.controller.ts
        try {
            if (request != null && request.validate()) {
                response = charManagementService.getServerIp();
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
