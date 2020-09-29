// LINT_TAG 9A4BA70D860ADDFB3428A96938B6AB9B48996789BB326AB0CF15B11ED097874A
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ApqProcessReportDAO;
import com.tiptech.tipqadatamodel.domain.ApqProcessReport;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.ApqProcessReportUpdateSaveResponseDTO;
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

    @Autowired
    private MemoService memoService;

    public BaseDTO deleteApqProcessReportRecord(ApqProcessReportDeleteRequestDTO request){
        BaseDTO response = new BaseDTO();
        ApqProcessReport apqProcessReport = apqProcessReportDAO.getApqProcessReportRecordData(request.getApqRptType(),
                request.getBusinessUnit());
        if (!isNull(apqProcessReport)) {
            apqProcessReportDAO.deleteObject(apqProcessReport);
        } else {
            response.setMessage("APQ_PROCESS_REPORT_NOT_FOUND");
        }
        return response;
    }

    public ApqProcessReportListResponseDTO getApqProcessReportList(BaseRequestDTO request) {
        ApqProcessReportListResponseDTO response = new ApqProcessReportListResponseDTO();
        List<ApqProcessReport> apqProcessReportList = apqProcessReportDAO.getApqProcessReportTypeRecordsList(request.getBusinessUnit());
        response.setApqProcessReportList(apqProcessReportList);
        return response;
    }

    public ApqProcessReportUpdateSaveResponseDTO updateSaveApqProcessReportRecord(
            ApqProcessReportUpdateSaveRequestDTO request) {
        ApqProcessReportUpdateSaveResponseDTO response = new ApqProcessReportUpdateSaveResponseDTO();
        ApqProcessReport apqProcessReportRecord = apqProcessReportDAO.getApqProcessReportRecordData(
                request.getApqProcessReportRecord().getApqRptType(), request.getApqProcessReportRecord().getBusinessUnit());
        ApqProcessReport newApqProcessReportRecord = new ApqProcessReport();
        if (request.isIsNew()) {
            if (!isNull(apqProcessReportRecord)) {
                response.setMessage("DUPLICATE_APQ_PROCESS_REPORT");
                return response;
            }
        } else if (isNull(apqProcessReportRecord)) {
            response.setMessage("APQ_PROCESS_REPORT_NOT_FOUND");
            return response;
        }

        BeanUtils.copyProperties(request.getApqProcessReportRecord(), newApqProcessReportRecord);
        if (request.getApqProcessReportRecord().isIntroTextUpdated()) {
            newApqProcessReportRecord.setIntroMtsn(memoService.saveMemo("APQ", newApqProcessReportRecord.getBusinessUnit(),
                    request.getApqProcessReportRecord().getIntroText(), newApqProcessReportRecord.getIntroMtsn()));
        }
        if (request.getApqProcessReportRecord().isCloseTextUpdated()) {
            newApqProcessReportRecord.setCloseMtsn(memoService.saveMemo("APQ", newApqProcessReportRecord.getBusinessUnit(),
                    request.getApqProcessReportRecord().getCloseText(), newApqProcessReportRecord.getCloseMtsn()));
        }
        if (request.getApqProcessReportRecord().isPageHeaderTextUpdated()) {
            newApqProcessReportRecord.setPageHeaderMtsn(
                    memoService.saveMemo("APQ", newApqProcessReportRecord.getBusinessUnit(),
                            request.getApqProcessReportRecord().getPageHeaderText(), newApqProcessReportRecord.getPageHeaderMtsn()));
        }
        if (request.getApqProcessReportRecord().isPageFooterTextUpdated()) {
            newApqProcessReportRecord.setPageFooterMtsn(
                    memoService.saveMemo("APQ", newApqProcessReportRecord.getBusinessUnit(),
                            request.getApqProcessReportRecord().getPageFooterText(), newApqProcessReportRecord.getPageFooterMtsn()));
        }
        apqProcessReportDAO.saveOrUpdate(newApqProcessReportRecord);
        apqProcessReportRecord = apqProcessReportDAO.getApqProcessReportRecordData(
                request.getApqProcessReportRecord().getApqRptType(), request.getApqProcessReportRecord().getBusinessUnit());
        response.setApqProcessReportRecord(apqProcessReportRecord);
        return response;
    }
}
