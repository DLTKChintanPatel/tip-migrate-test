// LINT_TAG FF63BA04A0EB07461F15A65026F0D3CFB5E13B1C0B07916DCE882B20F8DC0E64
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

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;

@RestController(value = "CriteriaController")
public class CriteriaController {

    final static Logger logger = LogManager.getLogger(CriteriaController.class);

    @Autowired
    private CriteriaService criteriaService;
    
    @Autowired
    private PartGroupService partGroupService;

    @Autowired
    private HttpSession httpSession;


    @RequestMapping(value = "/commonCriteriaLookup", method = RequestMethod.PUT)
    public CommonCriteriaLookupResponseDTO commonCriteriaLookup(@RequestBody CommonCriteriaLookupRequestDTO request) {
        CommonCriteriaLookupResponseDTO response = null;
        //This end-point is not being called from front-end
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
        //this end-point is not being called from front-end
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpPgrpToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = partGroupService.getPartGroupToCommonCriteriaList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        //this end-point is not being called from front-end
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpPgrpToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = partGroupService.createOrUpdatePartGroupToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }
    
    @RequestMapping(value = "/insertMultiplePartGroupToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO insertMultiplePartGroupToCommonCriteria(@RequestBody PartGroupToCommonCriteriaListRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpPgrpToCrit121"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = partGroupService.createOrUpdateMultiplePgToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        }catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/deletePartGroupToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO deletePartGroupToCommonCriteria(@RequestBody PartGroupToCommonCriteriaRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpPgrpToCrit121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = partGroupService.deletePartGroupToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCommodityToCriteria121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = criteriaService.getIpCommodityToCommonCritList(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCommodityToCriteria121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = criteriaService.getIpCommodityToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new IpCommodityToCommonCritResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/createOrUpdateIpCommodityToCommonCriteria", method = RequestMethod.PUT)
    public BaseDTO createOrUpdateIpCommodityToCommonCrit(@RequestBody IpCommodityToCommonCritRequestDTO request){
        BaseDTO response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCommodityToCriteria121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = criteriaService.createOrUpdateIpCommodityToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCommodityToCriteria121"};
        try{
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = criteriaService.createOrUpdateMultipleIpCommToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpCommodityToCriteria121"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.EDIT_ACCESS, menuAccessMapValues, menuAccessMap)) {
                response = criteriaService.deleteIpCommodityToCommonCriteria(request);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new BaseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        
        return response;
    }
}
