//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.FindPersonOrApprGrpRequestDTO;
import com.tiptech.tipqaweb.dto.FindPersonOrApprGrpResponseDTO;
import com.tiptech.tipqaweb.service.FindPersonOrApprGrpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class FindPersonOrApprGrpController {
        
    @Autowired
    FindPersonOrApprGrpService findPersonOrApprGrpService;
    
    @RequestMapping(value = "/findPersonOrApprGrp", method = RequestMethod.PUT)
    public FindPersonOrApprGrpResponseDTO findPersonOrApprGrp(@RequestBody FindPersonOrApprGrpRequestDTO request) throws Exception{
        FindPersonOrApprGrpResponseDTO response = findPersonOrApprGrpService.findPersonOrApprGrp(request);
        return response;
    } 
}