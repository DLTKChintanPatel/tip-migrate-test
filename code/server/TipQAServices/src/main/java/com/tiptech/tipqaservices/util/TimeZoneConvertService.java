// LINT_TAG 6708FED8C260DD416A97BA5BDE50E54235C11553C40F5A31F12899BD2F9D0110
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.domain.AmRecord;
import com.tiptech.tipqadatamodel.domain.AmResult;
import com.tiptech.tipqadatamodel.domain.AmType;
import com.tiptech.tipqadatamodel.domain.ApqAging;
import com.tiptech.tipqadatamodel.domain.ApqAppr;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.dto.AmCompletionReportDTO;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.LinkedNcForLotCertLetterReportDTO;
import com.tiptech.tipqadatamodel.dto.RiLotCertificationLetterReportResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import com.tiptech.tipqadatamodel.dto.auditScheduleCalendarDataDTO;
import com.tiptech.tipqadatamodel.dto.auditScheduleDataDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.AmAuditToCommCodeTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartNumTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPgrpTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToProcTabDTO;
import com.tiptech.tipqaservices.dto.AmRecordAndDescriptionDTO;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.List;

@Service(value = "TimeZoneConvertService")
@Scope("singleton")
public class TimeZoneConvertService {
    @Autowired
    private BusinessUnitDAO businessUnitDao;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public String getBusinessUnitTomeZoneID (String businessUnit) {
        return userInfo.getTimeZoneInfo().getTimeZone();
    }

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

    public void convertTimeZoneForCorrect(List<Correct> records, String businessUnit) {
        String targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        for(Correct record : records) {
            convertTimeZoneForCorrect(record, businessUnit, targetTimeZone);
        }
    }

    public void convertTimeZoneForCorrect(Correct correct, String businessUnit, String targetTimeZone) {
        if(StringHelper.isNullorEmpty(targetTimeZone)) {
            targetTimeZone = businessUnitDao.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
        }
        correct.setCaDateCreat(dateUtils.convertToBuTimeZone(correct.getCaDateCreat(), targetTimeZone));
        correct.setDateModified(dateUtils.convertToBuTimeZone(correct.getDateModified(), targetTimeZone));
        correct.setFlwDateModified(dateUtils.convertToBuTimeZone(correct.getFlwDateModified(), targetTimeZone));
        correct.setProcessDateDis(dateUtils.convertToBuTimeZone(correct.getProcessDateDis(), targetTimeZone));
        correct.setProcessDateCca(dateUtils.convertToBuTimeZone(correct.getProcessDateCca(), targetTimeZone));
        correct.setProcessDateAppr(dateUtils.convertToBuTimeZone(correct.getProcessDateAppr(), targetTimeZone));
        correct.setProcessDateFlw(dateUtils.convertToBuTimeZone(correct.getProcessDateFlw(), targetTimeZone));
        correct.setProcessDateCls(dateUtils.convertToBuTimeZone(correct.getProcessDateCls(), targetTimeZone));
        correct.setDateResponseReceived(dateUtils.convertToBuTimeZone(correct.getDateResponseReceived(), targetTimeZone));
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

    public void convertTimeZoneForRiLotCertification(RiLotCertificationLetterReportResponseDTO reportDTO, String businessUnit) {
        String buTimeZone = getBusinessUnitTomeZoneID(businessUnit);
        reportDTO.setDateCompleted(dateUtils.convertToBuTimeZone(reportDTO.getDateCompleted(), buTimeZone));
        reportDTO.setDateInsp(dateUtils.convertToBuTimeZone(reportDTO.getDateInsp(), buTimeZone));
        reportDTO.setShelfLifeExpire(dateUtils.convertToBuTimeZone(reportDTO.getShelfLifeExpire(), buTimeZone));
        List<LinkedNcForLotCertLetterReportDTO> riAssociatedNcList = reportDTO.getRiAssociatedNcList();
        if(riAssociatedNcList != null) {
            for(LinkedNcForLotCertLetterReportDTO ncReportDto : riAssociatedNcList) {
                ncReportDto.setNcDateCreat(dateUtils.convertToBuTimeZone(ncReportDto.getNcDateCreat(), buTimeZone));
            }
        }
        List<RiTransactDTO> riTransactionList = reportDTO.getRiTransactionList();
        if(riTransactionList != null) {
            for(RiTransactDTO riTransactDTO : riTransactionList) {
                riTransactDTO.setDateTransact(dateUtils.convertToBuTimeZone(riTransactDTO.getDateTransact(), buTimeZone));
                riTransactDTO.setShelfLifeExpire(dateUtils.convertToBuTimeZone(riTransactDTO.getShelfLifeExpire(), buTimeZone));
            }
        }
    }

    public void convertTimeZoneForRiRecords(List<RiRecord> riRecords, String businessUnit) {
        String timeZoneId = getBusinessUnitTomeZoneID(businessUnit);
        for(RiRecord riRecord : riRecords) {
            convertTimeZoneForRiRecord(riRecord, businessUnit, timeZoneId);
        }
    }

    public void convertTimeZoneForRiRecord(RiRecord riRecord, String businessUnit, String timeZoneId) {
        if (StringHelper.isNullorEmpty(timeZoneId)) {
            timeZoneId = getBusinessUnitTomeZoneID(businessUnit);
        }
        riRecord.setDateRec(dateUtils.convertToBuTimeZone(riRecord.getDateRec(), timeZoneId));
        riRecord.setDateInsp(dateUtils.convertToBuTimeZone(riRecord.getDateInsp(), timeZoneId));
        riRecord.setDateCreated(dateUtils.convertToBuTimeZone(riRecord.getDateCreated(), timeZoneId));
        riRecord.setDateModified(dateUtils.convertToBuTimeZone(riRecord.getDateModified(), timeZoneId));
        riRecord.setShelfLifeExpire(dateUtils.convertToBuTimeZone(riRecord.getShelfLifeExpire(), timeZoneId));
        riRecord.setSrcDateInserted(dateUtils.convertToBuTimeZone(riRecord.getSrcDateInserted(), timeZoneId));
        riRecord.setDateApproved(dateUtils.convertToBuTimeZone(riRecord.getDateApproved(), timeZoneId));
    }

    public void convertTimeZoneForNonConforms(List<Nonconform> nonconforms, String businessUnit) {
        String timeZoneId = getBusinessUnitTomeZoneID(businessUnit);
        for(Nonconform nonconform : nonconforms) {
            convertTimeZoneForNonConform(nonconform, businessUnit, timeZoneId);
        }
    }

    public void convertTimeZoneForNonConform(Nonconform nonconform, String businessUnit, String timeZoneId) {
        if (StringHelper.isNullorEmpty(timeZoneId)) {
            timeZoneId = getBusinessUnitTomeZoneID(businessUnit);
        }
        nonconform.setNcDateCreat(dateUtils.convertToBuTimeZone(nonconform.getNcDateCreat(), timeZoneId));
        nonconform.setNcDateDis(dateUtils.convertToBuTimeZone(nonconform.getNcDateDis(), timeZoneId));
        nonconform.setNcDatePre(dateUtils.convertToBuTimeZone(nonconform.getNcDatePre(), timeZoneId));
        nonconform.setNcDateCls(dateUtils.convertToBuTimeZone(nonconform.getNcDateCls(), timeZoneId));
        nonconform.setNcDateCca(dateUtils.convertToBuTimeZone(nonconform.getNcDateCca(), timeZoneId));
        nonconform.setNcDateAppr(dateUtils.convertToBuTimeZone(nonconform.getNcDateAppr(), timeZoneId));
        nonconform.setDateModified(dateUtils.convertToBuTimeZone(nonconform.getDateModified(), timeZoneId));
        nonconform.setDateCheckedIn(dateUtils.convertToBuTimeZone(nonconform.getDateCheckedIn(), timeZoneId));
        nonconform.setDateCheckedOut(dateUtils.convertToBuTimeZone(nonconform.getDateCheckedOut(), timeZoneId));
        nonconform.setDateReleased(dateUtils.convertToBuTimeZone(nonconform.getDateReleased(), timeZoneId));
    }

    public void convertTimeZoneForIpRecords(List<IpRecord> ipRecords, String businessUnit) {
        String timeZoneId = getBusinessUnitTomeZoneID(businessUnit);
        for(IpRecord ipRecord : ipRecords) {
            ipRecord.setDateCompleted(dateUtils.convertToBuTimeZone(ipRecord.getDateCompleted(), timeZoneId));
            ipRecord.setDateModified(dateUtils.convertToBuTimeZone(ipRecord.getDateModified(), timeZoneId));
        }
    }

    public void convertTimeZoneGTMaster(GtMaster gtMaster, String businessUnit) {
        String timeZoneId = getBusinessUnitTomeZoneID(businessUnit);
        gtMaster.setStatusCodeDate(dateUtils.convertToBuTimeZone(gtMaster.getStatusCodeDate(), timeZoneId));
        gtMaster.setInvDate(dateUtils.convertToBuTimeZone(gtMaster.getInvDate(), timeZoneId));
        gtMaster.setDateModified(dateUtils.convertToBuTimeZone(gtMaster.getDateModified(), timeZoneId));
        gtMaster.setInvPostDate(dateUtils.convertToBuTimeZone(gtMaster.getInvPostDate(), timeZoneId));
    }

    public void convertTimeZoneForChIdentification(ChIdentification chIdentification, String businessUnit) {
        String timeZoneId = getBusinessUnitTomeZoneID(businessUnit);
        chIdentification.setDateModified(dateUtils.convertToBuTimeZone(chIdentification.getDateModified(), timeZoneId));
        chIdentification.setChDateAware(dateUtils.convertToBuTimeZone(chIdentification.getChDateAware(), timeZoneId));
        chIdentification.setChDateCreat(dateUtils.convertToBuTimeZone(chIdentification.getChDateCreat(), timeZoneId));
    }

    public void convertTimeZoneForCaLine(List<CalineD> calineDList, String businessUnit) {
        String timeZoneId = getBusinessUnitTomeZoneID(businessUnit);
        for(CalineD calineD : calineDList) {
            calineD.setRevisedDate(dateUtils.convertToBuTimeZone(calineD.getRevisedDate(), timeZoneId));
            calineD.setDateEraComplete(dateUtils.convertToBuTimeZone(calineD.getDateEraComplete(), timeZoneId));
            calineD.setDateContainComplete(dateUtils.convertToBuTimeZone(calineD.getDateContainComplete(), timeZoneId));
            calineD.setDateContainmentDue(dateUtils.convertToBuTimeZone(calineD.getDateContainmentDue(), timeZoneId));
        }
    }
}
