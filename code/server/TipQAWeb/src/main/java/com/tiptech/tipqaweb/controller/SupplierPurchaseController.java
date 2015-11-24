package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.SupplierPortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPurchaseResponseDTO;
import com.tiptech.tipqaweb.service.SupplierPurchaseService;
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
public class SupplierPurchaseController {
    @Autowired
    SupplierPurchaseService supplierPurchaseService;
    
    @RequestMapping(value = "/SupplierPurchaseOrder", method = RequestMethod.PUT)
    public @ResponseBody List<SupplierPurchaseResponseDTO> getSupplierPurchase(@RequestBody SupplierPortalRequestDTO req) throws Exception{
        return supplierPurchaseService.getSupplierPurchaseOrder(req);
    }
}
