// LINT_TAG 2A0F405255D3D6395B16D0A72676C5D64868253ECC3F3075F32ECF62BDE543D9
// LINT_TAG E40AB9820763BF889108DE30F363E719ED7D3DE3116D5878923BEBA41D4CA909
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskCaTypeRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskCaTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskCaTypeRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskCaTypeRelSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskProcessReportTypeRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskProcessReportTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeCaRelationResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotAreaOfImpactUpdateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskTypeToCaTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ChTypeToCaTypeSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypePotAreaOfImpactResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypePotAreaOfImpactUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeRelProcessReportTypeDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeRelProcessReportTypeSaveUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeRelProcessReportTypeSaveUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypesForReportResponseDTO;
import com.tiptech.tipqaservices.service.RskTypeService;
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
/**
 *
 * @author Selva
 */
@RestController(value = "RskTypeController")
public class RskTypeController {
    
    final static Logger logger = LogManager.getLogger(RskTypeController.class);

    @Autowired
    private RskTypeService rskTypeService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "rsk/getRskTypeList", method = RequestMethod.PUT)
    public @ResponseBody
    RskTypeResponseDTO getRskTypeList(@RequestBody RskTypeRequestDTO rRequest) {
        RskTypeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (rRequest != null && rRequest.validate()) {
                    response = rskTypeService.getRskTypeList(rRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskTypesToCreate", method = RequestMethod.PUT)
    public RskTypeResponseDTO getRskTypesToCreate(@RequestBody BaseRequestDTO request) {
        RskTypeResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = rskTypeService.getRskTypesToCreate(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskTypeHistList", method = RequestMethod.PUT)
    public RskTypeHistListResponseDTO getRskTypeHistList(@RequestBody RskTypeRequestDTO request) {
        RskTypeHistListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = rskTypeService.getRskTypeHistList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeHistListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/saveOrUpdateRskType", method = RequestMethod.PUT)
    public RskTypeSaveOrUpdateResponseDTO saveOrUpdateRskType(@RequestBody RskTypeSaveOrUpdateRequestDTO request) {
        RskTypeSaveOrUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = rskTypeService.saveOrUpdateRskType(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeSaveOrUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/deleteRskType", method = RequestMethod.PUT)
    public BaseDTO deleteRskType(@RequestBody RskTypeDeleteRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = rskTypeService.deleteRskType(request);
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

    @RequestMapping(value = "rsk/getRskTypeRelCaTypeList", method = RequestMethod.PUT)
    public RskTypeToCaTypeRelListResponseDTO getRskTypeRelCaTypeList(@RequestBody RskProcessReportTypeRelListRequestDTO request){
        RskTypeToCaTypeRelListResponseDTO response = null;
        //this end-point is not being called from front-end
        try {
            response = rskTypeService.getRskTypeRelCaTypeList(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeToCaTypeRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskTypeRelProcessReportList", method = RequestMethod.PUT)
    public RskProcessReportTypeRelListResponseDTO getRskTypeRelProcessReportList(@RequestBody RskProcessReportTypeRelListRequestDTO request){
           RskProcessReportTypeRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = rskTypeService.getRskTypeRelProcessReportList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskProcessReportTypeRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/updateSaveRskTypeRelCaTypeRecord", method = RequestMethod.PUT)
    public @ResponseBody
    RskCaTypeRelSaveUpdateResponseDTO updateSaveRskTypeRelCaTypeRecord(@RequestBody RskCaTypeRelSaveUpdateRequestDTO request){
        RskCaTypeRelSaveUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = rskTypeService.updateSaveRskTypeRelCaTypeRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskCaTypeRelSaveUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "rsk/updateSaveRskApprGroupRelRecord", method = RequestMethod.PUT)
    public RskTypeApprGroupRelUpdateSaveResponseDTO updateSaveRskApprGroupRelRecord(@RequestBody RskTypeApprGroupRelUpdateSaveRequestDTO request){
        RskTypeApprGroupRelUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = rskTypeService.updateSaveRskApprGroupRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeApprGroupRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskTypesForReport", method = RequestMethod.PUT)
    public RskTypesForReportResponseDTO getRskTypesForReport(@RequestBody BaseRequestDTO request) {
        RskTypesForReportResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRiskTracking1116"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = rskTypeService.getRskTypesForReport(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypesForReportResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/rsk/deleteRskTypeRelProcessReportType", method = RequestMethod.PUT)
    public BaseDTO deleteRskTypeRelProcessReportType(@RequestBody RskTypeRelProcessReportTypeDeleteRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = rskTypeService.deleteRskTypeRelProcessReportType(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            response = new ChTypeToCaTypeSaveUpdateResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskTypePotAreaOfImpactList", method = RequestMethod.PUT)
    public RskTypePotAreaOfImpactResponseDTO getRskTypePotAreaOfImpactList(@RequestBody RskTypeRequestDTO request) {
        RskTypePotAreaOfImpactResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = rskTypeService.getRskTypePotAreaOfImpactList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypePotAreaOfImpactResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/deleteRskTypeApprGroupRelRecord", method = RequestMethod.PUT)
    public BaseDTO deleteRskTypeApprGroupRelRecord(@RequestBody RskTypeApprGroupRelUpdateSaveRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = rskTypeService.deleteRskTypeApprGroupRelRecord(request);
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

    @RequestMapping(value = "rsk/updateSaveRskTypePotAreaOfImpactRecord", method = RequestMethod.PUT)
    public RskTypePotAreaOfImpactUpdateSaveResponseDTO updateSaveRskTypePotAreaOfImpactRecord(@RequestBody RskTypePotAreaOfImpactUpdateSaveRequestDTO request) {
        RskTypePotAreaOfImpactUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = rskTypeService.updateSaveRskTypePotAreaOfImpactRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypePotAreaOfImpactUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/deleteRskTypePotAreaOfImpactRecord", method = RequestMethod.PUT)
    public BaseDTO deleteRskTypePotAreaOfImpactRecord(@RequestBody RskTypePotAreaOfImpactUpdateSaveRequestDTO request) {
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = rskTypeService.deleteRskTypePotAreaOfImpactRecord(request);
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

    @RequestMapping(value = "rsk/getRskTypeApprGroupRelList", method = RequestMethod.PUT)
    public RskTypeApprGroupRelListResponseDTO getRskTypeApprGroupRelList(@RequestBody RskTypeRequestDTO request) {
        RskTypeApprGroupRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (request != null && request.validate()) {
                    response = rskTypeService.getRskTypeApprGroupRelList(request);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeApprGroupRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }


    @RequestMapping(value = "rsk/getRskTypeCaTypeRelList", method = RequestMethod.PUT)
    public RskCaTypeRelListResponseDTO getRskTypeCaTypeRelList(@RequestBody RskCaTypeRelListRequestDTO request){
        RskCaTypeRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = rskTypeService.getRskTypeCaTypeRelList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskCaTypeRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/updateSaveRskTypeRelProcessReportRecord", method = RequestMethod.PUT)
    public @ResponseBody
    RskTypeRelProcessReportTypeSaveUpdateResponseDTO updateSaveRskTypeRelProcessReportRecord(@RequestBody RskTypeRelProcessReportTypeSaveUpdateRequestDTO request){
        RskTypeRelProcessReportTypeSaveUpdateResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = rskTypeService.updateSaveRskTypeRelProcessReportRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeRelProcessReportTypeSaveUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/deleteRskTypeCaTypeRelRecord", method = RequestMethod.PUT)
    public BaseDTO deleteRskTypeCaTypeRelRecord(@RequestBody RskCaTypeRelSaveUpdateRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = rskTypeService.deleteRskTypeCaTypeRelRecord(request);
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

    @RequestMapping(value = "rsk/getRskTypeCaRelation", method = RequestMethod.PUT)
    public @ResponseBody
    RskTypeCaRelationResponseDTO getRskTypeCaRelation(@RequestBody RskTypeCaRelationRequestDTO aRequest) {
        RskTypeCaRelationResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CMfrmCmProcess1130", "CHfrmChProcess502", "FMEfrmFmeProcess1098", "NCfrmNcProcess65", "RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = rskTypeService.getRskTypeCaRelation(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeCaRelationResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
