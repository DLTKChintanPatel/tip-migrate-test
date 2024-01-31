// LINT_TAG 21D9CD10331CB4569AF2C41F13B58490E4BBA5829BE10BEFB4E3A43C8AF249FE
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeCaRelationRequestDTO;
import com.tiptech.tipqadatamodel.dto.CmTypeCaRelationResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CmTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeCaTypeRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeCaTypeRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeCaTypeRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeReportTypeRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeReportTypeRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeReportTypeRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeTaskPlanTempRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeTaskPlanTempRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeTaskPlanTempRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypesForReportResponseDTO;
import com.tiptech.tipqaservices.service.CmTypeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "CmTypeController")
public class CmTypeController {

    final static Logger logger = LogManager.getLogger(CmTypeController.class);

    @Autowired
    private CmTypeService cmTypeService;

    @RequestMapping(value = "cm/getCmTypeList", method = RequestMethod.PUT)
    public CmTypeListResponseDTO getCmTypeList(@RequestBody BaseRequestDTO request) {
        CmTypeListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = cmTypeService.getCmTypeList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmTypeHistList", method = RequestMethod.PUT)
    public CmTypeHistListResponseDTO getCmTypeHistList(@RequestBody CmTypeRequestDTO request) {
        CmTypeHistListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = cmTypeService.getCmTypeHistList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeHistListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/saveOrUpdateCmType", method = RequestMethod.PUT)
    public CmTypeSaveOrUpdateResponseDTO saveOrUpdateCmType(@RequestBody CmTypeSaveOrUpdateRequestDTO request) {
        CmTypeSaveOrUpdateResponseDTO response = null;
        try {
            response = cmTypeService.saveOrUpdateCmType(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeSaveOrUpdateResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/deleteCmType", method = RequestMethod.PUT)
    public BaseDTO deleteCmType(@RequestBody CmTypeRequestDTO request) {
        BaseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = cmTypeService.deleteCmType(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmTypesToCreate", method = RequestMethod.PUT)
    public CmTypeListResponseDTO getApqTypesToCreate(@RequestBody BaseRequestDTO request) {
        CmTypeListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = cmTypeService.getCmTypesToCreate(request);
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new CmTypeListResponseDTO();
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmTypeApprGroupRelList", method = RequestMethod.PUT)
    public CmTypeApprGroupRelListResponseDTO getCmTypeApprGroupRelList(@RequestBody CmTypeRequestDTO request) {
        CmTypeApprGroupRelListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = cmTypeService.getCmTypeApprGroupRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeApprGroupRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/updateSaveCmApprGroupRelRecord", method = RequestMethod.PUT)
    public CmTypeApprGroupRelUpdateSaveResponseDTO updateSaveCmApprGroupRelRecord(@RequestBody CmTypeApprGroupRelUpdateSaveRequestDTO request) {
        CmTypeApprGroupRelUpdateSaveResponseDTO response = null;
        try {
            response = cmTypeService.updateSaveCmApprGroupRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeApprGroupRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/deleteCmTypeApprGroupRelRecord", method = RequestMethod.PUT)
    public BaseDTO deleteCmTypeApprGroupRelRecord(@RequestBody CmTypeApprGroupRelUpdateSaveRequestDTO request) {
        BaseDTO response = null;
        try {
            response = cmTypeService.deleteCmTypeApprGroupRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmTypeTaskPlanTempRelList", method = RequestMethod.PUT)
    public CmTypeTaskPlanTempRelListResponseDTO getCmTypeTaskPlanTempRelList(@RequestBody CmTypeRequestDTO request) {
        CmTypeTaskPlanTempRelListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = cmTypeService.getCmTypeTaskPlanTempRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeTaskPlanTempRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/updateSaveCmTypeTaskPlanTempRelRecord", method = RequestMethod.PUT)
    public CmTypeTaskPlanTempRelUpdateSaveResponseDTO updateSaveCmTaskPlanTempRelRecord(@RequestBody CmTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
        CmTypeTaskPlanTempRelUpdateSaveResponseDTO response = null;
        try {
            response = cmTypeService.updateSaveCmTaskPlanTempRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeTaskPlanTempRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/deleteCmTypeTaskPlanTempRelRecord", method = RequestMethod.PUT)
    public BaseDTO deleteCmTypeTaskPlanTempRelRecord(@RequestBody CmTypeTaskPlanTempRelUpdateSaveRequestDTO request) {
        BaseDTO response = null;
        try {
            response = cmTypeService.deleteCmTypeTaskPlanTempRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmTypeReportTypeRelList", method = RequestMethod.PUT)
    public CmTypeReportTypeRelListResponseDTO getCmTypeReportTypeRelList(@RequestBody CmTypeRequestDTO request) {
        CmTypeReportTypeRelListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = cmTypeService.getCmTypeReportTypeRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeReportTypeRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/updateSaveCmReportTypeRelRecord", method = RequestMethod.PUT)
    public CmTypeReportTypeRelUpdateSaveResponseDTO updateSaveCmReportTypeRelRecord(@RequestBody CmTypeReportTypeRelUpdateSaveRequestDTO request) {
        CmTypeReportTypeRelUpdateSaveResponseDTO response = null;
        try {
            response = cmTypeService.updateSaveCmReportTypeRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeReportTypeRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/deleteCmTypeReportTypeRelRecord", method = RequestMethod.PUT)
    public BaseDTO deleteCmTypeReportTypeRelRecord(@RequestBody CmTypeReportTypeRelUpdateSaveRequestDTO request) {
        BaseDTO response = null;
        try {
            response = cmTypeService.deleteCmTypeReportTypeRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmTypeToCaTypeList", method = RequestMethod.PUT)
    public CmTypeCaTypeRelListResponseDTO getCmTypeToCaTypeRelList(@RequestBody CmTypeRequestDTO request) {
        CmTypeCaTypeRelListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = cmTypeService.getCmTypeCaTypeRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeCaTypeRelListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/saveUpdateCmTypeToCaType", method = RequestMethod.PUT)
    public CmTypeCaTypeRelUpdateSaveResponseDTO updateSaveCmTypeToCaTypeRelRecord(@RequestBody CmTypeCaTypeRelUpdateSaveRequestDTO request) {
        CmTypeCaTypeRelUpdateSaveResponseDTO response = null;
        try {
            response = cmTypeService.updateSaveCmTypeCaTypeRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeCaTypeRelUpdateSaveResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/deleteCmTypeToCaType", method = RequestMethod.PUT)
    public BaseDTO deleteCmTypeToCaTypeRelRecord(@RequestBody CmTypeCaTypeRelUpdateSaveRequestDTO request) {
        BaseDTO response = null;
        try {
            response = cmTypeService.deleteCmTypeCaTypeRelRecord(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmTypeCaRelation", method = RequestMethod.PUT)
    public @ResponseBody
    CmTypeCaRelationResponseDTO getCmTypeCaRelation(@RequestBody CmTypeCaRelationRequestDTO aRequest) {
        CmTypeCaRelationResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = cmTypeService.getCmTypeCaRelation(aRequest);
            }


        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new CmTypeCaRelationResponseDTO();
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "cm/getCmTypesForReport", method = RequestMethod.PUT)
    public CmTypesForReportResponseDTO getCmTypesForReport(@RequestBody BaseRequestDTO request) {
        CmTypesForReportResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = cmTypeService.getCmTypesForReport(request);
            }
        } catch(Exception ex) {
            logger.error(ex.getMessage(), ex);
            response = new CmTypesForReportResponseDTO();
            response.setMessage(ex.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

}
