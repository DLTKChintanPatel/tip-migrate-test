package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import com.tiptech.tipqaweb.dto.MemoRequestDTO;
import com.tiptech.tipqaweb.dto.MemoResponseDTO;
import com.tiptech.tipqaweb.service.MemoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MemoController {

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
            // TODO: ADD logging here.
            // TODO: return error message to user.
        }
        return resp;
    }
    
    @RequestMapping(value = "/getMemoHistText", method = RequestMethod.PUT)
    public @ResponseBody MemoResponseDTO getMemoHistText(@RequestBody MemoRequestDTO request) throws Exception{
        MemoResponseDTO response = memoService.getMemoHistText(request);
        return response;
    }
}
