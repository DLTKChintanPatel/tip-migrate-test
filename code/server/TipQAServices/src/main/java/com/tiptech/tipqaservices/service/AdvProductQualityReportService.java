// LINT_TAG 9ACC08E36DD6ADEC8DA0047607FE7C3CF36F4FF3E7EE7F21DA21EC3372214ED8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ApqProcessReportDAO;
import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.dto.ApqProcessReportFullDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportUpdateSaveRequestDTO;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.List;

import static java.util.Objects.isNull;


@Service(value = "AdvProductQualityReportService")
@Scope("singleton")
public class AdvProductQualityReportService {

    @Autowired
    private ApqProcessReportDAO apqProcessReportDAO;

//    @Autowired
//    private MemoService memoService;

    public BaseDTO deleteApqProcessReportRecord(ApqProcessReportDeleteRequestDTO request) throws Exception {
        BaseDTO response = new BaseDTO();
        ApqProcessReport apqProcessReport = apqProcessReportDAO.getApqProcessReportRecordData(request.getApqRptType(),
                request.getBusinessUnit());
        if (!isNull(apqProcessReport)) {
            apqProcessReportDAO.deleteObject(apqProcessReport);
        } else {
            response.setMessage("CA_PROCESS_REPORT_NOT_FOUND");
        }
        return response;
    }

    public ApqProcessReportListResponseDTO getApqProcessReportList(BaseRequestDTO request) {
        ApqProcessReportListResponseDTO response = new ApqProcessReportListResponseDTO();
        List<ApqProcessReportFullDTO> apqProcessReportList = apqProcessReportDAO.getApqProcessReportTypeRecordsList(request.getBusinessUnit());
        response.setApqProcessReportList(apqProcessReportList);
        return response;
    }

    public ApqProcessReportUpdateSaveRequestDTO updateSaveApqProcessReportRecord(
            ApqProcessReportUpdateSaveRequestDTO request) {
        ApqProcessReportUpdateSaveRequestDTO response = new ApqProcessReportUpdateSaveRequestDTO();
        ApqProcessReport apqProcessReportRecord = apqProcessReportDAO.getApqProcessReportRecordData(
                request.getApqProcessReportRecord().getApqRptType(), request.getApqProcessReportRecord().getBusinessUnit());
        ApqProcessReport newApqProcessReportRecord = new ApqProcessReport();
        if (request.isIsNew()) {
            if (!isNull(apqProcessReportRecord)) {
                response.setMessage("DUPLICATE_CA_PROCESS_REPORT");
                return response;
            }
            BeanUtils.copyProperties(request.getApqProcessReportRecord(), newApqProcessReportRecord);
        } else if (!isNull(apqProcessReportRecord)) {
            BeanUtils.copyProperties(apqProcessReportRecord, newApqProcessReportRecord);
        } else {
            response.setMessage("CA_PROCESS_REPORT_NOT_FOUND");
            return response;
        }
        if (request.isIsNew()) {
            newApqProcessReportRecord.setBusinessUnit(request.getApqProcessReportRecord().getBusinessUnit());
        }
//        if (request.getApqProcessReportRecord().isIntroTextUpdated()) {
//            newApqProcessReportRecord.setIntroMtsn(memoService.saveMemo("APQ", newApqProcessReportRecord.getBusinessUnit(),
//                    request.getApqProcessReportRecord().getIntroText(), 0L));
//        }
//        if (request.getApqProcessReportRecord().isCloseTextUpdated()) {
//            newApqProcessReportRecord.setCloseMtsn(memoService.saveMemo("APQ", newApqProcessReportRecord.getBusinessUnit(),
//                    request.getApqProcessReportRecord().getCloseText(), 0L));
//        }
//        if (request.getApqProcessReportRecord().isPageHeaderTextUpdated()) {
//            newApqProcessReportRecord.setPageHeaderMtsn(
//                    memoService.saveMemo("APQ", newApqProcessReportRecord.getBusinessUnit(),
//                            request.getApqProcessReportRecord().getPageHeaderText(), 0L));
//        }
//        if (request.getApqProcessReportRecord().isPageFooterTextUpdated()) {
//            newApqProcessReportRecord.setPageFooterMtsn(
//                    memoService.saveMemo("APQ", newApqProcessReportRecord.getBusinessUnit(),
//                            request.getApqProcessReportRecord().getPageFooterText(), 0L));
//        }
        apqProcessReportDAO.saveOrUpdate(newApqProcessReportRecord);
        apqProcessReportRecord = apqProcessReportDAO.getApqProcessReportRecordData(
                request.getApqProcessReportRecord().getApqRptType(), request.getApqProcessReportRecord().getBusinessUnit());
        ApqProcessReportFullDTO apqResponse = new ApqProcessReportFullDTO();
        BeanUtils.copyProperties(apqProcessReportRecord, apqResponse);
        response.setApqProcessReportRecord(apqResponse);
        return response;
    }
}
