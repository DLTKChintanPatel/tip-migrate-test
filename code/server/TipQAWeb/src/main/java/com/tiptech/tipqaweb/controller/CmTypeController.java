// LINT_TAG 5D078289540A3C58185AA4A5499AEE3446C4D4585704512DEF0437B6F7CAE047
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CmTypeApprGroupRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeApprGroupRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeApprGroupRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeReportTypeRelListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeReportTypeRelUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeReportTypeRelUpdateSaveResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeHistListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeListResponseDTO;
import com.tiptech.tipqaservices.dto.CmTypeSaveOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.CmTypeSaveOrUpdateResponseDTO;
import com.tiptech.tipqaservices.service.CmTypeService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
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
        } catch(Exception e) {
            logger.error(e.getMessage(), e);
            response = new CmTypeListResponseDTO();
            response.setMessage(e.getMessage());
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
    public CmTypeApprGroupRelUpdateSaveResponseDTO updateSaveCmApprGroupRelRecord(@RequestBody CmTypeApprGroupRelUpdateSaveRequestDTO request){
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
    public BaseDTO deleteCmTypeApprGroupRelRecord(@RequestBody CmTypeApprGroupRelUpdateSaveRequestDTO request){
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
    public CmTypeReportTypeRelUpdateSaveResponseDTO updateSaveCmReportTypeRelRecord(@RequestBody CmTypeReportTypeRelUpdateSaveRequestDTO request){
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
    public BaseDTO deleteCmTypeReportTypeRelRecord(@RequestBody CmTypeReportTypeRelUpdateSaveRequestDTO request){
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

    @RequestMapping(value = "cm/getCmTypeTaskPlanTempRelList", method = RequestMethod.PUT)
    public CmTypeReportTypeRelListResponseDTO getCmTypeTaskPlanTempRelList(@RequestBody CmTypeRequestDTO request) {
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

    @RequestMapping(value = "cm/updateSaveCmTypeTaskPlanTempRelRecord", method = RequestMethod.PUT)
    public CmTypeReportTypeRelUpdateSaveResponseDTO updateSaveCmTaskPlanTempRelRecord(@RequestBody CmTypeReportTypeRelUpdateSaveRequestDTO request){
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

    @RequestMapping(value = "cm/deleteCmTypeTaskPlanTempRelRecord", method = RequestMethod.PUT)
    public BaseDTO deleteCmTypeTaskPlanTempRelRecord(@RequestBody CmTypeReportTypeRelUpdateSaveRequestDTO request){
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
}
