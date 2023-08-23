// LINT_TAG 189262EC64A9AA1228F455F7E96ACA01555CA5B63719C03181B26738ED7CC9BE
package com.tiptech.tipqaweb.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dto.RiResultCSVGenerateRequestDTO;
import com.tiptech.tipqaservices.dto.ReportResponseDTO;
import com.tiptech.tipqaservices.service.RiResultCSVFileGenerateService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpSession;
import java.util.Map;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.dto.MenuItemDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

@RestController(value = "RiResultCSVFileGenerateController")
public class RiResultCSVFileGenerateController {
    final static Logger logger = LogManager.getLogger(RiResultCSVFileGenerateController.class);

    @Autowired
    RiResultCSVFileGenerateService riResultCSVFileGenerateService;

    @Autowired
    private HttpSession httpSession;

    @RequestMapping(value = "/ri/downloadCSV", method = RequestMethod.POST)
    public ResponseEntity<byte[]> csvGenerate(@ModelAttribute("data") byte[] data) {
        ResponseEntity<byte[]> response = null;
        Map<String, MenuItemDTO> menuAccessMap = (Map<String, MenuItemDTO>) httpSession.getAttribute("menuAccessMap");
        String[] menuAccessMapValues = {"RIfrmRIInspect2"};
        try {
            if(StringHelper.doesUserHaveAccessList(EnumTypes.MENU_ACCESS_TYPE.VIEW_ONLY_ACCESS, menuAccessMapValues, menuAccessMap)) {
                String fileName = System.getProperty("user.home") + "/ri.csv";
                ReportResponseDTO attachment = riResultCSVFileGenerateService.generateCSV(fileName, new ObjectMapper().readValue(data, RiResultCSVGenerateRequestDTO.class));
                byte[] contents = attachment.getAttachment();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
                String filename = attachment.getFilename();
                headers.setContentDispositionFormData("attachment", filename);
                headers.add("Access-Control-Expose-Headers", "Content-Disposition");
                headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");
                response = new ResponseEntity<>(contents, headers, HttpStatus.OK);
            }else{
                throw new IllegalStateException("Unauthorized Access");
            }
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
