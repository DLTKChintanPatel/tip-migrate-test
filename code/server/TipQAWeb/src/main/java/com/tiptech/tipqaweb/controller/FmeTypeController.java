// LINT_TAG 1FAC9029AA7ABF54BC6C8BFB847293F176BF5B683336C51D7E814EA5DDCEF79B
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    // LINT_TAG 5835A98D137E328A96A0529151DEEAD3F504864CD411D761B1816D5A90935EB6
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeCaTypeRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeCaTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeCaTypeRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeCaTypeRelSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeProcessReportTypeRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeProcessReportTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeProcessReportTypeRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeProcessReportTypeRelSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.FmeTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.FmeTypeCaRelationResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.FmeTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTypeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTypeHistResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTypeRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTypeResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.FmeTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.FmeTypesForReportResponseDTO;
import com.tiptech.tipqaservices.service.FmeTypeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "FmeTypeController")
public class FmeTypeController {

    final static Logger logger = LogManager.getLogger(FmeTypeController.class);

    @Autowired
    private FmeTypeService fmeTypeService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "fme/getFmeTypeList", method = RequestMethod.PUT)
    public FmeTypeResponseDTO getFmeTypeList(@RequestBody BaseRequestDTO request) {
        FmeTypeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = fmeTypeService.getFmeTypeList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/getFmeTypesToCreate", method = RequestMethod.PUT)
    public FmeTypeResponseDTO getFmeTypesToCreate(@RequestBody BaseRequestDTO request) {
        FmeTypeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeProcess1098", "FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = fmeTypeService.getFmeTypesToCreate(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/getFmeTypeHistList", method = RequestMethod.PUT)
    public FmeTypeHistListResponseDTO getFmeTypeHistList(@RequestBody FmeTypeRequestDTO request) {
        FmeTypeHistListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = fmeTypeService.getFmeTypeHistList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeTypeHistListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/saveOrUpdateFmeType", method = RequestMethod.PUT)
    public FmeTypeSaveOrUpdateResponseDTO saveOrUpdateFmeType(@RequestBody FmeTypeSaveOrUpdateRequestDTO request) {
        FmeTypeSaveOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = fmeTypeService.saveOrUpdateFmeType(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeTypeSaveOrUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/deleteFmeType", method = RequestMethod.PUT)
    public BaseDTO deleteFmeType(@RequestBody FmeTypeDeleteRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = fmeTypeService.deleteFmeType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/getFmeTypeApprGroupRelList", method = RequestMethod.PUT)
    public FmeTypeApprGroupRelListResponseDTO getFmeTypeApprGroupRelList(@RequestBody FmeTypeRequestDTO request) {
        FmeTypeApprGroupRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeType", "FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = fmeTypeService.getFmeTypeApprGroupRelList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeTypeApprGroupRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/updateSaveFmeApprGroupRelRecord", method = RequestMethod.PUT)
    public FmeTypeApprGroupRelUpdateSaveResponseDTO updateSaveFmeApprGroupRelRecord(@RequestBody FmeTypeApprGroupRelUpdateSaveRequestDTO request){
        FmeTypeApprGroupRelUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeType", "FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = fmeTypeService.updateSaveFmeApprGroupRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeTypeApprGroupRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/deleteFmeTypeApprGroupRelRecord", method = RequestMethod.PUT)
    public BaseDTO deleteFmeTypeApprGroupRelRecord(@RequestBody FmeTypeApprGroupRelUpdateSaveRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeType", "FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = fmeTypeService.deleteFmeTypeApprGroupRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/getFmeTypeReportTypeRelList", method = RequestMethod.PUT)
    public FmeProcessReportTypeRelListResponseDTO getFmeTypeReportTypeRelList(@RequestBody FmeProcessReportTypeRelListRequestDTO request){
        FmeProcessReportTypeRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeType", "FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = fmeTypeService.getFmeTypeReportTypeRelList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeProcessReportTypeRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/updateSaveFmeReportTypeRelRecord", method = RequestMethod.PUT)
    public FmeProcessReportTypeRelSaveUpdateResponseDTO updateSaveFmeReportTypeRelRecord(@RequestBody FmeProcessReportTypeRelSaveUpdateRequestDTO request){
        FmeProcessReportTypeRelSaveUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = fmeTypeService.updateSaveFmeReportTypeRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeProcessReportTypeRelSaveUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/deleteFmeTypeReportTypeRelRecord", method = RequestMethod.PUT)
    public BaseDTO deleteFmeTypeReportTypeRelRecord(@RequestBody FmeProcessReportTypeRelSaveUpdateRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = fmeTypeService.deleteFmeTypeReportTypeRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/getFmeTypeCaTypeRelList", method = RequestMethod.PUT)
    public FmeCaTypeRelListResponseDTO getFmeTypeCaTypeRelList(@RequestBody FmeCaTypeRelListRequestDTO request){
        FmeCaTypeRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = fmeTypeService.getFmeTypeCaTypeRelList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeCaTypeRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/updateSaveFmeCaTypeRelRecord", method = RequestMethod.PUT)
    public FmeCaTypeRelSaveUpdateResponseDTO updateSaveFmeCaTypeRelRecord(@RequestBody FmeCaTypeRelSaveUpdateRequestDTO request){
        FmeCaTypeRelSaveUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = fmeTypeService.updateSaveFmeCaTypeRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeCaTypeRelSaveUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/deleteFmeTypeCaTypeRelRecord", method = RequestMethod.PUT)
    public BaseDTO deleteFmeTypeCaTypeRelRecord(@RequestBody FmeCaTypeRelSaveUpdateRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeType1111"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = fmeTypeService.deleteFmeTypeCaTypeRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

//    @RequestMapping(value = "fme/getFmeTypeTaskPlanTempRelList", method = RequestMethod.PUT)
//    public FmeTypeTaskPlanTempRelListResponseDTO getFmeTypeTaskPlanTempRelList(@RequestBody FmeTypeRequestDTO request) {
//        FmeTypeTaskPlanTempRelListResponseDTO response = null;
//        try {
//            if (request != null && request.validate()) {
//                response = fmeTypeService.getFmeTypeTaskPlanTempRelList(request);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new FmeTypeTaskPlanTempRelListResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
//
//    @RequestMapping(value = "fme/updateSaveFmeTypeTaskPlanTempRelRecord", method = RequestMethod.PUT)
//    public FmeTypeTaskPlanTempRelUpdateSaveResponseDTO updateSaveFmeTypeTaskPlanTempRelRecord(@RequestBody FmeTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
//        FmeTypeTaskPlanTempRelUpdateSaveResponseDTO response = null;
//        try {
//            response = fmeTypeService.updateSaveFmeTypeTaskPlanTempRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new FmeTypeTaskPlanTempRelUpdateSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
//
//    @RequestMapping(value = "fme/deleteFmeTypeTaskPlanTempRelRecord", method = RequestMethod.PUT)
//    public BaseDTO deleteFmeTypeTaskPlanTempRelRecord(@RequestBody FmeTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
//        BaseDTO response = null;
//        try {
//            response = fmeTypeService.deleteFmeTypeTaskPlanTempRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new BaseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }

    @RequestMapping(value = "fme/getFmeTypeHist", method = RequestMethod.PUT)
    public FmeTypeHistResponseDTO getFmeTypeHist(@RequestBody FmeTypeRequestDTO request) {
        FmeTypeHistResponseDTO response = null;
        //this end-point is not in use on front-end
        try {
            if (request != null && request.validate()) {
                response = fmeTypeService.getFmeTypeHist(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeTypeHistResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/getFmeTypesForReport", method = RequestMethod.PUT)
    public FmeTypesForReportResponseDTO getFmeTypesForReport(@RequestBody BaseRequestDTO request) {
        FmeTypesForReportResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"FMEfrmFmeTracking1100"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = fmeTypeService.getFmeTypesForReport(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeTypesForReportResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "fme/getFmeTypeCaRelation", method = RequestMethod.PUT)
    public @ResponseBody
    FmeTypeCaRelationResponseDTO getFmeTypeCaRelation(@RequestBody FmeTypeCaRelationRequestDTO aRequest) {
        FmeTypeCaRelationResponseDTO response = null;
        //this end-point is being called from the find-form component tip-linked-ca-creation-prompt
        try {
            if (aRequest != null && aRequest.validate()) {
                response = fmeTypeService.getFmeTypeCaRelation(aRequest);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new FmeTypeCaRelationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
