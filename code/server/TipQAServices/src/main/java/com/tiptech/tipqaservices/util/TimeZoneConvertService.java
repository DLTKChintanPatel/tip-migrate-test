// LINT_TAG 6DB7FC1C09A31A71076B61868EE414E9E35E0E10634AAFAB758E56622F7D4B31
package com.tiptech.tipqaservices.util;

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
import com.tiptech.tipqadatamodel.domain.ChIdentification;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.FmeAging;
import com.tiptech.tipqadatamodel.domain.FmeAppr;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.NcAging;
import com.tiptech.tipqadatamodel.domain.NcAppr;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SrReceiver;
import com.tiptech.tipqadatamodel.dto.AmCompletionReportDTO;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.LinkedNcForLotCertLetterReportDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionRecordReportDTO;
import com.tiptech.tipqadatamodel.dto.RiLotCertificationLetterReportResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTravelerInProcessInspectionDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTravelerTransactionSequencesDTO;
import com.tiptech.tipqadatamodel.dto.auditScheduleCalendarDataDTO;
import com.tiptech.tipqadatamodel.dto.auditScheduleDataDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.AmAuditToCommCodeTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPartNumTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToPgrpTabDTO;
import com.tiptech.tipqaservices.dto.AmAuditToProcTabDTO;
import com.tiptech.tipqaservices.dto.AmRecordAndDescriptionDTO;
import com.tiptech.tipqaservices.service.UserInfo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.lang.reflect.Method;
import java.util.Arrays;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

@Service(value = "TimeZoneConvertService")
@Scope("singleton")
public class TimeZoneConvertService {

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    public String getBusinessUnitTimeZoneID() {
        return userInfo.getTimeZoneInfo().getTimeZone();
    }

    public void convertTimeZoneForApqListResultDTO(ApqListResultDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"apqDateCreat", "dateModified", "dateRiskCompleted", "processDateWp", "processDateAppr",
                "processDateWcl", "processDateCls", "dateCompleted", "taskPlanDateModified"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForApqRecord(ApqRecord record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"apqDateCreat", "dateModified", "dateRiskCompleted", "procwessDateWp", "processDateAppr",
                "processDateWcl", "processDateCls"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForApqTypeHist(ApqTypeHist record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified", "nextRunDate"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForApqTaskPlan(ApqTaskPlan record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForApqAppr(ApqAppr record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForApqAging(ApqAging record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"actionDate", "prevActionDate"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmRecord(AmRecord record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted", "dateModified"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmResult(AmResult record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"revisionDate"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmRecordAndDescriptionDTO(AmRecordAndDescriptionDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted", "dateModified"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmType(AmType record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"revDate",};
        convertTimeZoneForObject(record, fields, targetTimeZone);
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
        convertTimeZoneForObject(correct, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmAuditToProcTabDTO(AmAuditToProcTabDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmAuditToCommCodeTabDTO(AmAuditToCommCodeTabDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmAuditToPgrpTabDTO(AmAuditToPgrpTabDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmAuditToPartNumTabDTO(AmAuditToPartNumTabDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmCompletionReportDTO(AmCompletionReportDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAuditScheduleDataDTO(auditScheduleDataDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAuditScheduleCalendarDataDTO(auditScheduleCalendarDataDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted"};
        convertTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForRiLotCertification(RiLotCertificationLetterReportResponseDTO reportDTO) throws Exception{
        String buTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateCompleted", "dateInsp", "shelfLifeExpire"};
        convertTimeZoneForObject(reportDTO, fields, buTimeZone);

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
        convertTimeZoneForObject(riRecord, fields, buTimeZone);
    }

    public void convertTimeZoneForRiRecordDTO(List<ReceivingInspectionRecordReportDTO> riRecords) throws Exception{
        String buTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateRec", "dateInsp", "dateCompleted", "dateCreated", "dateModified", "shelfLifeExpire", "srcDateInserted",};

        for(ReceivingInspectionRecordReportDTO riRecord : riRecords) {
            convertTimeZoneForObject(riRecord, fields, buTimeZone);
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
        convertTimeZoneForObject(nonconform, fields, buTimeZone);
    }

    public void convertTimeZoneForIpRecords(List<IpRecord> ipRecords)  throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"dateCompleted", "dateModified", "dateInsp"};
        for(IpRecord ipRecord : ipRecords) {
            convertTimeZoneForObject(ipRecord, fields, timeZoneId);
        }
    }

    public void convertTimeZoneGTMaster(GtMaster gtMaster) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"statusCodeDate", "invDate", "invPostDate"};
        convertTimeZoneForObject(gtMaster, fields, timeZoneId);
    }

    public void convertTimeZoneForChIdentification(ChIdentification chIdentification)  throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"chDateCreat", "chDateAware", "dateModified", "processDateNew", "processDateWc", "processDateWe",
        "processDateWa", "processDateWca", "processDateWcl", "nextEscDate"};
        convertTimeZoneForObject(chIdentification, fields, timeZoneId);
    }

    public void convertTimeZoneForCaLine(List<CalineD> calineDList) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"revisedDate", "dateEraComplete", "dateContainComplete", "dateContainmentDue"};
        for(CalineD calineD : calineDList) {
            convertTimeZoneForObject(calineD, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForCaActionHistory(List<CaAging> caAgingList) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"prevActionDate", "actionDate"};
        for(CaAging caAging : caAgingList) {
            convertTimeZoneForObject(caAging, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForChAging(List<ChAging> chAgingList) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"prevActionDate", "actionDate"};
        for(ChAging chAging : chAgingList) {
            convertTimeZoneForObject(chAging, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForChAppr(List<ChAppr> chApprList) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        for(ChAppr chAppr : chApprList) {
            convertTimeZoneForObject(chAppr, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForNcAppr(List<NcAppr> ncApprs) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        for(NcAppr ncAppr : ncApprs) {
            convertTimeZoneForObject(ncAppr, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForNcAging(List<NcAging> ncAgingList) throws Exception{
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"prevActionDate", "actionDate"};
        for(NcAging ncAging : ncAgingList) {
            convertTimeZoneForObject(ncAging, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForSrReceiver(List<SrReceiver> srReceiverList) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"scheduleDate", "dateOrgPromised"};
        for(SrReceiver srReceiver : srReceiverList) {
            convertTimeZoneForObject(srReceiver, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForTravelerIPDto(List<WorkOrderTravelerInProcessInspectionDTO> travelerIpDto) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"opDate"};
        for(WorkOrderTravelerInProcessInspectionDTO traveler : travelerIpDto) {
            convertTimeZoneForObject(traveler, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForTravelerTransaction(List<WorkOrderTravelerTransactionSequencesDTO> transactionList)  throws Exception{
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"opDate"};
        for(WorkOrderTravelerTransactionSequencesDTO transaction : transactionList) {
            convertTimeZoneForObject(transaction, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForSpecInstruction(List<SnSpecInstructions> specificInstructionList) throws Exception{
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        for(SnSpecInstructions specInstructions : specificInstructionList) {
            convertTimeZoneForObject(specInstructions, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForFME(FmeRecord fmeRecord) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"fmeDateCreat", "dateModified", "processDateWp", "processDateAppr", "processDateWcl", "processDateCls"};
        convertTimeZoneForObject(fmeRecord, fields, timeZoneId);
    }

    public void convertTimeZoneForFMEApprovals(List<FmeAppr> approvalRows) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        for(FmeAppr fmeAppr : approvalRows) {
            convertTimeZoneForObject(fmeAppr, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForFMEAging(List<FmeAging> fmeAgings) throws Exception{
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"prevActionDate", "actionDate"};
        for(FmeAging chAging : fmeAgings) {
            convertTimeZoneForObject(chAging, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForObject(Object source, String [] fieldNames, String timeZoneId) throws Exception {
        List<Method> sourceMethod = Arrays.stream(source.getClass().getMethods())
                .filter(s -> s.getReturnType().equals(Date.class) || (s.getParameterCount() == 1 && s.getParameterTypes()[0].equals(Date.class)))
                .collect(Collectors.toList());
        Map<String, Method> mapSourcePropToGetterMethod = getPropToMethod(fieldNames, sourceMethod,
                "get");
        Map<String, Method> mapTargetPropToSetterMethod = getPropToMethod(fieldNames, sourceMethod,
                "set");
        for(String fieldName : fieldNames) {
            Date date = (Date) mapSourcePropToGetterMethod.get(fieldName).invoke(source);
            date = dateUtils.convertToBuTimeZone(date, timeZoneId);
            mapTargetPropToSetterMethod.get(fieldName).invoke(source, date);
        }
    }

    public Map<String, Method> getPropToMethod(String [] properties, List<Method> methods, String methodType) {
        Map<String, Method> result = new HashMap<>();
        try {
            String methodName;
            methodType = methodType.substring(0, 3);
            for (String prop : properties) {
                for (Method method : methods) {
                    methodName = method.getName();
                    if (Objects.equals((methodType + prop).toLowerCase(), methodName.toLowerCase())) {
                        result.put(prop, method);
                        break;
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return result;
    }

}
