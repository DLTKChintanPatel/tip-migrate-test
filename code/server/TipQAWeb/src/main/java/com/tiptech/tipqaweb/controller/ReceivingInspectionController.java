// LINT_TAG 6540A04C5276C4865E91D29CA8C830E9BF7D8D8A966C56C07D1E0D96C060A899
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.RIIdentificationRecordDTO;
import com.tiptech.tipqadatamodel.dto.RiSetupResponseDTO;
import com.tiptech.tipqaservices.dto.BusinessUnitOnlyRequestDTO;
import com.tiptech.tipqaservices.dto.RICriteriaListResponseDTO;
import com.tiptech.tipqaservices.dto.RICriteriaListSaveRequestDTO;
import com.tiptech.tipqaservices.dto.RICriteriaRequestDTO;
import com.tiptech.tipqaservices.dto.RIIdentificationRequestDTO;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
import com.tiptech.tipqaservices.dto.RIListResponseDTO;
import com.tiptech.tipqaservices.dto.RINonTraceableResultsResponseDTO;
import com.tiptech.tipqaservices.dto.RISetupRequestDTO;
import com.tiptech.tipqaservices.dto.RISetupVersionRequestDTO;
import com.tiptech.tipqaservices.dto.RITraceableResultsResponseDTO;
import com.tiptech.tipqaservices.service.ReceivingInspectionService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;

@RestController(value = "ReceivingInspectionController")
public class ReceivingInspectionController {

    final static Logger logger = LogManager.getLogger(ReceivingInspectionController.class);

    @Autowired
    private ReceivingInspectionService receivingInspectionService;

    @RequestMapping(value = "ri/queryRIList", method = RequestMethod.PUT)
    public RIListResponseDTO queryRiList(@RequestBody QueryRequestDTO req) {
        RIListResponseDTO response = null;
        try {
            if(true || (req != null && req.validate())) {
                response = receivingInspectionService.queryRiList(req);
            }
        } catch (Throwable e) {
            response = new RIListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/getRiIdentRecord", method = RequestMethod.PUT)
    public RIIdentificationRecordDTO getRiIdentificationRecord(@RequestBody RIIdentificationRequestDTO req) {
        RIIdentificationRecordDTO response = null;
        try {
            if(true || (req != null && req.validate())) {
                response = receivingInspectionService.getRiIdentificationRecord(req);
            }
        } catch (Throwable e) {
            response = new RIIdentificationRecordDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/getRiCriteriaList", method = RequestMethod.PUT)
    public RICriteriaListResponseDTO getRiCriteriaList(@RequestBody RICriteriaRequestDTO req) { // QueryRequestDTO should be replaced with original request dto !!!!
        RICriteriaListResponseDTO response = null;
        try {
            if(true || (req != null && req.validate())) {
                response = receivingInspectionService.getRiCriteriaList(req);
            }
        } catch (Throwable e) {
            response = new RICriteriaListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }
    
    @RequestMapping(value = "ri/saveRiCriteriaList", method = RequestMethod.PUT)
    public RICriteriaListResponseDTO getRiCriteriaList(@RequestBody RICriteriaListSaveRequestDTO req) {
        RICriteriaListResponseDTO response = null;
        try {
            if(true || (req != null && req.validate())) {
                response = null;
            }
        } catch (Throwable e) {
            response = new RICriteriaListResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/Ri/getRiTraceableResult", method = RequestMethod.PUT)
    public RITraceableResultsResponseDTO getRiTraceableResult(@RequestBody QueryRequestDTO req) { // QueryRequestDTO should be replaced with original request dto !!!!
        RITraceableResultsResponseDTO response = null;
        try {
            if(true || (req != null && req.validate())) {
                response = null;
            }
        } catch (Exception e) {
            response = new RITraceableResultsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/Ri/getRiNonTraceableResult", method = RequestMethod.PUT)
    public RINonTraceableResultsResponseDTO getRiNonTraceableResult(@RequestBody QueryRequestDTO req) { // QueryRequestDTO should be replaced with original request dto !!!!
        RINonTraceableResultsResponseDTO response = null;
        try {
            if(true || (req != null && req.validate())) {
                response = null;
            }
        } catch (Exception e) {
            response = new RINonTraceableResultsResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/updateRiIdentRecord", method = RequestMethod.PUT)
    public RIIdentificationRecordDTO updateRiIdentificationRecord(@RequestBody RIIdentificationRecordDTO req) {
        RIIdentificationRecordDTO response = null;
        try {
            if(req != null) {
                response = receivingInspectionService.updateRiIdentificationRecord(req);
            }
        } catch (Throwable e) {
            response = new RIIdentificationRecordDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/getRiSetup", method = RequestMethod.PUT)
    public RiSetupResponseDTO getRiSetup(@RequestBody BusinessUnitOnlyRequestDTO req) {
        RiSetupResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = receivingInspectionService.getRiSetup(req);
            }
        } catch (Throwable e) {
            response = new RiSetupResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/getRiSetupVersion", method = RequestMethod.PUT)
    public RiSetupResponseDTO getRiSetupVersion(@RequestBody RISetupVersionRequestDTO req) {
        RiSetupResponseDTO response = null;
        try {
            if(req != null && req.validate()) {
                response = receivingInspectionService.getRiSetupVersion(req);
            }
        } catch (Throwable e) {
            response = new RiSetupResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "ri/saveRiSetup", method = RequestMethod.PUT)
    public RiSetupResponseDTO saveRiSetup(@RequestBody RISetupRequestDTO req) {
        RiSetupResponseDTO response = null;
        try {
            if(req != null) {
                response = receivingInspectionService.saveRiSetup(req);
            }
        } catch (Throwable e) {
            response = new RiSetupResponseDTO();
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

}
