// LINT_TAG 8E0A085D3BF6805F4BD13092CA1EF87D29FEE8990A25166BB4F1FB99B400E201
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CmProcessReportDAO;
import com.tiptech.tipqadatamodel.dao.BaseDAO;
import com.tiptech.tipqadatamodel.dao.GVendorDAO;
import com.tiptech.tipqadatamodel.domain.CmProcessReport;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.CmProcessReportDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.CmProcessReportListResponseDTO;
import com.tiptech.tipqaservices.dto.CmProcessReportUpdateSaveRequestDTO;
import com.tiptech.tipqaservices.dto.CmProcessReportUpdateSaveResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.List;

import static java.util.Objects.isNull;
import static org.springframework.beans.BeanUtils.copyProperties;


@Service(value = "CmProductQualityReportService")
@Scope("singleton")
public class CmProductQualityReportService extends BaseDAO {

    @Autowired
    private CmProcessReportDAO cmProcessReportDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    DateUtils dateUtils;

    @Autowired
    GVendorDAO gVendorDAO;

    @Autowired
    MemoService memoService;

    public BaseDTO deleteCmProcessReportRecord(CmProcessReportDeleteRequestDTO request){
        BaseDTO response = new BaseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getBusinessUnit());
        CmProcessReport cmProcessReport = cmProcessReportDAO.getCmProcessReportRecordData(request.getCmRptType(),
                businessUnits);
        if (!isNull(cmProcessReport)) {
            cmProcessReportDAO.deleteObject(cmProcessReport);
        } else {
            response.setMessage("CM_PROCESS_REPORT_NOT_FOUND");
        }
        return response;
    }

    public CmProcessReportListResponseDTO getCmProcessReportList(BaseRequestDTO request) {
        CmProcessReportListResponseDTO response = new CmProcessReportListResponseDTO();
        List<String> businessUnitList = businessUnitService.getBusinessUnitList(request.getBusinessUnit());
        List<CmProcessReport> cmProcessReportList = cmProcessReportDAO.getCmProcessReportTypeRecordsList(businessUnitList);
        response.setCmProcessReportList(cmProcessReportList);
        return response;
    }

    public CmProcessReportUpdateSaveResponseDTO updateSaveCmProcessReportRecord(
            CmProcessReportUpdateSaveRequestDTO request) {
        CmProcessReportUpdateSaveResponseDTO response = new CmProcessReportUpdateSaveResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(request.getCmProcessReportRecord().getBusinessUnit());
        CmProcessReport cmProcessReportRecord = cmProcessReportDAO.getCmProcessReportRecordData(
                request.getCmProcessReportRecord().getCmRptType(), businessUnits);
        CmProcessReport newCmProcessReportRecord = new CmProcessReport();
        if (request.isIsNew()) {
            if (!isNull(cmProcessReportRecord)) {
                response.setMessage("DUPLICATE_CM_PROCESS_REPORT");
                return response;
            }
        } else if (isNull(cmProcessReportRecord)) {
            response.setMessage("CM_PROCESS_REPORT_NOT_FOUND");
            return response;
        }

        copyProperties(request.getCmProcessReportRecord(), newCmProcessReportRecord);
        if (request.getCmProcessReportRecord().isIntroTextUpdated()) {
            newCmProcessReportRecord.setIntroMtsn(memoService.saveMemo("CM", newCmProcessReportRecord.getBusinessUnit(),
                    request.getCmProcessReportRecord().getIntroText(), newCmProcessReportRecord.getIntroMtsn()));
        }
        if (request.getCmProcessReportRecord().isCloseTextUpdated()) {
            newCmProcessReportRecord.setCloseMtsn(memoService.saveMemo("CM", newCmProcessReportRecord.getBusinessUnit(),
                    request.getCmProcessReportRecord().getCloseText(), newCmProcessReportRecord.getCloseMtsn()));
        }
        if (request.getCmProcessReportRecord().isPageHeaderTextUpdated()) {
            newCmProcessReportRecord.setPageHeaderMtsn(
                    memoService.saveMemo("CM", newCmProcessReportRecord.getBusinessUnit(),
                            request.getCmProcessReportRecord().getPageHeaderText(), newCmProcessReportRecord.getPageHeaderMtsn()));
        }
        if (request.getCmProcessReportRecord().isPageFooterTextUpdated()) {
            newCmProcessReportRecord.setPageFooterMtsn(
                    memoService.saveMemo("CM", newCmProcessReportRecord.getBusinessUnit(),
                            request.getCmProcessReportRecord().getPageFooterText(), newCmProcessReportRecord.getPageFooterMtsn()));
        }
        cmProcessReportDAO.saveOrUpdate(newCmProcessReportRecord);
        cmProcessReportRecord = cmProcessReportDAO.getCmProcessReportRecordData(
                request.getCmProcessReportRecord().getCmRptType(), businessUnits);
        response.setCmProcessReportRecord(cmProcessReportRecord);
        return response;
    }
}
