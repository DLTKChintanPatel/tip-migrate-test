// LINT_TAG F0CEB106E30680E427C1C60745AED6A0757783836B4DE5431DF97DD6724E5122
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    // LINT_TAG 5835A98D137E328A96A0529151DEEAD3F504864CD411D761B1816D5A90935EB6
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.ApqProcessReportListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqProcessReportTypeRelListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqProcessReportTypeRelListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqProcessReportTypeRelSaveUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.ApqProcessReportTypeRelSaveUpdateResponseDTO;
import com.tiptech.tipqadatamodel.dto.ApqTypeTaskPlanTempRelUpdateSaveRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApqTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeHistResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeTaskPlanTempRelListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypeTaskPlanTempRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.ApqTypesForReportResponseDTO;
import com.tiptech.tipqaservices.service.ApqTypeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "ApqTypeController")
public class ApqTypeController {

    final static Logger logger = LogManager.getLogger(ApqTypeController.class);

    @Autowired
    private ApqTypeService apqTypeService;

    @RequestMapping(value = "apq/getApqTypeList", method = RequestMethod.PUT)
    public ApqTypeResponseDTO getApqTypeList(@RequestBody BaseRequestDTO request) {
        ApqTypeResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = apqTypeService.getApqTypeList(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqTypesToCreate", method = RequestMethod.PUT)
    public ApqTypeResponseDTO getApqTypesToCreate(@RequestBody BaseRequestDTO request) {
        ApqTypeResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = apqTypeService.getApqTypesToCreate(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqTypeResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqTypeHistList", method = RequestMethod.PUT)
    public ApqTypeHistListResponseDTO getApqTypeHistList(@RequestBody ApqTypeRequestDTO request) {
        ApqTypeHistListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = apqTypeService.getApqTypeHistList(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqTypeHistListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/saveOrUpdateApqType", method = RequestMethod.PUT)
    public ApqTypeSaveOrUpdateResponseDTO saveOrUpdateApqType(@RequestBody ApqTypeSaveOrUpdateRequestDTO request) {
        ApqTypeSaveOrUpdateResponseDTO response = null;
        try {
            response = apqTypeService.saveOrUpdateApqType(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqTypeSaveOrUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/deleteApqType", method = RequestMethod.PUT)
    public BaseDTO deleteApqType(@RequestBody ApqTypeRequestDTO request) {
        BaseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = apqTypeService.deleteApqType(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqTypeApprGroupRelList", method = RequestMethod.PUT)
    public ApqTypeApprGroupRelListResponseDTO getApqTypeApprGroupRelList(@RequestBody ApqTypeRequestDTO request) {
        ApqTypeApprGroupRelListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = apqTypeService.getApqTypeApprGroupRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqTypeApprGroupRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/updateSaveApqApprGroupRelRecord", method = RequestMethod.PUT)
    public ApqTypeApprGroupRelUpdateSaveResponseDTO updateSaveApqApprGroupRelRecord(@RequestBody ApqTypeApprGroupRelUpdateSaveRequestDTO request){
        ApqTypeApprGroupRelUpdateSaveResponseDTO response = null;
        try {
            response = apqTypeService.updateSaveApqApprGroupRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqTypeApprGroupRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/deleteApqTypeApprGroupRelRecord", method = RequestMethod.PUT)
    public BaseDTO deleteApqTypeApprGroupRelRecord(@RequestBody ApqTypeApprGroupRelUpdateSaveRequestDTO request){
        BaseDTO response = null;
        try {
            response = apqTypeService.deleteApqTypeApprGroupRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqProcessReportList", method = RequestMethod.PUT)
    public ApqProcessReportListResponseDTO getApqProcessReportList(@RequestBody BaseRequestDTO request){
        ApqProcessReportListResponseDTO response = null;
        try {
            response = apqTypeService.getApqProcessReportList(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqProcessReportListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqTypeReportTypeRelList", method = RequestMethod.PUT)
    public ApqProcessReportTypeRelListResponseDTO getApqTypeReportTypeRelList(@RequestBody ApqProcessReportTypeRelListRequestDTO request){
        ApqProcessReportTypeRelListResponseDTO response = null;
        try {
            response = apqTypeService.getApqTypeReportTypeRelList(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqProcessReportTypeRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/updateSaveApqReportTypeRelRecord", method = RequestMethod.PUT)
    public ApqProcessReportTypeRelSaveUpdateResponseDTO updateSaveApqReportTypeRelRecord(@RequestBody ApqProcessReportTypeRelSaveUpdateRequestDTO request){
        ApqProcessReportTypeRelSaveUpdateResponseDTO response = null;
        try {
            response = apqTypeService.updateSaveApqReportTypeRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqProcessReportTypeRelSaveUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/deleteApqTypeReportTypeRelRecord", method = RequestMethod.PUT)
    public BaseDTO deleteApqTypeReportTypeRelRecord(@RequestBody ApqProcessReportTypeRelSaveUpdateRequestDTO request){
        BaseDTO response = null;
        try {
            response = apqTypeService.deleteApqTypeReportTypeRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqTypeTaskPlanTempRelList", method = RequestMethod.PUT)
    public ApqTypeTaskPlanTempRelListResponseDTO getApqTypeTaskPlanTempRelList(@RequestBody ApqTypeRequestDTO request) {
        ApqTypeTaskPlanTempRelListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = apqTypeService.getApqTypeTaskPlanTempRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqTypeTaskPlanTempRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/updateSaveApqTypeTaskPlanTempRelRecord", method = RequestMethod.PUT)
    public ApqTypeTaskPlanTempRelUpdateSaveResponseDTO updateSaveApqTypeTaskPlanTempRelRecord(@RequestBody ApqTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
        ApqTypeTaskPlanTempRelUpdateSaveResponseDTO response = null;
        try {
            response = apqTypeService.updateSaveApqTypeTaskPlanTempRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqTypeTaskPlanTempRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/deleteApqTypeTaskPlanTempRelRecord", method = RequestMethod.PUT)
    public BaseDTO deleteApqTypeTaskPlanTempRelRecord(@RequestBody ApqTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
        BaseDTO response = null;
        try {
            response = apqTypeService.deleteApqTypeTaskPlanTempRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqTypeHist", method = RequestMethod.PUT)
    public ApqTypeHistResponseDTO getApqTypeHist(@RequestBody ApqTypeRequestDTO request) {
        ApqTypeHistResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = apqTypeService.getApqTypeHist(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqTypeHistResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "apq/getApqTypesForReport", method = RequestMethod.PUT)
    public ApqTypesForReportResponseDTO getApqTypesForReport(@RequestBody BaseRequestDTO request) {
        ApqTypesForReportResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = apqTypeService.getApqTypesForReport(request);
            }
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new ApqTypesForReportResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
