// LINT_TAG D2FC25DE93A75185273E32993EDFF34E7C2E8C14C65F66C9A48A8719AD69B80B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.DmProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.DmProcessReportExtDAO;
import com.tiptech.tipqadatamodel.domain.DmProcessReport;
import com.tiptech.tipqadatamodel.domain.DmProcessReportExt;
import com.tiptech.tipqadatamodel.dto.DmProcessReportRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import com.tiptech.tipqaservices.dto.BusinessUnitOnlyRequestDTO;
import com.tiptech.tipqaservices.dto.DmProcessReportResponseDTO;
import com.tiptech.tipqaservices.dto.ResultDTO;
import com.tiptech.tipqaservices.dto.StringListResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 *
 * @author CSD5596
 */
@Service(value = "DmProcessReportService")
@Scope("singleton")
public class DmProcessReportService {

    final static Logger logger = LogManager.getLogger(DmProcessReportService.class);

    @Autowired
    private DmProcessReportDAO dmProcessReportDAO;

    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private DmProcessReportExtDAO dmProcessReportExtDAO;
    
    @Autowired
    private MemoService memoService;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private DateUtils dateUtils;

    public DmProcessReportResponseDTO saveOrUpdateDmProcessReport(DmProcessReportRequestDTO req) throws Exception, Throwable {
        DmProcessReportResponseDTO response = new DmProcessReportResponseDTO();

        String success = "";

        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        List<DmProcessReport> dmProcessReportList = dmProcessReportDAO.getDmProcessReportList(businessUnits, req.getRptHeader());

        if (!dmProcessReportList.isEmpty() && req.getDmProcessReportPk() == 0) {
            response.setMessage("DUPLICATE_HEADER_PAGE");
        } else {
            DmProcessReport dmProcessReport = new DmProcessReport();
            
            PropertyHelper.copyProperties(req, dmProcessReport);
           
            if(req.isPageHeaderTextUpdated()) {
                dmProcessReport.setPageHeaderMtsn(memoService.saveMemo("DM", req.getBusinessUnit(), req.getPageHeaderText(), dmProcessReport.getPageHeaderMtsn()));
            }
            
            if(req.isPageFooterTextUpdated()) {
                dmProcessReport.setPageFooterMtsn(memoService.saveMemo("DM", req.getBusinessUnit(), req.getPageFooterText(), dmProcessReport.getPageFooterMtsn()));
            }
            
            dmProcessReport = dmProcessReportDAO.saveDmProcessReport(dmProcessReport);
            response.setDmProcessReport(dmProcessReport);
            
            DmProcessReportExt ext = new DmProcessReportExt();
            ext.setDateRevised(dateUtils.getCurrentUTCDate());
            ext.setRevisedBy(userInfo.getLoginId());
            ext.setRptHeader(dmProcessReport.getRptHeader());
            ext.setBusinessUnit(dmProcessReport.getBusinessUnit());
            dmProcessReportExtDAO.saveDmProcessReportExt(ext);
            
            success = req.getDmProcessReportPk() != 0 ? "RECORD_UPDATE" : "RECORD_SAVE";
            response.setMessage(success);
            response.getDmProcessReport().setRevisedBy(ext.getRevisedBy());
            response.getDmProcessReport().setDateRevised(ext.getDateRevised());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return response;
    }

    public ResultDTO deleteDmProcessReport(DmProcessReport req) throws Exception {
        ResultDTO response = new ResultDTO();
        boolean isDeleted = false;
        isDeleted = dmProcessReportDAO.deleteDmProcessReport(req);
        
        DmProcessReportExt ext = new DmProcessReportExt(req.getRptHeader(), 
                req.getBusinessUnit(), dateUtils.getCurrentUTCDate(), userInfo.getLoginId());
        isDeleted = dmProcessReportExtDAO.deleteDmProcessReportExt(ext);
        
        if (isDeleted) {
            response.setSuccess(isDeleted);
            response.setMessage("RECORD_DELETED");
            response.setMessageType(EnumTypes.MESSAGE_TYPE.INFO);
        }
        return response;
    }

    public List<DmProcessReport> getDmProcessReportList(DmProcessReportRequestDTO req) {
        List<String> buList;

        if("F".equals(userInfo.getConsolidatedSecurityGroup().getAllowQueryLbuCodeMaint())) {
            buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        } else{
            buList = businessUnitService.getChildParentBusinessUnitList(req.getBusinessUnit());
        }

        List<DmProcessReport> result = dmProcessReportDAO.getDmProcessReportList(buList);

        return result;
    }
    
    public StringListResponseDTO getDmProcessHeaderList(BusinessUnitOnlyRequestDTO req) {
        StringListResponseDTO response = new StringListResponseDTO();

        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());

        List<String> result = dmProcessReportDAO.getDmProcessReportHeaderList(buList);
        result.add(0, "");

        response.setList(result);

        return response;
    }

}
