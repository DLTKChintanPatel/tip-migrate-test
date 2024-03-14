// LINT_TAG 728BCC30037C4407F99F96B1AB822F494810974F1106012923544BCF8E723CDD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaReportTypeRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaReportTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CaTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeApprGroupRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCategoryCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCategoryCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCategoryCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCategoryCdRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCauseCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCauseCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCauseCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCauseCdRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCorrectCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeCorrectCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCorrectCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeCorrectCdRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeDefectLocRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeDefectLocRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeDefectLocRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeDefectLocRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeFactoryCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeFactoryCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeFactoryCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeFactoryCdRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeProcessCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeProcessCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeProcessCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeProcessCdRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeStdLnRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeStdLnRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeStdLnRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeStdLnRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeTaskPlanTempRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeTaskPlanTempRelRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeTaskPlanTempRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeTaskPlanTempRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.service.CaTypeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author Dhaivat
 */
@RestController(value = "CaTypeController")
public class CaTypeController {
    
    final static Logger logger = LogManager.getLogger(CaTypeController.class);

    @Autowired
    private CaTypeService caTypeService;

    @Autowired
    private HttpSession httpSession;
    
    
    @RequestMapping(value = "ca/getCaTypeList", method = RequestMethod.PUT)
    public @ResponseBody CaTypeListResponseDTO getCaTypeList(@RequestBody CaTypeRequestDTO aRequest) {
        CaTypeListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"AMfrmAmType472", "CMfrmCmType1135", "CHfrmChType506", "CAfrmCaEscalation160",
        "CAfrmCaType416", "CAtsDiscrepancy336", "FMEfrmFmeType", "RSKfrmRskType1124"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = caTypeService.getCaTypeList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/getCaTypeHistList", method = RequestMethod.PUT)
    public @ResponseBody CaTypeHistListResponseDTO getCaTypeHistList(@RequestBody CaTypeRequestDTO aRequest) {
        CaTypeHistListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaType416"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = caTypeService.getCaTypeHistList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeHistListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaTypeRecord", method = RequestMethod.PUT)
    public @ResponseBody CaTypeUpdateSaveResponseDTO updateSaveCaTypeRecord(@RequestBody CaTypeUpdateSaveRequestDTO request){
        CaTypeUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaType416"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.updateSaveCaTypeRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaTypeRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaTypeRecord(@RequestBody CaTypeRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaType416"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.deleteCaTypeRecord(request);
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
    
    @RequestMapping(value = "ca/getCaTypeApprGroupRelList", method = RequestMethod.PUT)
    public @ResponseBody CaTypeApprGroupRelListResponseDTO getCaTypeApprGroupRelList(@RequestBody CaTypeRequestDTO aRequest) {
        CaTypeApprGroupRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsApprovalGroupRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = caTypeService.getCaTypeApprGroupRelList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeApprGroupRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaApprGroupRelRecord", method = RequestMethod.PUT)
    public @ResponseBody CaTypeApprGroupRelUpdateSaveResponseDTO updateSaveCaApprGroupRelRecord(@RequestBody CaTypeApprGroupRelUpdateSaveRequestDTO request){
        CaTypeApprGroupRelUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsApprovalGroupRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.updateSaveCaApprGroupRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeApprGroupRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaTypeApprGroupRelRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaTypeApprGroupRelRecord(@RequestBody CaTypeApprGroupRelRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsApprovalGroupRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.deleteCaTypeApprGroupRelRecord(request);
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
    
    @RequestMapping(value = "ca/getCaTypeCategoryCdRelList", method = RequestMethod.PUT)
    public @ResponseBody CaTypeCategoryCdRelListResponseDTO getCaTypeCategoryCdRelList(@RequestBody CaTypeRequestDTO aRequest) {
        CaTypeCategoryCdRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsCategoryCodeRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = caTypeService.getCaTypeCategoryCdRelList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeCategoryCdRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaTypeCategoryCdRelRecord", method = RequestMethod.PUT)
    public @ResponseBody CaTypeCategoryCdRelUpdateSaveResponseDTO updateSaveCaTypeCategoryCdRelRecord(@RequestBody CaTypeCategoryCdRelUpdateSaveRequestDTO request){
        CaTypeCategoryCdRelUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsCategoryCodeRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.updateSaveCaTypeCategoryCdRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeCategoryCdRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaTypeCategoryCdRelRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaTypeCategoryCdRelRecord(@RequestBody CaTypeCategoryCdRelRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsCategoryCodeRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.deleteCaTypeCategoryCdRelRecord(request);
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
    
    @RequestMapping(value = "ca/getCaTypeCauseCdRelList", method = RequestMethod.PUT)
    public @ResponseBody CaTypeCauseCdRelListResponseDTO getCaTypeCauseCdRelList(@RequestBody CaTypeRequestDTO aRequest) {
        CaTypeCauseCdRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsCauseCodeRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = caTypeService.getCaTypeCauseCdRelList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeCauseCdRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaTypeCauseCdRelRecord", method = RequestMethod.PUT)
    public @ResponseBody CaTypeCauseCdRelUpdateSaveResponseDTO updateSaveCaTypeCauseCdRelRecord(@RequestBody CaTypeCauseCdRelUpdateSaveRequestDTO request){
        CaTypeCauseCdRelUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsCauseCodeRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.updateSaveCaTypeCauseCdRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeCauseCdRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaTypeCauseCdRelRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaTypeCauseCdRelRecord(@RequestBody CaTypeCauseCdRelRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsCauseCodeRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.deleteCaTypeCauseCdRelRecord(request);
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
    
    @RequestMapping(value = "ca/getCaTypeCorrectCdRelList", method = RequestMethod.PUT)
    public @ResponseBody CaTypeCorrectCdRelListResponseDTO getCaTypeCorrectCdRelList(@RequestBody CaTypeRequestDTO aRequest) {
        CaTypeCorrectCdRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsCorrectActionRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = caTypeService.getCaTypeCorrectCdRelList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeCorrectCdRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaTypeCorrectCdRelRecord", method = RequestMethod.PUT)
    public @ResponseBody CaTypeCorrectCdRelUpdateSaveResponseDTO updateSaveCaTypeCorrectCdRelRecord(@RequestBody CaTypeCorrectCdRelUpdateSaveRequestDTO request){
        CaTypeCorrectCdRelUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsCorrectActionRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.updateSaveCaTypeCorrectCdRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeCorrectCdRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaTypeCorrectCdRelRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaTypeCorrectCdRelRecord(@RequestBody CaTypeCorrectCdRelRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsCorrectActionRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.deleteCaTypeCorrectCdRelRecord(request);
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
    
    @RequestMapping(value = "ca/getCaTypeDefectLocRelList", method = RequestMethod.PUT)
    public @ResponseBody CaTypeDefectLocRelListResponseDTO getCaTypeDefectLocRelList(@RequestBody CaTypeRequestDTO aRequest) {
        CaTypeDefectLocRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsDefectLocationRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = caTypeService.getCaTypeDefectLocRelList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeDefectLocRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaTypeDefectLocRelRecord", method = RequestMethod.PUT)
    public @ResponseBody CaTypeDefectLocRelUpdateSaveResponseDTO updateSaveCaTypeDefectLocRelRecord(@RequestBody CaTypeDefectLocRelUpdateSaveRequestDTO request){
        CaTypeDefectLocRelUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsDefectLocationRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.updateSaveCaTypeDefectLocRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeDefectLocRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaTypeDefectLocRelRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaTypeDefectLocRelRecord(@RequestBody CaTypeDefectLocRelRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsDefectLocationRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.deleteCaTypeDefectLocRelRecord(request);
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
    
    @RequestMapping(value = "ca/getCaTypeFactoryCdRelList", method = RequestMethod.PUT)
    public @ResponseBody CaTypeFactoryCdRelListResponseDTO getCaTypeFactoryCdRelList(@RequestBody CaTypeRequestDTO aRequest) {
        CaTypeFactoryCdRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsFactoryCodeRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = caTypeService.getCaTypeFactoryCdRelList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeFactoryCdRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaTypeFactoryCdRelRecord", method = RequestMethod.PUT)
    public @ResponseBody CaTypeFactoryCdRelUpdateSaveResponseDTO updateSaveCaTypeFactoryCdRelRecord(@RequestBody CaTypeFactoryCdRelUpdateSaveRequestDTO request){
        CaTypeFactoryCdRelUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsFactoryCodeRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.updateSaveCaTypeFactoryCdRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeFactoryCdRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaTypeFactoryCdRelRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaTypeFactoryCdRelRecord(@RequestBody CaTypeFactoryCdRelRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsFactoryCodeRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.deleteCaTypeFactoryCdRelRecord(request);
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
    
    @RequestMapping(value = "ca/getCaTypeProcessCdRelList", method = RequestMethod.PUT)
    public @ResponseBody CaTypeProcessCdRelListResponseDTO getCaTypeProcessCdRelList(@RequestBody CaTypeRequestDTO aRequest) {
        CaTypeProcessCdRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsProcessCodeRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = caTypeService.getCaTypeProcessCdRelList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeProcessCdRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaTypeProcessCdRelRecord", method = RequestMethod.PUT)
    public @ResponseBody CaTypeProcessCdRelUpdateSaveResponseDTO updateSaveCaTypeProcessCdRelRecord(@RequestBody CaTypeProcessCdRelUpdateSaveRequestDTO request){
        CaTypeProcessCdRelUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsProcessCodeRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.updateSaveCaTypeProcessCdRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeProcessCdRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaTypeProcessCdRelRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaTypeProcessCdRelRecord(@RequestBody CaTypeProcessCdRelRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsProcessCodeRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.deleteCaTypeProcessCdRelRecord(request);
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
    
    @RequestMapping(value = "ca/getCaTypeStdLnRelList", method = RequestMethod.PUT)
    public @ResponseBody CaTypeStdLnRelListResponseDTO getCaTypeStdLnRelList(@RequestBody CaTypeRequestDTO aRequest) {
        CaTypeStdLnRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsStandardTextRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = caTypeService.getCaTypeStdLnRelList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeStdLnRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaTypeStdLnRelRecord", method = RequestMethod.PUT)
    public @ResponseBody CaTypeStdLnRelUpdateSaveResponseDTO updateSaveCaTypeStdLnRelRecord(@RequestBody CaTypeStdLnRelUpdateSaveRequestDTO request){
        CaTypeStdLnRelUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsStandardTextRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.updateSaveCaTypeStdLnRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeStdLnRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaTypeStdLnRelRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaTypeStdLnRelRecord(@RequestBody CaTypeStdLnRelRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsStandardTextRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.deleteCaTypeStdLnRelRecord(request);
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
    
    @RequestMapping(value = "ca/getCaTypeTaskPlanTempRelList", method = RequestMethod.PUT)
    public @ResponseBody CaTypeTaskPlanTempRelListResponseDTO getCaTypeTaskPlanTempRelList(@RequestBody CaTypeRequestDTO aRequest) {
        CaTypeTaskPlanTempRelListResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaTaskPlanTemplates160"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (aRequest != null && aRequest.validate()) {
                    response = caTypeService.getCaTypeTaskPlanTempRelList(aRequest);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeTaskPlanTempRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaTypeTaskPlanTempRelRecord", method = RequestMethod.PUT)
    public @ResponseBody CaTypeTaskPlanTempRelUpdateSaveResponseDTO updateSaveCaTypeTaskPlanTempRelRecord(@RequestBody CaTypeTaskPlanTempRelUpdateSaveRequestDTO request){
        CaTypeTaskPlanTempRelUpdateSaveResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaTaskPlanTemplates160"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.updateSaveCaTypeTaskPlanTempRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeTaskPlanTempRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaTypeTaskPlanTempRelRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteCaTypeTaskPlanTempRelRecord(@RequestBody CaTypeTaskPlanTempRelRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaTaskPlanTemplates160"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.deleteCaTypeTaskPlanTempRelRecord(request);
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
    
    @RequestMapping(value = "ca/getCaTypeReportTypeRelList", method = RequestMethod.PUT)
    public @ResponseBody CaReportTypeRelResponseDTO getCaTypeReportTypeRelList(@RequestBody CaReportTypeRelRequestDTO request){
        CaReportTypeRelResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAfrmCaProcess1", "CAtsApprovalGroupRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.getCaTypeReportTypeRelList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaReportTypeRelResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaReportTypeRelRecord", method = RequestMethod.PUT)
    public @ResponseBody CaReportTypeRelResponseDTO updateSaveCaReportTypeRelRecord(@RequestBody CaReportTypeRelRequestDTO request){
        CaReportTypeRelResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsApprovalGroupRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.updateSaveCaReportTypeRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaReportTypeRelResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/deleteCaTypeReportTypeRelRecord", method = RequestMethod.PUT)
    public @ResponseBody CaReportTypeRelResponseDTO deleteCaTypeReportTypeRelRecord(@RequestBody CaReportTypeRelRequestDTO request){
        CaReportTypeRelResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsApprovalGroupRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.deleteCaTypeReportTypeRelRecord(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaReportTypeRelResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "ca/getCaReportTypeList", method = RequestMethod.PUT)
    public @ResponseBody CaReportTypeRelResponseDTO getCaReportTypeList(@RequestBody CaReportTypeRelRequestDTO request){
        CaReportTypeRelResponseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"CAtsApprovalGroupRelations182"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = caTypeService.getCaReportTypeList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaReportTypeRelResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
}
