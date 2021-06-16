// LINT_TAG 728BCC30037C4407F99F96B1AB822F494810974F1106012923544BCF8E723CDD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaReportTypeRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaReportTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApqTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypesForReportResponseDTO;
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
import com.tiptech.tipqaservices.dto.RskTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypesForReportResponseDTO;
import com.tiptech.tipqaservices.service.CaTypeService;
import com.tiptech.tipqaservices.service.RskTypeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author Selva
 */
@RestController(value = "RskTypeController")
public class RskTypeController {
    
    final static Logger logger = LogManager.getLogger(RskTypeController.class);

    @Autowired
    private RskTypeService rskTypeService;
    
    @RequestMapping(value = "rsk/getRskTypeList", method = RequestMethod.PUT)
    public @ResponseBody
    RskTypeResponseDTO getRskTypeList(@RequestBody RskTypeRequestDTO rRequest) {
        RskTypeResponseDTO response = null;
        try {
            if (rRequest != null && rRequest.validate()) {
                response = rskTypeService.getRskTypeList(rRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/saveOrUpdateRskType", method = RequestMethod.PUT)
    public RskTypeSaveOrUpdateResponseDTO saveOrUpdateRskType(@RequestBody RskTypeSaveOrUpdateRequestDTO request) {
        RskTypeSaveOrUpdateResponseDTO response = null;
        try {
            response = rskTypeService.saveOrUpdateRskType(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeSaveOrUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/getRskTypesForReport", method = RequestMethod.PUT)
    public RskTypesForReportResponseDTO getRskTypesForReport(@RequestBody BaseRequestDTO request) {
        RskTypesForReportResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = rskTypeService.getRskTypesForReport(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypesForReportResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

//    @RequestMapping(value = "rsk/updateSaveRskTypeRecord", method = RequestMethod.PUT)
//    public @ResponseBody
//    RskTypeUpdateSaveResponseDTO updateSaveRskTypeRecord(@RequestBody RskTypeUpdateSaveRequestDTO request){
//        RskTypeUpdateSaveResponseDTO response = null;
//        try {
//            response = rskTypeService.updateSaveRskTypeRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new RskTypeUpdateSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }


//    @RequestMapping(value = "ca/getCaTypeHistList", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeHistListResponseDTO getCaTypeHistList(@RequestBody CaTypeRequestDTO aRequest) {
//        CaTypeHistListResponseDTO response = null;
//        try {
//            if (aRequest != null && aRequest.validate()) {
//                response = caTypeService.getCaTypeHistList(aRequest);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeHistListResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
//
//    @RequestMapping(value = "ca/updateSaveCaTypeRecord", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeUpdateSaveResponseDTO updateSaveCaTypeRecord(@RequestBody CaTypeUpdateSaveRequestDTO request){
//        CaTypeUpdateSaveResponseDTO response = null;
//        try {
//            response = caTypeService.updateSaveCaTypeRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeUpdateSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/deleteCaTypeRecord", method = RequestMethod.PUT)
//    public @ResponseBody BaseDTO deleteCaTypeRecord(@RequestBody CaTypeRequestDTO request){
//        BaseDTO response = null;
//        try {
//            response = caTypeService.deleteCaTypeRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new BaseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/getCaTypeApprGroupRelList", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeApprGroupRelListResponseDTO getCaTypeApprGroupRelList(@RequestBody CaTypeRequestDTO aRequest) {
//        CaTypeApprGroupRelListResponseDTO response = null;
//        try {
//            if (aRequest != null && aRequest.validate()) {
//                response = caTypeService.getCaTypeApprGroupRelList(aRequest);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeApprGroupRelListResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
//
//    @RequestMapping(value = "ca/updateSaveCaApprGroupRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeApprGroupRelUpdateSaveResponseDTO updateSaveCaApprGroupRelRecord(@RequestBody CaTypeApprGroupRelUpdateSaveRequestDTO request){
//        CaTypeApprGroupRelUpdateSaveResponseDTO response = null;
//        try {
//            response = caTypeService.updateSaveCaApprGroupRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeApprGroupRelUpdateSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/deleteCaTypeApprGroupRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody BaseDTO deleteCaTypeApprGroupRelRecord(@RequestBody CaTypeApprGroupRelRequestDTO request){
//        BaseDTO response = null;
//        try {
//            response = caTypeService.deleteCaTypeApprGroupRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new BaseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/getCaTypeCategoryCdRelList", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeCategoryCdRelListResponseDTO getCaTypeCategoryCdRelList(@RequestBody CaTypeRequestDTO aRequest) {
//        CaTypeCategoryCdRelListResponseDTO response = null;
//        try {
//            if (aRequest != null && aRequest.validate()) {
//                response = caTypeService.getCaTypeCategoryCdRelList(aRequest);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeCategoryCdRelListResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
//
//    @RequestMapping(value = "ca/updateSaveCaTypeCategoryCdRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeCategoryCdRelUpdateSaveResponseDTO updateSaveCaTypeCategoryCdRelRecord(@RequestBody CaTypeCategoryCdRelUpdateSaveRequestDTO request){
//        CaTypeCategoryCdRelUpdateSaveResponseDTO response = null;
//        try {
//            response = caTypeService.updateSaveCaTypeCategoryCdRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeCategoryCdRelUpdateSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/deleteCaTypeCategoryCdRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody BaseDTO deleteCaTypeCategoryCdRelRecord(@RequestBody CaTypeCategoryCdRelRequestDTO request){
//        BaseDTO response = null;
//        try {
//            response = caTypeService.deleteCaTypeCategoryCdRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new BaseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/getCaTypeCauseCdRelList", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeCauseCdRelListResponseDTO getCaTypeCauseCdRelList(@RequestBody CaTypeRequestDTO aRequest) {
//        CaTypeCauseCdRelListResponseDTO response = null;
//        try {
//            if (aRequest != null && aRequest.validate()) {
//                response = caTypeService.getCaTypeCauseCdRelList(aRequest);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeCauseCdRelListResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
//
//    @RequestMapping(value = "ca/updateSaveCaTypeCauseCdRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeCauseCdRelUpdateSaveResponseDTO updateSaveCaTypeCauseCdRelRecord(@RequestBody CaTypeCauseCdRelUpdateSaveRequestDTO request){
//        CaTypeCauseCdRelUpdateSaveResponseDTO response = null;
//        try {
//            response = caTypeService.updateSaveCaTypeCauseCdRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeCauseCdRelUpdateSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/deleteCaTypeCauseCdRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody BaseDTO deleteCaTypeCauseCdRelRecord(@RequestBody CaTypeCauseCdRelRequestDTO request){
//        BaseDTO response = null;
//        try {
//            response = caTypeService.deleteCaTypeCauseCdRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new BaseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/getCaTypeCorrectCdRelList", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeCorrectCdRelListResponseDTO getCaTypeCorrectCdRelList(@RequestBody CaTypeRequestDTO aRequest) {
//        CaTypeCorrectCdRelListResponseDTO response = null;
//        try {
//            if (aRequest != null && aRequest.validate()) {
//                response = caTypeService.getCaTypeCorrectCdRelList(aRequest);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeCorrectCdRelListResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
//
//    @RequestMapping(value = "ca/updateSaveCaTypeCorrectCdRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeCorrectCdRelUpdateSaveResponseDTO updateSaveCaTypeCorrectCdRelRecord(@RequestBody CaTypeCorrectCdRelUpdateSaveRequestDTO request){
//        CaTypeCorrectCdRelUpdateSaveResponseDTO response = null;
//        try {
//            response = caTypeService.updateSaveCaTypeCorrectCdRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeCorrectCdRelUpdateSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/deleteCaTypeCorrectCdRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody BaseDTO deleteCaTypeCorrectCdRelRecord(@RequestBody CaTypeCorrectCdRelRequestDTO request){
//        BaseDTO response = null;
//        try {
//            response = caTypeService.deleteCaTypeCorrectCdRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new BaseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/getCaTypeDefectLocRelList", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeDefectLocRelListResponseDTO getCaTypeDefectLocRelList(@RequestBody CaTypeRequestDTO aRequest) {
//        CaTypeDefectLocRelListResponseDTO response = null;
//        try {
//            if (aRequest != null && aRequest.validate()) {
//                response = caTypeService.getCaTypeDefectLocRelList(aRequest);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeDefectLocRelListResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
//
//    @RequestMapping(value = "ca/updateSaveCaTypeDefectLocRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeDefectLocRelUpdateSaveResponseDTO updateSaveCaTypeDefectLocRelRecord(@RequestBody CaTypeDefectLocRelUpdateSaveRequestDTO request){
//        CaTypeDefectLocRelUpdateSaveResponseDTO response = null;
//        try {
//            response = caTypeService.updateSaveCaTypeDefectLocRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeDefectLocRelUpdateSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/deleteCaTypeDefectLocRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody BaseDTO deleteCaTypeDefectLocRelRecord(@RequestBody CaTypeDefectLocRelRequestDTO request){
//        BaseDTO response = null;
//        try {
//            response = caTypeService.deleteCaTypeDefectLocRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new BaseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/getCaTypeFactoryCdRelList", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeFactoryCdRelListResponseDTO getCaTypeFactoryCdRelList(@RequestBody CaTypeRequestDTO aRequest) {
//        CaTypeFactoryCdRelListResponseDTO response = null;
//        try {
//            if (aRequest != null && aRequest.validate()) {
//                response = caTypeService.getCaTypeFactoryCdRelList(aRequest);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeFactoryCdRelListResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
//
//    @RequestMapping(value = "ca/updateSaveCaTypeFactoryCdRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeFactoryCdRelUpdateSaveResponseDTO updateSaveCaTypeFactoryCdRelRecord(@RequestBody CaTypeFactoryCdRelUpdateSaveRequestDTO request){
//        CaTypeFactoryCdRelUpdateSaveResponseDTO response = null;
//        try {
//            response = caTypeService.updateSaveCaTypeFactoryCdRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeFactoryCdRelUpdateSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/deleteCaTypeFactoryCdRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody BaseDTO deleteCaTypeFactoryCdRelRecord(@RequestBody CaTypeFactoryCdRelRequestDTO request){
//        BaseDTO response = null;
//        try {
//            response = caTypeService.deleteCaTypeFactoryCdRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new BaseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
    @RequestMapping(value = "rsk/getCaTypeProcessCdRelList", method = RequestMethod.PUT)
    public @ResponseBody
    RskTypeProcessCdRelListResponseDTO getRskTypeProcessCdRelList(@RequestBody RskTypeRequestDTO aRequest) {
        RskTypeProcessCdRelListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = rskTypeService.getRskTypeProcessCdRelList(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeProcessCdRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

//
//    @RequestMapping(value = "ca/updateSaveCaTypeProcessCdRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeProcessCdRelUpdateSaveResponseDTO updateSaveCaTypeProcessCdRelRecord(@RequestBody CaTypeProcessCdRelUpdateSaveRequestDTO request){
//        CaTypeProcessCdRelUpdateSaveResponseDTO response = null;
//        try {
//            response = caTypeService.updateSaveCaTypeProcessCdRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeProcessCdRelUpdateSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/deleteCaTypeProcessCdRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody BaseDTO deleteCaTypeProcessCdRelRecord(@RequestBody CaTypeProcessCdRelRequestDTO request){
//        BaseDTO response = null;
//        try {
//            response = caTypeService.deleteCaTypeProcessCdRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new BaseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/getCaTypeStdLnRelList", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeStdLnRelListResponseDTO getCaTypeStdLnRelList(@RequestBody CaTypeRequestDTO aRequest) {
//        CaTypeStdLnRelListResponseDTO response = null;
//        try {
//            if (aRequest != null && aRequest.validate()) {
//                response = caTypeService.getCaTypeStdLnRelList(aRequest);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeStdLnRelListResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
//
//    @RequestMapping(value = "ca/updateSaveCaTypeStdLnRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeStdLnRelUpdateSaveResponseDTO updateSaveCaTypeStdLnRelRecord(@RequestBody CaTypeStdLnRelUpdateSaveRequestDTO request){
//        CaTypeStdLnRelUpdateSaveResponseDTO response = null;
//        try {
//            response = caTypeService.updateSaveCaTypeStdLnRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeStdLnRelUpdateSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/deleteCaTypeStdLnRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody BaseDTO deleteCaTypeStdLnRelRecord(@RequestBody CaTypeStdLnRelRequestDTO request){
//        BaseDTO response = null;
//        try {
//            response = caTypeService.deleteCaTypeStdLnRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new BaseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/getCaTypeTaskPlanTempRelList", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeTaskPlanTempRelListResponseDTO getCaTypeTaskPlanTempRelList(@RequestBody CaTypeRequestDTO aRequest) {
//        CaTypeTaskPlanTempRelListResponseDTO response = null;
//        try {
//            if (aRequest != null && aRequest.validate()) {
//                response = caTypeService.getCaTypeTaskPlanTempRelList(aRequest);
//            }
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeTaskPlanTempRelListResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//        return response;
//    }
//
//    @RequestMapping(value = "ca/updateSaveCaTypeTaskPlanTempRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody CaTypeTaskPlanTempRelUpdateSaveResponseDTO updateSaveCaTypeTaskPlanTempRelRecord(@RequestBody CaTypeTaskPlanTempRelUpdateSaveRequestDTO request){
//        CaTypeTaskPlanTempRelUpdateSaveResponseDTO response = null;
//        try {
//            response = caTypeService.updateSaveCaTypeTaskPlanTempRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaTypeTaskPlanTempRelUpdateSaveResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/deleteCaTypeTaskPlanTempRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody BaseDTO deleteCaTypeTaskPlanTempRelRecord(@RequestBody CaTypeTaskPlanTempRelRequestDTO request){
//        BaseDTO response = null;
//        try {
//            response = caTypeService.deleteCaTypeTaskPlanTempRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new BaseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/getCaTypeReportTypeRelList", method = RequestMethod.PUT)
//    public @ResponseBody CaReportTypeRelResponseDTO getCaTypeReportTypeRelList(@RequestBody CaReportTypeRelRequestDTO request){
//        CaReportTypeRelResponseDTO response = null;
//        try {
//            response = caTypeService.getCaTypeReportTypeRelList(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaReportTypeRelResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/updateSaveCaReportTypeRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody CaReportTypeRelResponseDTO updateSaveCaReportTypeRelRecord(@RequestBody CaReportTypeRelRequestDTO request){
//        CaReportTypeRelResponseDTO response = null;
//        try {
//            response = caTypeService.updateSaveCaReportTypeRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaReportTypeRelResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/deleteCaTypeReportTypeRelRecord", method = RequestMethod.PUT)
//    public @ResponseBody CaReportTypeRelResponseDTO deleteCaTypeReportTypeRelRecord(@RequestBody CaReportTypeRelRequestDTO request){
//        CaReportTypeRelResponseDTO response = null;
//        try {
//            response = caTypeService.deleteCaTypeReportTypeRelRecord(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaReportTypeRelResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
//
//    @RequestMapping(value = "ca/getCaReportTypeList", method = RequestMethod.PUT)
//    public @ResponseBody CaReportTypeRelResponseDTO getCaReportTypeList(@RequestBody CaReportTypeRelRequestDTO request){
//        CaReportTypeRelResponseDTO response = null;
//        try {
//            response = caTypeService.getCaReportTypeList(request);
//        } catch (Exception e) {
//            logger.error(e.getMessage(), e);
//            response = new CaReportTypeRelResponseDTO();
//            response.setMessage(e.getMessage());
//            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
//        }
//
//        return response;
//    }
}
