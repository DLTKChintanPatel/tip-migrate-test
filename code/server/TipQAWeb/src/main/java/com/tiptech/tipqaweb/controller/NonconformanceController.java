/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.NcType;
import com.tiptech.tipqadatamodel.dto.PortalNonconformanceResponseDTO;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqaweb.dto.DefectCodeResponseDTO;
import com.tiptech.tipqaweb.dto.DefectLocationResponseDTO;
import com.tiptech.tipqaweb.dto.NcTypeRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformanceDTO;
import com.tiptech.tipqaweb.dto.NonconformanceGetRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformanceLinkedCreateRequestDTO;
import com.tiptech.tipqaweb.dto.RecordLockingResponseDTO;
import com.tiptech.tipqaweb.dto.SimpleCodeRequestDTO;
import com.tiptech.tipqaweb.service.AgingService;
import com.tiptech.tipqaweb.service.NonconformanceService;
import com.tiptech.tipqaweb.service.RecordLockingService;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.List;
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
 * @author lgh
 */

@Controller
public class NonconformanceController {
    
    final static Logger logger = LogManager.getLogger(NonconformanceController.class);
    
    @Autowired
    private NonconformanceService nonconformanceService;
    
    @Autowired
    private RecordLockingService recordLockingService;
    
    @Autowired
    private AgingService agingService;
    
    @RequestMapping(value = "/Nonconformances/Aging", method = RequestMethod.PUT)
    public @ResponseBody long aging() {
        try {
            Calendar cal = Calendar.getInstance();

            Date anActionDate = cal.getTime();
            cal.add(Calendar.MINUTE, -10);

            Date aPrevActionDate = cal.getTime();

            String businessUnit = "DEM";
            
            return agingService.calcAgingDelay(aPrevActionDate, anActionDate, businessUnit);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);

            return -1;
        }        
    }
    
    
    @RequestMapping(value = "/Nonconformances/CreateFromLinked", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO createNonconformanceFromLinked(@RequestBody NonconformanceLinkedCreateRequestDTO aRequest) {
        try {
            return nonconformanceService.createNcFromOtherModule(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceDTO response = new NonconformanceDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/Create", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO createNonconformance(@RequestBody NonconformanceDTO aRequest) {
        try {
            return nonconformanceService.createNonconformance(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceDTO response = new NonconformanceDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/Update", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO updateNonconformance(@RequestBody NonconformanceDTO aRequest) {
        try {
            return nonconformanceService.updateNonconformance(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceDTO response = new NonconformanceDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/Get", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO getNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
        try {
            return nonconformanceService.getNonconformance(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceDTO response = new NonconformanceDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/Lock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO lockNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
        try {
                return recordLockingService.lockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/Unlock", method = RequestMethod.PUT)
    public @ResponseBody RecordLockingResponseDTO unlockNonconformance(@RequestBody NonconformanceGetRequestDTO aRequest) {
        try {
                return recordLockingService.unLockRecord(aRequest.getNcsn(), "NC", aRequest.getLoginId(), aRequest.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            RecordLockingResponseDTO response = new RecordLockingResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }        
    }

    @RequestMapping(value = "/Nonconformances/ProcessToNextStatus", method = RequestMethod.PUT)
    public @ResponseBody NonconformanceDTO processToNextStatus(@RequestBody NonconformanceDTO aRequest) {
        try {
            return nonconformanceService.processToNextStatus(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            NonconformanceDTO response = new NonconformanceDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/getNcType", method = RequestMethod.PUT)
    public @ResponseBody NcType getNcType(@RequestBody NcTypeRequestDTO aRequest) {
        try {
                return nonconformanceService.getNcType(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            //NcType response = new NcType();
            //response.setMessage("Service failed due to unexpected exception.");
            return null;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/DefectCodes", method = RequestMethod.PUT)
    public @ResponseBody List<DefectCodeResponseDTO> getDefectCodes(@RequestBody SimpleCodeRequestDTO aRequest) {
        try {
                return nonconformanceService.getNcDefectCodes(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<DefectCodeResponseDTO> response = new ArrayList();
            response.add(new DefectCodeResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return null;
        }        
    }
    
    @RequestMapping(value = "/Nonconformances/DefectLocations", method = RequestMethod.PUT)
    public @ResponseBody List<DefectLocationResponseDTO> getDefectLocations(@RequestBody SimpleCodeRequestDTO aRequest) {
        try {
                return nonconformanceService.getNcDefectLocations(aRequest);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<DefectLocationResponseDTO> response = new ArrayList();
            response.add(new DefectLocationResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return null;
        }        
    }
    
    @RequestMapping(value = "/PortalNonconformances", method = RequestMethod.PUT)
    public @ResponseBody List<PortalNonconformanceResponseDTO> getPortalNonconformances(@RequestBody PortalRequestDTO req){
        try {
            return nonconformanceService.getPortalNonconformances(req);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            List<PortalNonconformanceResponseDTO> response = new ArrayList();
            response.add(new PortalNonconformanceResponseDTO());
            response.get(0).setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
}
