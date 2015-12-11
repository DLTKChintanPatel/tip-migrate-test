package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import com.tiptech.tipqaweb.dto.MemoRequestDTO;
import com.tiptech.tipqaweb.dto.MemoResponseDTO;
import com.tiptech.tipqaweb.service.MemoService;
import org.apache.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MemoController {

    final static Logger logger = Logger.getLogger(MemoController.class);
    
    @Autowired
    private MemoService memoService;

    public MemoController() {
    }

    @RequestMapping(value = "/memo", method = RequestMethod.GET)
    public @ResponseBody MemoResponseDTO receivingCorrectiveAction(@RequestBody MemoRequestDTO req) {
        MemoResponseDTO resp = null;
        try {
            resp = memoService.getMemoText(req, req.getBusinessUnit());
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            MemoResponseDTO response = new MemoResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
        return resp;
    }
    
    @RequestMapping(value = "/getMemoHistText", method = RequestMethod.PUT)
    public @ResponseBody MemoResponseDTO getMemoHistText(@RequestBody MemoRequestDTO request){
        try {
            MemoResponseDTO response = memoService.getMemoHistText(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage());
            MemoResponseDTO response = new MemoResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
