// LINT_TAG CE32EED8DA8D483C2350F053B177E2E830E0848924F9005BA463E34CEEABC5E6
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.ApqAppr;
import com.tiptech.tipqadatamodel.domain.ApqAging;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.dto.AmCompletionReportDTO;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.auditScheduleCalendarDataDTO;
import com.tiptech.tipqadatamodel.dto.auditScheduleDataDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.AmRecordAndDescriptionDTO;
import com.tiptech.tipqaservices.dto.AmAuditToProcTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToCommCodeTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPgrpTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartNumTabDTO;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "TimeZoneConvertService")
@Scope("singleton")
public class TimeZoneConvertService {
    @Autowired
    private BusinessUnitDAO businessUnitDao;

    @Autowired
    private DateUtils dateUtils;

    public void convertTimeZoneForApqListResultDTO(ApqListResultDTO record, String businessUnit) throws Exception {
        String targetTimeZone =  businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        convertTimeZoneForApqRecord(record, businessUnit);
        record.setDateCompleted(dateUtils.convertTimeZone(record.getDateCompleted(), "UTC", targetTimeZone));
        record.setTaskPlanDateModified(dateUtils.convertTimeZone(record.getTaskPlanDateModified(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForApqRecord(ApqRecord record, String businessUnit) throws Exception {
        String targetTimeZone =  businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setApqDateCreat(dateUtils.convertTimeZone(record.getApqDateCreat(), "UTC", targetTimeZone));
        record.setDateModified(dateUtils.convertTimeZone(record.getDateModified(), "UTC", targetTimeZone));
        record.setDateRiskCompleted(dateUtils.convertTimeZone(record.getDateRiskCompleted(), "UTC", targetTimeZone));
        record.setProcessDateWp(dateUtils.convertTimeZone(record.getProcessDateWp(), "UTC", targetTimeZone));
        record.setProcessDateAppr(dateUtils.convertTimeZone(record.getProcessDateAppr(), "UTC", targetTimeZone));
        record.setProcessDateCls(dateUtils.convertTimeZone(record.getProcessDateCls(), "UTC", targetTimeZone));
        record.setProcessDateWcl(dateUtils.convertTimeZone(record.getProcessDateWcl(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForApqTypeHist(ApqTypeHist record, String businessUnit) throws Exception {
        String targetTimeZone =  businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setDateModified(dateUtils.convertTimeZone(record.getDateModified(), "UTC", targetTimeZone));
        record.setNextRunDate(dateUtils.convertTimeZone(record.getNextRunDate(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForApqTaskPlan(ApqTaskPlan record, String businessUnit) throws Exception {
        String targetTimeZone =  businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setDateModified(dateUtils.convertTimeZone(record.getDateModified(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForApqAppr(ApqAppr record, String businessUnit) throws Exception {
        String targetTimeZone =  businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setDatetimeAppr(dateUtils.convertTimeZone(record.getDatetimeAppr(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForApqAging(ApqAging record, String businessUnit) throws Exception {
        String targetTimeZone =  businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setActionDate(dateUtils.convertTimeZone(record.getActionDate(), "UTC", targetTimeZone));
        record.setPrevActionDate(dateUtils.convertTimeZone(record.getPrevActionDate(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForAmRecord(AmRecord record, String businessUnit) throws Exception {
        String targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setDateStarted(dateUtils.convertTimeZone(record.getDateStarted(), "UTC", targetTimeZone));
        record.setDateCompleted(dateUtils.convertTimeZone(record.getDateCompleted(), "UTC", targetTimeZone));
        record.setDateModified(dateUtils.convertTimeZone(record.getDateModified(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForAmResult(AmResult record, String businessUnit) throws Exception {
        String targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setRevisionDate(dateUtils.convertTimeZone(record.getRevisionDate(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForAmRecordAndDescriptionDTO(AmRecordAndDescriptionDTO record, String businessUnit) throws Exception {
        String targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setDateStarted(dateUtils.convertTimeZone(record.getDateStarted(), "UTC", targetTimeZone));
        record.setDateCompleted(dateUtils.convertTimeZone(record.getDateCompleted(), "UTC", targetTimeZone));
        record.setDateModified(dateUtils.convertTimeZone(record.getDateModified(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForAmType(AmType record, String businessUnit) throws Exception {
        String targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setRevDate(dateUtils.convertTimeZone(record.getRevDate(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForCorrect(Correct record, String businessUnit) throws Exception {
        String targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setCaDateCreat(dateUtils.convertTimeZone(record.getCaDateCreat(), "UTC", targetTimeZone));
        record.setDateModified(dateUtils.convertTimeZone(record.getDateModified(), "UTC", targetTimeZone));
        record.setFlwDateModified(dateUtils.convertTimeZone(record.getFlwDateModified(), "UTC", targetTimeZone));
        record.setProcessDateDis(dateUtils.convertTimeZone(record.getProcessDateDis(), "UTC", targetTimeZone));
        record.setProcessDateCca(dateUtils.convertTimeZone(record.getProcessDateCca(), "UTC", targetTimeZone));
        record.setProcessDateAppr(dateUtils.convertTimeZone(record.getProcessDateAppr(), "UTC", targetTimeZone));
        record.setProcessDateFlw(dateUtils.convertTimeZone(record.getProcessDateFlw(), "UTC", targetTimeZone));
        record.setProcessDateCls(dateUtils.convertTimeZone(record.getProcessDateCls(), "UTC", targetTimeZone));
        record.setDateResponseReceived(dateUtils.convertTimeZone(record.getDateResponseReceived(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForAmAuditToProcTabDTO(AmAuditToProcTabDTO record, String businessUnit) throws Exception {
        String targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setDateModified(dateUtils.convertTimeZone(record.getDateModified(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForAmAuditToCommCodeTabDTO(AmAuditToCommCodeTabDTO record, String businessUnit) throws Exception {
        String targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setDateModified(dateUtils.convertTimeZone(record.getDateModified(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForAmAuditToPgrpTabDTO(AmAuditToPgrpTabDTO record, String businessUnit) throws Exception {
        String targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setDateModified(dateUtils.convertTimeZone(record.getDateModified(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForAmAuditToPartNumTabDTO(AmAuditToPartNumTabDTO record, String businessUnit) throws Exception {
        String targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setDateModified(dateUtils.convertTimeZone(record.getDateModified(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForAmCompletionReportDTO(AmCompletionReportDTO record, String businessUnit) throws Exception {
        String targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setDateStarted(dateUtils.convertTimeZone(record.getDateStarted(), "UTC", targetTimeZone));
        record.setDateCompleted(dateUtils.convertTimeZone(record.getDateCompleted(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForAuditScheduleDataDTO(auditScheduleDataDTO record, String businessUnit) throws Exception {
        String targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setDateStarted(dateUtils.convertTimeZone(record.getDateStarted(), "UTC", targetTimeZone));
        record.setDateCompleted(dateUtils.convertTimeZone(record.getDateCompleted(), "UTC", targetTimeZone));
    }

    public void convertTimeZoneForAuditScheduleCalendarDataDTO(auditScheduleCalendarDataDTO record, String businessUnit) throws Exception {
        String targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        record.setDateStarted(dateUtils.convertTimeZone(record.getDateStarted(), "UTC", targetTimeZone));
        record.setDateCompleted(dateUtils.convertTimeZone(record.getDateCompleted(), "UTC", targetTimeZone));
    }
}
