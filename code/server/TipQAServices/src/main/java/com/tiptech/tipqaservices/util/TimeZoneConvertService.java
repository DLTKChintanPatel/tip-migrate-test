// LINT_TAG 29F4A8D7F732CBAD6EAB08DD86EBBA8902C8EFD022548EA9416EDE3DE02812BB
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
import com.tiptech.tipqadatamodel.domain.CaAging;
import com.tiptech.tipqadatamodel.domain.CalineD;
import com.tiptech.tipqadatamodel.domain.ChAging;
import com.tiptech.tipqadatamodel.domain.ChAppr;
import com.tiptech.tipqadatamodel.domain.ChCustomData;
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.CmAging;
import com.tiptech.tipqadatamodel.domain.CmAppr;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.FmeAging;
import com.tiptech.tipqadatamodel.domain.FmeAppr;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.NcAging;
import com.tiptech.tipqadatamodel.domain.NcAppr;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RskAging;
import com.tiptech.tipqadatamodel.domain.RskAppr;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SrReceiver;
import com.tiptech.tipqadatamodel.dto.AmCompletionReportDTO;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.CmListResultDTO;
import com.tiptech.tipqadatamodel.dto.LinkedNcForLotCertLetterReportDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionRecordReportDTO;
import com.tiptech.tipqadatamodel.dto.RiLotCertificationLetterReportResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTravelerInProcessInspectionDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTravelerTransactionSequencesDTO;
import com.tiptech.tipqadatamodel.dto.auditScheduleCalendarDataDTO;
import com.tiptech.tipqadatamodel.dto.auditScheduleDataDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqaservices.dto.AmAuditToCommCodeTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartNumTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPgrpTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToProcTabDTO;
import com.tiptech.tipqaservices.dto.AmRecordAndDescriptionDTO;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.lang.reflect.Method;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service(value = "TimeZoneConvertService")
@Scope("singleton")
public class TimeZoneConvertService {

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    public String getBusinessUnitTimeZoneID() {
        return userInfo.getTimeZoneInfo().getTimeZone();
    }

    public String getBusinessUnitTimeZoneID(String businessUnit) {
        return businessUnitDAO.getGBusinessUnit(businessUnit).getgBusinessUnitExt().getTimeZoneId();
    }

    public ApqListResultDTO convertTimeZoneForApqListResultDTO(ApqListResultDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"apqDateCreat", "dateModified", "dateRiskCompleted", "processDateWp", "processDateAppr",
                "processDateWcl", "processDateCls", "dateCompleted", "taskPlanDateModified"};
        ApqListResultDTO copiedRecord = new ApqListResultDTO();
        BeanUtils.copyProperties(record, copiedRecord);
        convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public ApqRecord convertTimeZoneForApqRecord(ApqRecord record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"apqDateCreat", "dateModified", "dateRiskCompleted", "processDateWp", "processDateAppr",
                "processDateWcl", "processDateCls"};
        ApqRecord copiedRecord = new ApqRecord();
        BeanUtils.copyProperties(record, copiedRecord);
        convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public ApqTypeHist convertTimeZoneForApqTypeHist(ApqTypeHist record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified", "nextRunDate"};
        ApqTypeHist copiedRecord = new ApqTypeHist();
        BeanUtils.copyProperties(record, copiedRecord);
        convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public ApqTaskPlan convertTimeZoneForApqTaskPlan(ApqTaskPlan record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        ApqTaskPlan copiedRecord = new ApqTaskPlan();
        BeanUtils.copyProperties(record, copiedRecord);
        convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public ApqAppr convertTimeZoneForApqAppr(ApqAppr record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        ApqAppr copiedRecord = new ApqAppr();
        BeanUtils.copyProperties(record, copiedRecord);
        convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public ApqAging convertTimeZoneForApqAging(ApqAging record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"actionDate", "prevActionDate"};
        ApqAging copiedRecord = new ApqAging();
        BeanUtils.copyProperties(record, copiedRecord);
        convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public AmRecord convertTimeZoneForAmRecord(AmRecord record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted", "dateModified"};
        AmRecord copiedRecord = new AmRecord();
        BeanUtils.copyProperties(record, copiedRecord);
        convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public AmResult convertTimeZoneForAmResult(AmResult record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"revisionDate"};
        AmResult copiedRecord = new AmResult();
        BeanUtils.copyProperties(record, copiedRecord);
        convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public AmRecordAndDescriptionDTO convertTimeZoneForAmRecordAndDescriptionDTO(AmRecordAndDescriptionDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted", "dateModified"};
        AmRecordAndDescriptionDTO copiedRecord = new AmRecordAndDescriptionDTO();
        BeanUtils.copyProperties(record, copiedRecord);
        convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public AmType convertTimeZoneForAmType(AmType record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"revDate",};
        AmType copiedRecord = new AmType();
        BeanUtils.copyProperties(record, copiedRecord);
        convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public void convertTimeZoneForCorrect(List<Correct> records)  throws Exception{
        for(Correct record : records) {
            convertTimeZoneForCorrect(record);
        }
    }

    public void convertTimeZoneForCorrect(Correct correct)  throws Exception{
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"caDateCreat", "dateModified", "flwDateModified", "processDateDis", "processDateCca", "processDateAppr",
        "processDateFlw", "processDateCls"};
        convertToBuTimeZoneForObject(correct, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmAuditToProcTabDTO(AmAuditToProcTabDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmAuditToCommCodeTabDTO(AmAuditToCommCodeTabDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmAuditToPgrpTabDTO(AmAuditToPgrpTabDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmAuditToPartNumTabDTO(AmAuditToPartNumTabDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmCompletionReportDTO(AmCompletionReportDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAuditScheduleDataDTO(auditScheduleDataDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAuditScheduleCalendarDataDTO(auditScheduleCalendarDataDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForRiLotCertification(RiLotCertificationLetterReportResponseDTO reportDTO) throws Exception{
        String buTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateCompleted", "dateInsp", "shelfLifeExpire"};
        convertToBuTimeZoneForObject(reportDTO, fields, buTimeZone);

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

    public void convertTimeZoneForRiRecords(List<RiRecord> riRecords) throws Exception {
        for(RiRecord riRecord : riRecords) {
            convertTimeZoneForRiRecord(riRecord);
        }
    }

    public void convertTimeZoneForRiRecord(RiRecord riRecord)  throws Exception{
        String buTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateRec", "dateInsp", "dateCompleted", "dateCreated", "dateModified", "shelfLifeExpire", "srcDateInserted",};
        convertToBuTimeZoneForObject(riRecord, fields, buTimeZone);
    }

    public void convertTimeZoneForRiRecordDTO(List<ReceivingInspectionRecordReportDTO> riRecords) throws Exception{
        String buTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateRec", "dateInsp", "dateCompleted", "dateCreated", "dateModified", "shelfLifeExpire", "srcDateInserted",};

        for(ReceivingInspectionRecordReportDTO riRecord : riRecords) {
            convertToBuTimeZoneForObject(riRecord, fields, buTimeZone);
        }
    }

    public void convertTimeZoneForNonConforms(List<Nonconform> nonconforms) throws Exception {
        for(Nonconform nonconform : nonconforms) {
            convertTimeZoneForNonConform(nonconform);
        }
    }

    public void convertTimeZoneForNonConform(Nonconform nonconform)  throws Exception{
        String buTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"ncDatePre", "ncDateDis", "ncDateCca", "ncDateAppr", "dateModified", "dateCheckedIn", "dateCheckedOut",
        "dateReleased"};
        convertToBuTimeZoneForObject(nonconform, fields, buTimeZone);
    }

    public void convertTimeZoneForIpRecords(List<IpRecord> ipRecords)  throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"dateCompleted", "dateModified", "dateInsp"};
        for(IpRecord ipRecord : ipRecords) {
            convertToBuTimeZoneForObject(ipRecord, fields, timeZoneId);
        }
    }

    public void convertTimeZoneGTMaster(GtMaster gtMaster) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"statusCodeDate", "invDate", "invPostDate"};
        convertToBuTimeZoneForObject(gtMaster, fields, timeZoneId);
    }

    public void convertTimeZoneForChIdentification(ChIdentification chIdentification)  throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"chDateCreat", "chDateAware", "dateModified", "processDateNew", "processDateWc", "processDateWe",
        "processDateWa", "processDateWca", "processDateWcl", "nextEscDate"};
        convertToBuTimeZoneForObject(chIdentification, fields, timeZoneId);
    }

    public void convertTimeZoneForCaLine(List<CalineD> calineDList) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"revisedDate", "dateEraComplete", "dateContainComplete", "dateContainmentDue"};
        for(CalineD calineD : calineDList) {
            convertToBuTimeZoneForObject(calineD, fields, timeZoneId);
        }
    }

    public List<CaAging> convertTimeZoneForCaActionHistory(List<CaAging> caAgingList) throws Exception {
        List<CaAging> convertedCaAgingList = new ArrayList<>();
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"prevActionDate", "actionDate"};
        for(CaAging caAging : caAgingList) {
            CaAging copiedCaAging = new CaAging();
            BeanUtils.copyProperties(caAging, copiedCaAging);
            convertToBuTimeZoneForObject(copiedCaAging, fields, timeZoneId);
            convertedCaAgingList.add(copiedCaAging);
        }
        return convertedCaAgingList;
    }

    public void convertTimeZoneForChAging(List<ChAging> chAgingList) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"prevActionDate", "actionDate"};
        for(ChAging chAging : chAgingList) {
            convertToBuTimeZoneForObject(chAging, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForChAppr(List<ChAppr> chApprList) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        for(ChAppr chAppr : chApprList) {
            convertToBuTimeZoneForObject(chAppr, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForNcAppr(List<NcAppr> ncApprs) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        for(NcAppr ncAppr : ncApprs) {
            convertToBuTimeZoneForObject(ncAppr, fields, timeZoneId);
        }
    }

    public ArrayList<NcAging> convertTimeZoneForNcAging(ArrayList<NcAging> ncAgingList) throws Exception{
        ArrayList<NcAging> convertedNcAgingList = new ArrayList<>();
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"prevActionDate", "actionDate"};
        for(NcAging ncAging : ncAgingList) {
            NcAging copiedNcAging = new NcAging();
            BeanUtils.copyProperties(ncAging, copiedNcAging);
            convertToBuTimeZoneForObject(copiedNcAging, fields, timeZoneId);
            convertedNcAgingList.add(copiedNcAging);
        }
        return convertedNcAgingList;
    }

    public void convertTimeZoneForSrReceiver(List<SrReceiver> srReceiverList) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"scheduleDate", "dateOrgPromised"};
        for(SrReceiver srReceiver : srReceiverList) {
            convertToBuTimeZoneForObject(srReceiver, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForTravelerIPDto(List<WorkOrderTravelerInProcessInspectionDTO> travelerIpDto) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"opDate"};
        for(WorkOrderTravelerInProcessInspectionDTO traveler : travelerIpDto) {
            convertToBuTimeZoneForObject(traveler, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForTravelerTransaction(List<WorkOrderTravelerTransactionSequencesDTO> transactionList)  throws Exception{
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"opDate"};
        for(WorkOrderTravelerTransactionSequencesDTO transaction : transactionList) {
            convertToBuTimeZoneForObject(transaction, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForSpecInstruction(List<SnSpecInstructions> specificInstructionList) throws Exception{
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        for(SnSpecInstructions specInstructions : specificInstructionList) {
            convertToBuTimeZoneForObject(specInstructions, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForFME(FmeRecord fmeRecord) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"fmeDateCreat", "dateModified", "processDateWp", "processDateAppr", "processDateWcl", "processDateCls"};
        convertToBuTimeZoneForObject(fmeRecord, fields, timeZoneId);
    }

    public void convertTimeZoneForFMEApprovals(List<FmeAppr> approvalRows) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        for(FmeAppr fmeAppr : approvalRows) {
            convertToBuTimeZoneForObject(fmeAppr, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForFMEAging(List<FmeAging> fmeAgings) throws Exception{
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"prevActionDate", "actionDate"};
        for(FmeAging chAging : fmeAgings) {
            convertToBuTimeZoneForObject(chAging, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForChCustomData(List<ChCustomData> chCustomDataList) throws Exception {
        String [] fields = {"dateValue", "startTime", "endTime", "dateModified"};
        String timeZoneId = getBusinessUnitTimeZoneID();
        for(ChCustomData chCustomData : chCustomDataList) {
            convertToBuTimeZoneForObject(chCustomData, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForGtMaster(GtMaster gtMaster, String timeZoneId) throws Exception{
        String []fields = {"lastCalDate", "statusCodeDate", "lastActivityDate", "contractPostDate", "invDate", "invPostDate"};
        convertToUTCTimeZoneForObject(gtMaster, fields, timeZoneId);
    }

    public void convertTimeZoneForSrReceiver(SrReceiver srReceiver, String timeZoneId) throws Exception {
        String [] fields = {"scheduleDate", "dateOrgPromised"};
        convertToUTCTimeZoneForObject(srReceiver, fields, timeZoneId);
    }

    public void convertTimeZoneForGtCalRecord(GtCalRecord gtCalRecord, String timeZoneId) throws Exception {
        String fields[] = {"startDate", "completeDate", "calDueDate", "nextCalDate"};
        convertToUTCTimeZoneForObject(gtCalRecord, fields, timeZoneId);
    }

    private List<Method> getSourceMethodForDateConversion(Object source) {
        return Arrays.stream(source.getClass().getMethods())
                .filter(s -> s.getReturnType().equals(Date.class) || (s.getParameterCount() == 1 && s.getParameterTypes()[0].equals(Date.class)))
                .collect(Collectors.toList());
    }

    public void convertToBuTimeZoneForObject(Object source, String [] fieldNames, String timeZoneId) throws Exception {
        List<Method> sourceMethod = getSourceMethodForDateConversion(source);
        Map<String, Method> mapSourcePropToGetterMethod = PropertyUtil.getPropertyToMethodMap(fieldNames, sourceMethod,
                "get");
        Map<String, Method> mapTargetPropToSetterMethod = PropertyUtil.getPropertyToMethodMap(fieldNames, sourceMethod,
                "set");
        for(String fieldName : fieldNames) {
            Date date = (Date) mapSourcePropToGetterMethod.get(fieldName).invoke(source);
            date = dateUtils.convertToBuTimeZone(date, timeZoneId);
            mapTargetPropToSetterMethod.get(fieldName).invoke(source, date);
        }
    }

    public void convertToUTCTimeZoneForObject(Object source, String [] fieldNames, String timeZoneId) throws Exception {
        List<Method> sourceMethod =getSourceMethodForDateConversion(source);
        Map<String, Method> mapSourcePropToGetterMethod = PropertyUtil.getPropertyToMethodMap(fieldNames, sourceMethod,
                "get");
        Map<String, Method> mapTargetPropToSetterMethod = PropertyUtil.getPropertyToMethodMap(fieldNames, sourceMethod,
                "set");
        for(String fieldName : fieldNames) {
            Date date = (Date) mapSourcePropToGetterMethod.get(fieldName).invoke(source);
            date = dateUtils.convertToUTCTimezone(date, timeZoneId);
            mapTargetPropToSetterMethod.get(fieldName).invoke(source, date);
        }
    }

    public void convertTimeZoneForCmListResultDTO(CmListResultDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"cmDateCreat", "dateModified", "processDateWp", "processDateAppr",
                "processDateWcl", "processDateCls", "dateCompleted", "taskPlanDateModified"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }
    public void convertTimeZoneForCmRecord(CmRecord record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"cmDateCreat", "dateModified", "processDateWp", "processDateAppr",
                "processDateWcl", "processDateCls"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForCmAppr(CmAppr record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForCmAging(CmAging record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"actionDate", "prevActionDate"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForRskRecord(RskRecord record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"rskDateCreat", "dateModified", "processDateWp", "processDateAppr",
                "processDateWcl", "processDateCls"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForRskAppr(RskAppr record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForRskAging(RskAging record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"actionDate", "prevActionDate"};
        convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }
}
