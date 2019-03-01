package com.tiptech.api.traceableconfiguration;

import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.ItemApprovalResponse;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.SnSetupRequestDTO;
import com.tiptech.tipqaservices.dto.SnSetupResponseDTO;
import com.tiptech.tipqaservices.dto.SnUpperLevelListRepsonseDTO;
import com.tiptech.tipqaservices.dto.TcGetRequestDTO;
import com.tiptech.tipqaservices.service.DeviceApprovalService;
import com.tiptech.tipqaservices.service.ItemApprovalService;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.stereotype.Controller;

@Controller(value = "DeviceApprovalController")
public class DeviceApprovalController {
    
    final static Logger logger = LogManager.getLogger(DeviceApprovalController.class);


    @Autowired
    ItemApprovalService itemApprovalService;
    
    @Autowired
    DeviceApprovalService deviceApprovalService;

    public DeviceApprovalController() {
    }

    @RequestMapping(value = "/integration/DeviceApproval", method = RequestMethod.PUT)
    public @ResponseBody List<ItemApprovalResponse> itemApproval(@RequestBody ItemApprovalRequest req) {
        List<ItemApprovalResponse> resp = itemApprovalService.getItemApprovals(req);
        return resp;
    }
    
    @RequestMapping(value = "/deviceApproval/saveSnsetup", method = RequestMethod.PUT)
    public @ResponseBody SnSetupResponseDTO saveDeviceApprovalSetup(@RequestBody SnSetupRequestDTO req) {
        SnSetupResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = deviceApprovalService.saveDeviceApprovalSetup(req);
            }
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error("Exception Occured : " + th.getMessage(), th);
            response = new SnSetupResponseDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    @RequestMapping(value = "/deviceApproval/snUpperLevelHistory", method = RequestMethod.PUT)
    public @ResponseBody SnUpperLevelListRepsonseDTO getUpperLevelHistory(@RequestBody TcGetRequestDTO req) {
        SnUpperLevelListRepsonseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = deviceApprovalService.getSnUpperLevelHistory(req);
            }
        } catch (Throwable th) {
            System.out.println(req.toString());
            logger.error("Exception Occured : " + th.getMessage(), th);
            response = new SnUpperLevelListRepsonseDTO();
            response.setMessage(th.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    
    
}
