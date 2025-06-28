package com.tiptech.api.sfe;

import com.tiptech.tipqadatamodel.dto.SFEClockAPIRequestDTO;
import com.tiptech.tipqaservices.dto.SFEClockAPIResponseDTO;
import com.tiptech.tipqaservices.service.ShopFloorService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "ShopFloorControllerAPI")
public class ShopFloorController {

    final static Logger logger = LogManager.getLogger(ShopFloorController.class);

    @Autowired
    private ShopFloorService shopFloorService;

    @RequestMapping(value = "/api/sfe/getClockData", method = RequestMethod.PUT)
    public @ResponseBody
    SFEClockAPIResponseDTO workOrder(@RequestBody SFEClockAPIRequestDTO req) {
        SFEClockAPIResponseDTO resp = new SFEClockAPIResponseDTO();
        try {
            resp = shopFloorService.getViewTimeForAPI(req);
        } catch (Exception e) {
            resp = new SFEClockAPIResponseDTO();
            logger.error(e.getMessage(), e);
            resp.setMessage(e.getMessage());
        }
        return resp;
    }

}
