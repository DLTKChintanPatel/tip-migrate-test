//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.NonconformanceListRequestDTO;
import com.tiptech.tipqaweb.dto.NonconformanceListResponseDTO;
import com.tiptech.tipqaweb.service.NonconformanceListService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class NonconformanceListController {
    
    @Autowired
    private NonconformanceListService nonconformanceListService;
    
    @RequestMapping(value = "/getNonconformanceList", method = RequestMethod.PUT)
    public NonconformanceListResponseDTO getNonconformanceList(@RequestBody NonconformanceListRequestDTO request) throws Exception{
        NonconformanceListResponseDTO response = nonconformanceListService.getNonconformanceList(request);
        return response;
    }   
}
