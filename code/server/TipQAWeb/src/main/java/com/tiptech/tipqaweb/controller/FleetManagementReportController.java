// LINT_TAG 67F3427A8DFEEF5D1B39EB0ACE22ECC723AA04EF9AFD2D192AFC98B89600865D
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dto.MtbfReportingRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.service.FleetManagementReportService;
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
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.ServletContext;

import jakarta.servlet.ServletContext;
import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "FleetManagementReportController")
public class FleetManagementReportController {

    final static Logger logger = LogManager.getLogger(FleetManagementReportController.class);

    @Autowired
    private FleetManagementReportService fleetManagmentReportService;

    @Autowired
    ServletContext context;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "fm/getMtbfReporting", method = RequestMethod.PUT)
    public ResponseEntity<byte[]> getMtbfReporting(@RequestBody MtbfReportingRequestDTO req) {
        ResponseEntity<byte[]> response = null;
        HttpHeaders headers = new HttpHeaders();
        byte[] contents = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"SNfrmMTBFReporting1147"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                ReportResponseDTO reportResponse = fleetManagmentReportService.getMtbfReport(req);
                contents = reportResponse.getAttachment();

                headers.setContentType(MediaType.APPLICATION_PDF);
                String filename = reportResponse.getFilename();
                ContentDisposition contentDisposition = ContentDisposition.builder("inline").filename(filename).build();
                headers.setContentDisposition(contentDisposition);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
        } catch (Exception ex) {
            logger.error(ex.getMessage(), ex);

            headers.setContentDispositionFormData("", "");
            contents = new byte[0];
            response = new ResponseEntity<>(contents, headers, HttpStatus.INTERNAL_SERVER_ERROR);
        }
        return response;
    }
 }
