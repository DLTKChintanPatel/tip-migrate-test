// LINT_TAG 7A4F6307B54F909C24D0AFF1DE0F8466A71408189CE4C2D3B30E12C2AF48948
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaRequestDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityCodeToCommonCriteriaResponseListDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritListRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritRequestDTO;
import com.tiptech.tipqadatamodel.dto.IpCommodityToCommonCritResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaListResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupToCommonCriteriaResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.CommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.CommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupRequestDTO;
import com.tiptech.tipqaservices.dto.SingleCommonCriteriaLookupResponseDTO;
import com.tiptech.tipqaservices.service.CriteriaService;
import com.tiptech.tipqaservices.service.PartGroupService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "CriteriaController")
public class CriteriaController {

    final static Logger logger = LogManager.getLogger(CriteriaController.class);

    @Autowired
    private CriteriaService criteriaService;
    
    @Autowired
    private PartGroupService partGroupService;

    @RequestMapping(value = "/commonCriteriaLookup", method = RequestMethod.PUT)
    public CommonCriteriaLookupResponseDTO commonCriteriaLookup(@RequestBody CommonCriteriaLookupRequestDTO request) {
        CommonCriteriaLookupResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                //CommonCriteriaLookupResponseDTO response = criteriaService.lookupCommonCriteria(request);
                response = criteriaService.lookupCommonCriteria(request);
            }
        } catch (Exception e) {
            //System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            //CommonCriteriaLookupResponseDTO response = new CommonCriteriaLookupResponseDTO();
            response = new CommonCriteriaLookupResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }

    @RequestMapping(value = "/singleCommonCriteriaLookup", method = RequestMethod.PUT)
    public SingleCommonCriteriaLookupResponseDTO singleCommonCriteriaLookup(@RequestBody SingleCommonCriteriaLookupRequestDTO request) {
        SingleCommonCriteriaLookupResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                //SingleCommonCriteriaLookupResponseDTO response = criteriaService.lookupSingleCommonCriteria(request);
                response = criteriaService.lookupSingleCommonCriteria(request);
            }
        } catch (Exception e) {
            //System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            //SingleCommonCriteriaLookupResponseDTO response = new SingleCommonCriteriaLookupResponseDTO();
            response = new SingleCommonCriteriaLookupResponseDTO();
            response.setMessage(e.getMessage());
            return response;
        }
        return response;
    }
    
    @RequestMapping(value = "/getPartGroupToCommonCriteriaList", method = RequestMethod.PUT)
    public PartGroupToCommonCriteriaListResponseDTO getPartGroupToCommonCriteriaList(@RequestBody PartGroupToCommonCriteriaRequestDTO request){
        PartGroupToCommonCriteriaListResponseDTO response = null;
        try {
            response = partGroupService.getPartGroupToCommonCriteriaList(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PartGroupToCommonCriteriaListResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "/getPartGroupToCommonCriteria", method = RequestMethod.PUT)
    public PartGroupToCommonCriteriaResponseDTO getPartGroupToCommonCriteria(@RequestBody PartGroupToCommonCriteriaRequestDTO request){
        PartGroupToCommonCriteriaResponseDTO response = null;
        try {
            response = partGroupService.getPartGroupToCommonCriteria(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new PartGroupToCommonCriteriaResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    //savePartGroupToCommonCriteria
    @RequestMapping(value = "/createOrUpdatePartGroupToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO createOrUpdatePartGroupToCommonCrit(@RequestBody PartGroupToCommonCriteriaRequestDTO request){
        BaseDTO response = null;
        try {
            response = partGroupService.createOrUpdatePartGroupToCommonCriteria(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "/insertMultiplePartGroupToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO deletePartGroupCodeToCommonCriteriaList(@RequestBody PartGroupToCommonCriteriaListRequestDTO request){
        BaseDTO response = null;
        try{
            response = partGroupService.createOrUpdateMultiplePgToCommonCriteria(request);            
        }catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/deletePartGroupToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO deletePartGroupCodeToCommonCriteriaList(@RequestBody PartGroupToCommonCriteriaRequestDTO request){
        BaseDTO response = null;
        try {
            response = partGroupService.deletePartGroupToCommonCriteria( request );
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "/getIpCommodityToCommonCriteriaList", method = RequestMethod.PUT)
    public IpCommodityCodeToCommonCriteriaResponseListDTO getIpCommodityToCommonCriteriaList(@RequestBody IpCommodityToCommonCritRequestDTO request){
        IpCommodityCodeToCommonCriteriaResponseListDTO response = null;
        try {
            response = criteriaService.getIpCommodityToCommonCritList(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new IpCommodityCodeToCommonCriteriaResponseListDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "/getIpCommodityToCommonCriteria", method = RequestMethod.PUT)
    public IpCommodityToCommonCritResponseDTO getIpCommodityToCommonCriteria(@RequestBody IpCommodityToCommonCritRequestDTO request){
        IpCommodityToCommonCritResponseDTO response = null;
        try {
            response = criteriaService.getIpCommodityToCommonCriteria(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new IpCommodityToCommonCritResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    //saveIpCommodityToCommonCriteria
    @RequestMapping(value = "/createOrUpdateIpCommodityToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO createOrUpdateIpCommodityToCommonCrit(@RequestBody IpCommodityToCommonCritRequestDTO request){
        BaseDTO response = null;
        try {
            response = criteriaService.createOrUpdateIpCommodityToCommonCriteria(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
    
    @RequestMapping(value = "/insertMultipleIpCommodityToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO insertMultipleIpCommodityToCommonCriteria(@RequestBody IpCommodityToCommonCritListRequestDTO request){
        BaseDTO response = null;
        try{
            response = criteriaService.createOrUpdateMultipleIpCommToCommonCriteria(request);            
        }catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    
    @RequestMapping(value = "/deleteIpCommodityToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO deleteIpCommodityToCommonCrit(@RequestBody IpCommodityToCommonCritRequestDTO request){
        BaseDTO response = null;
        try {
            response = criteriaService.deleteIpCommodityToCommonCriteria(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
}
