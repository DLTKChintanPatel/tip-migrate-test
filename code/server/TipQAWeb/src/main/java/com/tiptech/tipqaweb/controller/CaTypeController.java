// LINT_TAG 2A270FA6180F7BC47D4D8FCFA05A0EDEBE6D72D1C04F07D1C671E7FEE2244C63
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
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
import com.tiptech.tipqaservices.dto.CaTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CaTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CaTypeUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.service.CaTypeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author Dhaivat
 */
@Controller(value = "CaTypeController")
public class CaTypeController {
    
    final static Logger logger = LogManager.getLogger(CaTypeController.class);

    @Autowired
    private CaTypeService caTypeService;
    
    @RequestMapping(value = "ca/getCaTypeList", method = RequestMethod.PUT)
    public @ResponseBody CaTypeListResponseDTO getCaTypeList(@RequestBody CaTypeRequestDTO aRequest) {
        CaTypeListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = caTypeService.getCaTypeList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CaTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "ca/updateSaveCaTypeRecord", method = RequestMethod.PUT)
    public @ResponseBody CaTypeUpdateSaveResponseDTO updateSaveCaTypeRecord(@RequestBody CaTypeUpdateSaveRequestDTO request){
        CaTypeUpdateSaveResponseDTO response = null;
        try {
            response = caTypeService.updateSaveCaTypeRecord(request);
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
        try {
            response = caTypeService.deleteCaTypeRecord(request);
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
        try {
            if (aRequest != null && aRequest.validate()) {
                response = caTypeService.getCaTypeApprGroupRelList(aRequest);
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
        try {
            response = caTypeService.updateSaveCaApprGroupRelRecord(request);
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
        try {
            response = caTypeService.deleteCaTypeApprGroupRelRecord(request);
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
        try {
            if (aRequest != null && aRequest.validate()) {
                response = caTypeService.getCaTypeCategoryCdRelList(aRequest);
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
        try {
            response = caTypeService.updateSaveCaTypeCategoryCdRelRecord(request);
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
        try {
            response = caTypeService.deleteCaTypeCategoryCdRelRecord(request);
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
        try {
            if (aRequest != null && aRequest.validate()) {
                response = caTypeService.getCaTypeCauseCdRelList(aRequest);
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
        try {
            response = caTypeService.updateSaveCaTypeCauseCdRelRecord(request);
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
        try {
            response = caTypeService.deleteCaTypeCauseCdRelRecord(request);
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
        try {
            if (aRequest != null && aRequest.validate()) {
                response = caTypeService.getCaTypeCorrectCdRelList(aRequest);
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
        try {
            response = caTypeService.updateSaveCaTypeCorrectCdRelRecord(request);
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
        try {
            response = caTypeService.deleteCaTypeCorrectCdRelRecord(request);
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
        try {
            if (aRequest != null && aRequest.validate()) {
                response = caTypeService.getCaTypeDefectLocRelList(aRequest);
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
        try {
            response = caTypeService.updateSaveCaTypeDefectLocRelRecord(request);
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
        try {
            response = caTypeService.deleteCaTypeDefectLocRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
}
