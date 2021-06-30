// LINT_TAG 728BCC30037C4407F99F96B1AB822F494810974F1106012923544BCF8E723CDD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.ApqTypeTaskPlanTempRelUpdateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaReportTypeRelRequestDTO;
import com.tiptech.tipqadatamodel.dto.CaReportTypeRelResponseDTO;
import com.tiptech.tipqadatamodel.dto.RskTypePotAreaOfImpactUpdateSaveRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApqTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeTaskPlanTempRelListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeTaskPlanTempRelUpdateSaveResponseDTO;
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
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypePotAreaOfImpactResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypePotAreaOfImpactUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypePotAreaOfImpactResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypePotAreaOfImpactUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelListResponseDTO;
import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RskTypeProcessCdRelUpdateSaveResponseDTO;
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

    @RequestMapping(value = "rsk/updateSaveRskApprGroupRelRecord", method = RequestMethod.PUT)
    public RskTypeApprGroupRelUpdateSaveResponseDTO updateSaveRskApprGroupRelRecord(@RequestBody RskTypeApprGroupRelUpdateSaveRequestDTO request){
        RskTypeApprGroupRelUpdateSaveResponseDTO response = null;
        try {
            response = rskTypeService.updateSaveRskApprGroupRelRecord(request);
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

    @RequestMapping(value = "rsk/getRskTypePotAreaOfImpactList", method = RequestMethod.PUT)
    public RskTypePotAreaOfImpactResponseDTO getRskTypePotAreaOfImpactList(@RequestBody RskTypeRequestDTO request) {
        RskTypePotAreaOfImpactResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = rskTypeService.getRskTypePotAreaOfImpactList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypePotAreaOfImpactResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/updateSaveRskTypePotAreaOfImpactRecord", method = RequestMethod.PUT)
    public RskTypePotAreaOfImpactUpdateSaveResponseDTO updateSaveRskTypePotAreaOfImpactRecord(@RequestBody RskTypePotAreaOfImpactUpdateSaveRequestDTO request) {
        RskTypePotAreaOfImpactUpdateSaveResponseDTO response = null;
        try {
            response = rskTypeService.updateSaveRskTypePotAreaOfImpactRecord(request);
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
        try {
            response = rskTypeService.deleteRskTypePotAreaOfImpactRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    @RequestMapping(value = "rsk/getRskTypeProcessCdRelList", method = RequestMethod.PUT)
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

    @RequestMapping(value = "rsk/getRskTypeApprGroupRelList", method = RequestMethod.PUT)
    public RskTypeApprGroupRelListResponseDTO getRskTypeApprGroupRelList(@RequestBody RskTypeRequestDTO request) {
        RskTypeApprGroupRelListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = rskTypeService.getRskTypeApprGroupRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeApprGroupRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "rsk/updateSaveRskTypeProcessCdRelRecord", method = RequestMethod.PUT)
    public @ResponseBody
    RskTypeProcessCdRelUpdateSaveResponseDTO updateSaveRskTypeProcessCdRelRecord(@RequestBody RskTypeProcessCdRelUpdateSaveRequestDTO request){
        RskTypeProcessCdRelUpdateSaveResponseDTO response = null;
        try {
            response = rskTypeService.updateSaveRskTypeProcessCdRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RskTypeProcessCdRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "rsk/deleteRskTypeProcessCdRelRecord", method = RequestMethod.PUT)
    public @ResponseBody BaseDTO deleteRskTypeProcessCdRelRecord(@RequestBody RskTypeProcessCdRelRequestDTO request){
        BaseDTO response = null;
        try {
            response = rskTypeService.deleteRskTypeProcessCdRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

}
