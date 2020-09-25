// LINT_TAG DE414B20C890FD237287993E5BEA68BD0F212BF64455ABE6F51D0D4481EFB5AA
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.aspect.LoggableList;
import com.tiptech.tipqadatamodel.dto.ApqTrackingReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateRequestDTO;
import com.tiptech.tipqaservices.dto.ApqCreateOrUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.ApqListResponseDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.service.AdvProductQualityService;
import org.apache.commons.lang.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.ServletContext;

@RestController(value = "AdvProductQualityController")
public class AdvProductQualityController {

    final static Logger logger = LogManager.getLogger(AdvProductQualityController.class);


    @Autowired
    private AdvProductQualityService advProductQualityService;

    @Autowired
    ServletContext context;

    
    @LoggableList
    @RequestMapping(value = "/apq/queryApqList", method = RequestMethod.PUT)
    public @ResponseBody
    ApqListResponseDTO queryAPQList(@RequestBody QueryRequestDTO req) {
        ApqListResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = advProductQualityService.queryApqList(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ApqListResponseDTO();
            String message = StringUtils.isNotBlank(e.getMessage()) ? e.getMessage() : e.getClass().getName();
            response.setMessage(message);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }
    @RequestMapping(value = "/apq/createOrUpdate", method = RequestMethod.PUT)
    public @ResponseBody
    ApqCreateOrUpdateResponseDTO createOrUpdate(@RequestBody ApqCreateOrUpdateRequestDTO req) {
        ApqCreateOrUpdateResponseDTO response = null;
        try {
            if (req != null && req.validate()) {
                response = advProductQualityService.createOrUpdate(req);
            }
        } catch (Exception e) {
            response = new ApqCreateOrUpdateResponseDTO();
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            response.setMessage(e.getMessage());
        }
        return response;
    }

    @RequestMapping(value = "/apq/getApqTrackingReport", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getApqTrackingReport(@RequestBody ApqTrackingReportRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        try {
            ReportResponseDTO attachment = advProductQualityService.getApqTrackingReport(req);
            byte[] contents = attachment.getAttachment();

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            String filename = attachment.getFilename();
            ContentDisposition contentDisposition = ContentDisposition.builder("inline").filename(filename).build();
            headers.setContentDisposition(contentDisposition);
            headers.add("Access-Control-Expose-Headers", "Content-Disposition");
            headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
            response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentDispositionFormData("", "");
            byte[] contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
 }
