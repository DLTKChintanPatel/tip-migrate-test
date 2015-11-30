package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.SupplierPortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartResponseDTO;
import com.tiptech.tipqaweb.service.SupplierPartService;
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
public class SupplierPartController {
    @Autowired
    SupplierPartService supplierPartService;
    
    @RequestMapping(value = "/SupplierPartStatus", method = RequestMethod.PUT)
    public @ResponseBody List<SupplierPartResponseDTO> getSupplierPart(@RequestBody SupplierPortalRequestDTO req) throws Exception{
        return supplierPartService.getSupplierPartStatus(req);
    }
}
