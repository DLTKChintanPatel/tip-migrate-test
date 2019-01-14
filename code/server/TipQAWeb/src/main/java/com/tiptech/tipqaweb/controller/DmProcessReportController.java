package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqadatamodel.dao.DmProcessReportDAO;
import com.tiptech.tipqadatamodel.domain.DmProcessReport;
import com.tiptech.tipqadatamodel.dto.DmProcessReportRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.DmProcessReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.service.DmProcessReportService;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 *
 * @author csd5596
 */
@RestController(value = "DmProcessReportController")
public class DmProcessReportController {
    
    final static Logger logger = LogManager.getLogger(DmProcessReportController.class);

    @Autowired
    private DmProcessReportService dmProcessReportService;

    @Autowired
    private DmProcessReportDAO dmProcessReportDAO;

    @RequestMapping(value = "/dm/saveOrUpdateDmProcessReport", method = RequestMethod.PUT)
    public DmProcessReportResponseDTO saveOrUpdateDmProcessReport(@RequestBody DmProcessReportRequestDTO request) throws Throwable {
        DmProcessReportResponseDTO  response = new DmProcessReportResponseDTO();
        try {
            response = dmProcessReportService.saveOrUpdateDmProcessReport(request);
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            response = new DmProcessReportResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "dm/deleteDmProcessReport", method = RequestMethod.PUT)
    public ResultDTO deleteDmProcessReport(@RequestBody DmProcessReport req) {
        ResultDTO response = new ResultDTO();

        try {

            if (req != null) {
                response = dmProcessReportService.deleteDmProcessReport(req);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new ResultDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }
        return response;
    }

    @RequestMapping(value = "/dm/getDmProcessReportList", method = RequestMethod.PUT)
    public DmProcessReportResponseDTO getDmProcessReportList(@RequestBody DmProcessReportRequestDTO req) throws Exception {
       DmProcessReportResponseDTO dmProcessReportResponse = new DmProcessReportResponseDTO();
         List<DmProcessReport> dmProcessReportList = new ArrayList<>();
        ResultDTO response = new ResultDTO();
        try {
            if (req != null) {
                dmProcessReportList = dmProcessReportService.getDmProcessReportList(req);
                if(dmProcessReportList==null)
                {
                    dmProcessReportResponse.setMessage("NO RECORDS AVAILABL");
                }
                dmProcessReportResponse.setDmProcessReportList(dmProcessReportList);
            }

        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            dmProcessReportResponse.setMessage(e.getMessage());
        }
        
        return dmProcessReportResponse;
    }
}