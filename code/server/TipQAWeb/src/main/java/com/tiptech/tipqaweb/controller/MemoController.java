// LINT_TAG 5E6DB0D2DD1C8F64EF6F1A448F4F049DE094944265C68A9F5FC0CA300AC4A5C0
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.MemoRequestDTO;
import com.tiptech.tipqaservices.dto.MemoResponseDTO;
import com.tiptech.tipqaservices.service.MemoService;
import com.tiptech.tipqadatamodel.aspect.Loggable;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "MemoController")
public class MemoController {

    final static Logger logger = LogManager.getLogger(MemoController.class);
    
    @Autowired
    private MemoService memoService;

    public MemoController() {
    }

    @RequestMapping(value = "/memo", method = RequestMethod.PUT)
    public @ResponseBody MemoResponseDTO getMemo(@RequestBody MemoRequestDTO req) {
        MemoResponseDTO resp = null;
        try {
            if (req != null && req.validate()) {
                resp = memoService.getMemoText(req, req.getBusinessUnit());
            }
        } catch (Exception e) {
            //System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            resp = new MemoResponseDTO();
            resp.setMessage(e.getMessage());
        }
        return resp;
    }
    
    @RequestMapping(value = "/memoAudit", method = RequestMethod.PUT)
    public @ResponseBody MemoResponseDTO getMemoAudit(@RequestBody MemoRequestDTO req) {
        MemoResponseDTO resp = null;
        try {
            if (req != null && req.validate()) {
                resp = memoService.getMemoTextAudit(req, req.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            resp = new MemoResponseDTO();
            resp.setMessage(e.getMessage());
        }
        return resp;
    }
    @Loggable
    @RequestMapping(value = "/getMemoText", method = RequestMethod.PUT)
    public @ResponseBody MemoResponseDTO getMemoText(@RequestBody MemoRequestDTO req) {
        MemoResponseDTO resp = null;
        try {
            if (req != null && req.validate()) {
                resp = memoService.getMemoText(req, req.getBusinessUnit(), false);
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            resp = new MemoResponseDTO();
            resp.setMessage(e.getMessage());
        }
        return resp;
    }
    
    @RequestMapping(value = "/getMemoHist", method = RequestMethod.PUT)
    public @ResponseBody MemoResponseDTO getMemoHist(@RequestBody MemoRequestDTO req) {
        MemoResponseDTO resp = null;
        try {
            if (req != null && req.validate()) {
                resp = memoService.getMemoHist(req, req.getBusinessUnit());
            }
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            resp = new MemoResponseDTO();
            resp.setMessage(e.getMessage());
        }
        return resp;
    }

    @RequestMapping(value = "/getMemoHistText", method = RequestMethod.PUT)
    public @ResponseBody MemoResponseDTO getMemoHistText(@RequestBody MemoRequestDTO request) {
        MemoResponseDTO response = null;
        try {
            if (request != null && request.validate()) {
                //MemoResponseDTO response = memoService.getMemoHistText(request);
                //return response;
                response = memoService.getMemoHistText(request);
            }
        } catch (Exception e) {
            System.out.println(request.toString());
            logger.error(e.getMessage(), e);
            //MemoResponseDTO response = new MemoResponseDTO();
            response = new MemoResponseDTO();
            response.setMessage(e.getMessage());
            //return response;
        }
        return response;
    }
}
