// LINT_TAG 2102E035E0F547948FE57C50D249998B611A4EA9A9C1F4313FFD16295916D981
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DmProcessReportDAO;
import com.tiptech.tipqadatamodel.domain.DmProcessReport;
import com.tiptech.tipqadatamodel.dto.DmProcessReportRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.DmProcessReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

/**
 *
 * @author CSD5596
 */
@Service(value = "DmProcessReportService")
@Scope("singleton")
public class DmProcessReportService {

    final static Logger logger = LogManager.getLogger(DmProcessReportService.class);

    @Autowired
    private DmProcessReportDAO dmProcessReportAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    public DmProcessReportResponseDTO saveOrUpdateDmProcessReport(DmProcessReportRequestDTO req) throws Exception, Throwable {
        DmProcessReportResponseDTO response = new DmProcessReportResponseDTO();

        String success = "";
        DmProcessReport dmProcessReport1 = null;

        dmProcessReport1 = dmProcessReportAO.getDmProcessReport(req.getBusinessUnit(), req.getRptHeader());

        if (dmProcessReport1 != null && req.getDmProcessReportPk() == 0) {
            response.setMessage("DUPLICATE_HEADER_PAGE");
        } else {
            if (req.getDmProcessReportPk() == 0) {
                DmProcessReport dmProcessReport = new DmProcessReport();
                PropertyHelper.copyProperties(req, dmProcessReport);
                dmProcessReport = dmProcessReportAO.saveDmProcessReport(dmProcessReport);
                response.setDmProcessReport(dmProcessReport);
            } else {
                DmProcessReport dmProcessReport = new DmProcessReport();
                PropertyHelper.copyProperties(dmProcessReport1, dmProcessReport);
                dmProcessReport = dmProcessReportAO.saveDmProcessReport(dmProcessReport);
                response.setDmProcessReport(dmProcessReport);
            }
            success = req.getDmProcessReportPk() != 0 ? "RECORD_UPDATE" : "RECORD_SAVE";
            response.setMessage(success);
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return response;
    }

    public ResultDTO deleteDmProcessReport(DmProcessReport req) throws Exception {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        isDeleted = dmProcessReportAO.deleteDmProcessReport(req);
        if (isDeleted) {
            response.setSuccess(isDeleted);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return response;
    }

    public List<DmProcessReport> getDmProcessReportList(DmProcessReportRequestDTO req) {
        //public KeywordListResponseDTO getGKeyword(KeywordRequestDTO req) {
        // KeywordListResponseDTO response = new KeywordListResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        List<DmProcessReport> result = dmProcessReportAO.getDmProcessReportList(buList);

        return result;
    }

}
