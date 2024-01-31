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

    @RequestMapping(value = "rsk/getRskTypesToCreate", method = RequestMethod.PUT)
    public RskTypeResponseDTO getRskTypesToCreate(@RequestBody BaseRequestDTO request) {
        RskTypeResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = rskTypeService.getRskTypesToCreate(request);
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
        try {
            if (request != null && request.validate()) {
                response = rskTypeService.getRskTypeHistList(request);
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

    @RequestMapping(value = "rsk/deleteRskType", method = RequestMethod.PUT)
    public BaseDTO deleteRskType(@RequestBody RskTypeDeleteRequestDTO request) {
        BaseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = rskTypeService.deleteRskType(request);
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
        try {
            response = rskTypeService.getRskTypeRelProcessReportList(request);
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
        try {
            response = rskTypeService.updateSaveRskTypeRelCaTypeRecord(request);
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

    @RequestMapping(value = "/rsk/deleteRskTypeRelProcessReportType", method = RequestMethod.PUT)
    public BaseDTO deleteRskTypeRelProcessReportType(@RequestBody RskTypeRelProcessReportTypeDeleteRequestDTO request) {
        BaseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = rskTypeService.deleteRskTypeRelProcessReportType(request);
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

    @RequestMapping(value = "rsk/deleteRskTypeApprGroupRelRecord", method = RequestMethod.PUT)
    public BaseDTO deleteRskTypeApprGroupRelRecord(@RequestBody RskTypeApprGroupRelUpdateSaveRequestDTO request){
        BaseDTO response = null;
        try {
            response = rskTypeService.deleteRskTypeApprGroupRelRecord(request);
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


    @RequestMapping(value = "rsk/getRskTypeCaTypeRelList", method = RequestMethod.PUT)
    public RskCaTypeRelListResponseDTO getRskTypeCaTypeRelList(@RequestBody RskCaTypeRelListRequestDTO request){
        RskCaTypeRelListResponseDTO response = null;
        try {
            response = rskTypeService.getRskTypeCaTypeRelList(request);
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
        try {
            response = rskTypeService.updateSaveRskTypeRelProcessReportRecord(request);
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
        try {
            response = rskTypeService.deleteRskTypeCaTypeRelRecord(request);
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
        try {
            if (aRequest != null && aRequest.validate()) {
                response = rskTypeService.getRskTypeCaRelation(aRequest);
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
