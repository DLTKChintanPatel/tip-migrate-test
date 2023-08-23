// LINT_TAG 51BC2D24C64FDA7C7E2F8FB043F0E96D590932208F305FBC87E9AFE99C8B667F
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.FindFormAssetNumberRequestDTO;
import com.tiptech.tipqaservices.dto.FindFormAssetNumberResponseDTO;
import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateRequestDTO;
import com.tiptech.tipqaservices.dto.ToolNumberEnteredValidateResponseDTO;
import com.tiptech.tipqaservices.service.LookupService;
import com.tiptech.tipqaservices.service.ValidationService;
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
import com.tiptech.tipqadatamodel.util.EnumTypes;
@RestController(value = "ToolController")
public class ToolController {

    final static Logger logger = LogManager.getLogger(ToolController.class);

    @Autowired
    ValidationService validationService;
    
    @Autowired
    LookupService lookupService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/tools/validateToolNumberEntered", method = RequestMethod.PUT)
    public ToolNumberEnteredValidateResponseDTO validateToolNumberEntered(@RequestBody ToolNumberEnteredValidateRequestDTO requestDTO) throws Exception {
        ToolNumberEnteredValidateResponseDTO responseDTO = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"IPfrmIpInspect4", "SNfrmSnTransHist214", "SNfrmSnTestInsp5", "SNfrmSnTestInsp5", "SFEfrmSfeProcess822","GTfrmGTCalibration231",
        "IPfrmIpInspect4","RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (requestDTO != null && requestDTO.validate()) {
                    responseDTO = validationService.validateToolNumberEntered(requestDTO);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new ToolNumberEnteredValidateResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }
    
    @RequestMapping(value = "/tools/validateToolNumberWithStatus", method = RequestMethod.PUT)
    public FindFormAssetNumberResponseDTO validateToolNumberWithStatus(@RequestBody FindFormAssetNumberRequestDTO requestDTO) throws Exception {
        FindFormAssetNumberResponseDTO responseDTO = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"GTfrmCheckOutCustomer233", "GTfrmCheckOutEmp233", "GTfrmCheckOutSupplier233","GTfrmTransferOutEmp233"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                if (requestDTO != null && requestDTO.validate()) {
                    responseDTO = lookupService.validateToolNumber(requestDTO);
                }
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            responseDTO = new FindFormAssetNumberResponseDTO();
            responseDTO.setMessage(e.getMessage());
        }
        return responseDTO;
    }
}
