package com.tiptech.api.receivinginspection;

import com.tiptech.api.nonconformance.NonconformanceController;
import com.tiptech.tipqadatamodel.dto.GetRiClauseToCommonCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetRiCommodityToCommonCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.GetRiCommodityToCommonCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.GetRiPartGrpToCommonCritListResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiClauseToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiCommodityToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiPartGrpToCritSaveOrUpdateRequestDTO;
import com.tiptech.tipqadatamodel.dto.RiSetupResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.BusinessUnitOnlyRequestDTO;
import com.tiptech.tipqaservices.dto.RiCommonCritListResponseDTO;
import com.tiptech.tipqaservices.dto.RiCommonCritQueryRequestDTO;
import com.tiptech.tipqaservices.dto.RiSpecCritListResponseDTO;
import com.tiptech.tipqaservices.dto.RiSpecCritQueryRequestDTO;
import com.tiptech.tipqaservices.dto.SaveDeleteRiCommonCritRequestDTO;
import com.tiptech.tipqaservices.dto.SaveDeleteRiSpecCritRequestDTO;
import com.tiptech.tipqaservices.service.ReceivingInspectionCodeMaintenanceService;
import com.tiptech.tipqaservices.service.ReceivingInspectionService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

@RestController(value = "ReceivingInspectionCodeMaintenanceControllerAPI")
public class ReceivingInspectionCodeMaintenanceController {
    final static Logger logger = LogManager.getLogger(NonconformanceController.class);

    @Autowired
    private ReceivingInspectionCodeMaintenanceService riCodeMaintenanceService;
    @Autowired
    private ReceivingInspectionService receivingInspectionService;
    @Autowired
    private ObjectMapper objectMapper;

    @RequestMapping(value = "/api/ri/saveDeleteRiSpecificCriteria", method = RequestMethod.PUT)
    public @ResponseBody
    SaveDeleteRiSpecCritRequestDTO saveUpdateDeleteRiSpecificCriteria(@RequestBody Map<String, Object> rawRequest) throws Throwable{
        SaveDeleteRiSpecCritRequestDTO response = null;
        SaveDeleteRiSpecCritRequestDTO request = objectMapper.convertValue(rawRequest, SaveDeleteRiSpecCritRequestDTO.class);
        Object rawCritRecord = rawRequest == null ? null : rawRequest.get("critRecord");
        if (rawCritRecord instanceof Map) {
            request.setCritRecordPresentFields(new HashSet<String>(((Map<String, Object>) rawCritRecord).keySet()));
        }
        try {
            if(request.validate()){
                request.setIsFromApi(true);
                response = riCodeMaintenanceService.saveUpdateDeleteRiSpecCriteria(request, false);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SaveDeleteRiSpecCritRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/api/ri/specificCriteriaQuery", method = RequestMethod.PUT)
    public @ResponseBody
    RiSpecCritListResponseDTO getRiSpecCriteriaQueryResult(@RequestBody RiSpecCritQueryRequestDTO aRequest) {
        RiSpecCritListResponseDTO response = null;
        try {
            if (aRequest != null && aRequest.validate()) {
                response = riCodeMaintenanceService.getRiSpecificCriteriaQueryResultByRequest(aRequest);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new RiSpecCritListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/api/ri/saveDeleteRiCommonCriteria", method = RequestMethod.PUT)
    public @ResponseBody
    SaveDeleteRiCommonCritRequestDTO saveDeleteRiCommonCriteria(@RequestBody Map<String, Object> rawRequest)throws Throwable{
        SaveDeleteRiCommonCritRequestDTO response = null;
        SaveDeleteRiCommonCritRequestDTO request = objectMapper.convertValue(rawRequest, SaveDeleteRiCommonCritRequestDTO.class);
        Object rawCritRecord = rawRequest == null ? null : rawRequest.get("critRecord");
        if (rawCritRecord instanceof Map) {
            request.setCritRecordPresentFields(new HashSet<String>(((Map<String, Object>) rawCritRecord).keySet()));
        }
        try {
            if(request.validate()){
                request.setIsFromApi(true);
                response = riCodeMaintenanceService.saveDeleteRiCommonCriteria(request);
            }
        } catch (Exception e) {
            logger.error("Exception Occured : " + e.getMessage(), e);
            response = new SaveDeleteRiCommonCritRequestDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "api/ri/getRiCommodityToCommonCritRelList", method = RequestMethod.PUT)
    public @ResponseBody GetRiCommodityToCommonCritListResponseDTO getRiCommodityToCommonCritRelList(@RequestBody GetRiCommodityToCommonCritListRequestDTO request) {
        GetRiCommodityToCommonCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = riCodeMaintenanceService.getRiCommodityToCommonCritRelList(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetRiCommodityToCommonCritListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);

        }
        return response;
    }




    @RequestMapping(value = "/api/ri/getRiSetup", method = RequestMethod.PUT)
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

    @RequestMapping(value = "/api/ri/riClauseToCommonCritSaveOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody
    GetRiClauseToCommonCritListResponseDTO riClauseToCommonCritSaveOrUpdate(@RequestBody RiClauseToCritSaveOrUpdateRequestDTO request) {
        GetRiClauseToCommonCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = riCodeMaintenanceService.riClauseToCommonCritSaveOrUpdate(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetRiClauseToCommonCritListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/api/ri/riCommodityToCommonCritSaveOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody
    GetRiCommodityToCommonCritListResponseDTO riCommodityToCommonCritSaveOrUpdate(@RequestBody Map<String, Object> rawRequest) {
        GetRiCommodityToCommonCritListResponseDTO response = null;
        RiCommodityToCritSaveOrUpdateRequestDTO request = objectMapper.convertValue(rawRequest, RiCommodityToCritSaveOrUpdateRequestDTO.class);
        Object rawList = rawRequest == null ? null : rawRequest.get("riCommodityToCommList");
        if (rawList instanceof List) {
            List<Set<String>> perItemFields = new ArrayList<Set<String>>();
            for (Object item : (List<Object>) rawList) {
                if (item instanceof Map) {
                    perItemFields.add(new HashSet<String>(((Map<String, Object>) item).keySet()));
                } else {
                    perItemFields.add(null);
                }
            }
            request.setRiCommodityToCommListPresentFields(perItemFields);
        }
        try {
            if (request != null && request.validate()) {
                response = riCodeMaintenanceService.riCommodityToCommonCritSaveOrUpdate(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetRiCommodityToCommonCritListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/api/ri/riPartGrpToCommonCritSaveOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody
    GetRiPartGrpToCommonCritListResponseDTO riPartGrpToCommonCritSaveOrUpdate(@RequestBody RiPartGrpToCritSaveOrUpdateRequestDTO request) {
        GetRiPartGrpToCommonCritListResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                response = riCodeMaintenanceService.riPartGrpToCommonCritSaveOrUpdate(request);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new GetRiPartGrpToCommonCritListResponseDTO();
            response.setMessage("Service failed due to unexpected exception : \n"+ e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

}
