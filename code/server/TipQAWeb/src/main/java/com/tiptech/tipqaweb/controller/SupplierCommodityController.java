package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.SupplierPortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommodityResponseDTO;
import com.tiptech.tipqaweb.service.SupplierCommodityService;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 *
 * @author Rich Werning
 */

@Controller
public class SupplierCommodityController {
    @Autowired
    SupplierCommodityService supplierCommodityService;
    
    @RequestMapping(value = "/SupplierCommodityStatus", method = RequestMethod.PUT)
    public @ResponseBody List<SupplierCommodityResponseDTO> getSupplierCommodity(@RequestBody SupplierPortalRequestDTO req) throws Exception{
        return supplierCommodityService.getSupplierCommodityStatus(req);
    }
}
