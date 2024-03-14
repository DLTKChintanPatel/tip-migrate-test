// LINT_TAG 5AB19108628200C5ABD9F7EFE5E9B1138DABBCDAD86B1DB7849F2AFA481D9DEC
package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.InterfaceDAO;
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
import com.tiptech.tipqadatamodel.domain.GHostTrans;
import com.tiptech.tipqadatamodel.domain.GHostTransDisp;
import com.tiptech.tipqadatamodel.domain.GtCalRecord;
import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.domain.IpRecord;
import com.tiptech.tipqadatamodel.domain.NcAging;
import com.tiptech.tipqadatamodel.domain.NcAppr;
import com.tiptech.tipqadatamodel.domain.NcHoldRel;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RskAging;
import com.tiptech.tipqadatamodel.domain.RskAppr;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.SfeWorkOrderGroups;
import com.tiptech.tipqadatamodel.domain.SnCustomData;
import com.tiptech.tipqadatamodel.domain.SnSpecInstructions;
import com.tiptech.tipqadatamodel.domain.SrReceiver;
import com.tiptech.tipqadatamodel.dto.AmCompletionReportDTO;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import com.tiptech.tipqadatamodel.dto.CmListResultDTO;
import com.tiptech.tipqadatamodel.dto.DataSegmentExportDTO;
import com.tiptech.tipqadatamodel.dto.IpLotCertificationLetterReportDTO;
import com.tiptech.tipqadatamodel.dto.LinkedNcForLotCertLetterReportDTO;
import com.tiptech.tipqadatamodel.dto.ReceivingInspectionRecordReportDTO;
import com.tiptech.tipqadatamodel.dto.RiLotCertificationLetterReportResponseDTO;
import com.tiptech.tipqadatamodel.dto.RiTransactDTO;
import com.tiptech.tipqadatamodel.dto.SerialDTO;
import com.tiptech.tipqadatamodel.dto.SfeClockSubDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTravelerInProcessInspectionDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderTravelerTransactionSequencesDTO;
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
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service(value = "TimeZoneConvertService")
@Scope("singleton")
public class TimeZoneConvertService {

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private InterfaceDAO interfaceDAO;

    public String getBusinessUnitTimeZoneID() {
        return userInfo.getTimeZoneInfo().getTimeZone();
    }

    public String getBusinessUnitTimeZoneID(String businessUnit) {
        return businessUnitDAO.getBuTimeZone(businessUnit);
    }

    public void convertTimeZoneForApqListResultDTO(ApqListResultDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"apqDateCreat", "dateModified", "dateRiskCompleted", "processDateWp", "processDateAppr",
                "processDateWcl", "processDateCls", "dateCompleted", "taskPlanDateModified"};
        dateUtils.convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public ApqRecord convertTimeZoneForApqRecord(ApqRecord record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"apqDateCreat", "dateModified", "dateRiskCompleted", "processDateWp", "processDateAppr",
                "processDateWcl", "processDateCls"};
        ApqRecord copiedRecord = new ApqRecord();
        BeanUtils.copyProperties(record, copiedRecord);
        dateUtils.convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public ApqTypeHist convertTimeZoneForApqTypeHist(ApqTypeHist record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified", "nextRunDate"};
        ApqTypeHist copiedRecord = new ApqTypeHist();
        BeanUtils.copyProperties(record, copiedRecord);
        dateUtils.convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public ApqTaskPlan convertTimeZoneForApqTaskPlan(ApqTaskPlan record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        ApqTaskPlan copiedRecord = new ApqTaskPlan();
        BeanUtils.copyProperties(record, copiedRecord);
        dateUtils.convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public ApqAppr convertTimeZoneForApqAppr(ApqAppr record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        ApqAppr copiedRecord = new ApqAppr();
        BeanUtils.copyProperties(record, copiedRecord);
        dateUtils.convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public ApqAging convertTimeZoneForApqAging(ApqAging record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"actionDate", "prevActionDate"};
        ApqAging copiedRecord = new ApqAging();
        BeanUtils.copyProperties(record, copiedRecord);
        dateUtils.convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public AmRecord convertTimeZoneForAmRecord(AmRecord record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted", "dateModified"};
        AmRecord copiedRecord = new AmRecord();
        BeanUtils.copyProperties(record, copiedRecord);
        dateUtils.convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public AmResult convertTimeZoneForAmResult(AmResult record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"revisionDate"};
        AmResult copiedRecord = new AmResult();
        BeanUtils.copyProperties(record, copiedRecord);
        dateUtils.convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public void convertTimeZoneForAmRecordAndDescriptionDTO(AmRecordAndDescriptionDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted", "dateModified"};
        dateUtils.convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public AmType convertTimeZoneForAmType(AmType record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"revDate",};
        AmType copiedRecord = new AmType();
        BeanUtils.copyProperties(record, copiedRecord);
        dateUtils.convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public void convertTimeZoneForCorrect(List<Correct> records)  throws Exception{
        for(Correct record : records) {
            record = convertTimeZoneForCorrect(record);
        }
    }

    public Correct convertTimeZoneForCorrect(Correct correct)  throws Exception{
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"caDateCreat", "dateModified", "flwDateModified", "processDateDis", "processDateCca", "processDateAppr",
        "processDateFlw", "processDateCls"};
        Correct copiedRecord = new Correct();
        BeanUtils.copyProperties(correct, copiedRecord);
        dateUtils.convertToBuTimeZoneForObject(copiedRecord, fields, targetTimeZone);
        return copiedRecord;
    }

    public void convertTimeZoneForAmAuditToProcTabDTO(AmAuditToProcTabDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        dateUtils.convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmAuditToCommCodeTabDTO(AmAuditToCommCodeTabDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        dateUtils.convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmAuditToPgrpTabDTO(AmAuditToPgrpTabDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        dateUtils.convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmAuditToPartNumTabDTO(AmAuditToPartNumTabDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        dateUtils.convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAmCompletionReportDTO(AmCompletionReportDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted"};
        dateUtils.convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAuditScheduleDataDTO(auditScheduleDataDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted"};
        dateUtils.convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForAuditScheduleCalendarDataDTO(auditScheduleCalendarDataDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateStarted", "dateCompleted"};
        dateUtils.convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }

    public void convertTimeZoneForRiLotCertification(RiLotCertificationLetterReportResponseDTO reportDTO) throws Exception{
        String buTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateCompleted", "dateInsp", "shelfLifeExpire"};
        dateUtils.convertToBuTimeZoneForObject(reportDTO, fields, buTimeZone);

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

    public List<RiRecord> convertTimeZoneForRiRecords(List<RiRecord> riRecords) throws Exception {
        List<RiRecord> response = new ArrayList<>();
        for(RiRecord riRecord : riRecords) {
            response.add(convertTimeZoneForRiRecord(riRecord));
        }
        return response;
    }

    public RiRecord convertTimeZoneForRiRecord(RiRecord riRecord)  throws Exception{
        RiRecord convertedRiRecord = new RiRecord();
        String buTimeZone = getBusinessUnitTimeZoneID();
        BeanUtils.copyProperties(riRecord, convertedRiRecord);
        String [] fields = {"dateRec", "dateInsp", "dateCompleted", "dateCreated", "dateModified", "shelfLifeExpire", "srcDateInserted",};
        dateUtils.convertToBuTimeZoneForObject(convertedRiRecord, fields, buTimeZone);
        return convertedRiRecord;
    }

    public void convertTimeZoneForRiRecordDTO(List<ReceivingInspectionRecordReportDTO> riRecords) throws Exception{
        String buTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateRec", "dateInsp", "dateCompleted", "dateCreated", "dateModified", "shelfLifeExpire", "srcDateInserted",};

        for(ReceivingInspectionRecordReportDTO riRecord : riRecords) {
            dateUtils.convertToBuTimeZoneForObject(riRecord, fields, buTimeZone);
        }
    }

    public ArrayList<Nonconform> convertTimeZoneForNonConforms(List<Nonconform> nonconforms) throws Exception {
        ArrayList<Nonconform> convertedNonConform = new ArrayList<>();
        for(Nonconform nonconform : nonconforms) {
            convertedNonConform.add(convertTimeZoneForNonConform(nonconform));
        }
        return convertedNonConform;
    }

    public Nonconform convertTimeZoneForNonConform(Nonconform nonconform)  throws Exception{
        Nonconform convertedNonconform = new Nonconform();
        BeanUtils.copyProperties(nonconform, convertedNonconform);
        String buTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"ncDatePre", "ncDateDis", "ncDateCca", "ncDateAppr", "dateModified", "dateCheckedIn", "dateCheckedOut",
        "dateReleased"};
        dateUtils.convertToBuTimeZoneForObject(convertedNonconform, fields, buTimeZone);
        return convertedNonconform;
    }

    public List<IpRecord> convertTimeZoneForIpRecords(List<IpRecord> ipRecords)  throws Exception {
        List<IpRecord> convertedIpRecords = new ArrayList<>();
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"dateCompleted", "dateModified", "dateInsp"};
        for(IpRecord ipRecord : ipRecords) {
            IpRecord copiedIpRecord = new IpRecord();
            BeanUtils.copyProperties(ipRecord, copiedIpRecord);
            dateUtils.convertToBuTimeZoneForObject(copiedIpRecord, fields, timeZoneId);
            convertedIpRecords.add(copiedIpRecord);
        }
        return convertedIpRecords;
    }

    public GtMaster convertTimeZoneGTMaster(GtMaster gtMaster) throws Exception {
        GtMaster convertedGtMaster = new GtMaster();
        BeanUtils.copyProperties(gtMaster, convertedGtMaster);
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"statusCodeDate", "invDate", "invPostDate", "dateModified"};
        dateUtils.convertToBuTimeZoneForObject(convertedGtMaster, fields, timeZoneId);
        return convertedGtMaster;
    }

    public ChIdentification convertTimeZoneForChIdentification(ChIdentification chIdentification)  throws Exception {
        ChIdentification convertedChIdentification = new ChIdentification();
        BeanUtils.copyProperties(chIdentification, convertedChIdentification);
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"chDateCreat", "chDateAware", "dateModified", "processDateNew", "processDateWc", "processDateWe",
        "processDateWa", "processDateWca", "processDateWcl", "nextEscDate"};
        dateUtils.convertToBuTimeZoneForObject(convertedChIdentification, fields, timeZoneId);
        return convertedChIdentification;
    }

    public List<CalineD> convertTimeZoneForCaLine(List<CalineD> calineDList) throws Exception {
        List<CalineD> convertedCaLineDList = new ArrayList<>();
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"revisedDate", "dateEraComplete", "dateContainComplete", "dateContainmentDue"};
        for(CalineD calineD : calineDList) {
            CalineD copiedCalineD = new CalineD();
            BeanUtils.copyProperties(calineD, copiedCalineD);
            dateUtils.convertToBuTimeZoneForObject(copiedCalineD, fields, timeZoneId);
            convertedCaLineDList.add(copiedCalineD);
        }
        return convertedCaLineDList;
    }

    public List<CaAging> convertTimeZoneForCaActionHistory(List<CaAging> caAgingList) throws Exception {
        List<CaAging> convertedCaAgingList = new ArrayList<>();
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"prevActionDate", "actionDate"};
        for(CaAging caAging : caAgingList) {
            CaAging copiedCaAging = new CaAging();
            BeanUtils.copyProperties(caAging, copiedCaAging);
            dateUtils.convertToBuTimeZoneForObject(copiedCaAging, fields, timeZoneId);
            convertedCaAgingList.add(copiedCaAging);
        }
        return convertedCaAgingList;
    }

    public List<ChAging> convertTimeZoneForChAging(List<ChAging> chAgingList) throws Exception {
        List<ChAging> convertedChagingList = new ArrayList<>();
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"prevActionDate", "actionDate"};
        for(ChAging chAging : chAgingList) {
            ChAging copiedChAging = new ChAging();
            BeanUtils.copyProperties(chAging, copiedChAging);
            dateUtils.convertToBuTimeZoneForObject(copiedChAging, fields, timeZoneId);
            convertedChagingList.add(copiedChAging);
        }
        return convertedChagingList;
    }

    public List<ChAppr> convertTimeZoneForChAppr(List<ChAppr> chApprList) throws Exception {
        List<ChAppr> convertedChApprList = new ArrayList<>();
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        for(ChAppr chAppr : chApprList) {
            ChAppr copiedChAppr = new ChAppr();
            BeanUtils.copyProperties(chAppr, copiedChAppr);
            dateUtils.convertToBuTimeZoneForObject(copiedChAppr, fields, timeZoneId);
            convertedChApprList.add(copiedChAppr);
        }
        return convertedChApprList;
    }

    public List<NcAppr> convertTimeZoneForNcAppr(List<NcAppr> ncApprs) throws Exception {
        List<NcAppr> convertedNcApprs = new ArrayList<>();
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        for(NcAppr ncAppr : ncApprs) {
            NcAppr copiedNcAppr = new NcAppr();
            BeanUtils.copyProperties(ncAppr, copiedNcAppr);
            dateUtils.convertToBuTimeZoneForObject(copiedNcAppr, fields, timeZoneId);
            convertedNcApprs.add(copiedNcAppr);
        }
        return convertedNcApprs;
    }

    public ArrayList<NcAging> convertTimeZoneForNcAging(ArrayList<NcAging> ncAgingList) throws Exception{
        ArrayList<NcAging> convertedNcAgingList = new ArrayList<>();
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"prevActionDate", "actionDate"};
        for(NcAging ncAging : ncAgingList) {
            NcAging copiedNcAging = new NcAging();
            BeanUtils.copyProperties(ncAging, copiedNcAging);
            dateUtils.convertToBuTimeZoneForObject(copiedNcAging, fields, timeZoneId);
            convertedNcAgingList.add(copiedNcAging);
        }
        return convertedNcAgingList;
    }

    public List<SrReceiver> convertTimeZoneForSrReceiver(List<SrReceiver> srReceiverList) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"scheduleDate", "dateOrgPromised"};
        List<SrReceiver> receiverListWithUpdatedTimeZone = new ArrayList<>();
        for(SrReceiver srReceiver : srReceiverList) {
            SrReceiver copiedReceiver = new SrReceiver();
            BeanUtils.copyProperties(srReceiver, copiedReceiver);
            dateUtils.convertToBuTimeZoneForObject(copiedReceiver, fields, timeZoneId);
            receiverListWithUpdatedTimeZone.add(copiedReceiver);
        }
        return receiverListWithUpdatedTimeZone;
    }

    public void convertTimeZoneForTravelerIPDto(List<WorkOrderTravelerInProcessInspectionDTO> travelerIpDto) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"opDate"};
        for(WorkOrderTravelerInProcessInspectionDTO traveler : travelerIpDto) {
            dateUtils.convertToBuTimeZoneForObject(traveler, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForTravelerTransaction(List<WorkOrderTravelerTransactionSequencesDTO> transactionList)  throws Exception{
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"opDate"};
        for(WorkOrderTravelerTransactionSequencesDTO transaction : transactionList) {
            dateUtils.convertToBuTimeZoneForObject(transaction, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForSfeClock(List<SfeClockSubDTO> sfeClockSubDTO)  throws Exception{
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"clockInOutTime"};
        for(SfeClockSubDTO sfeClock : sfeClockSubDTO) {
            dateUtils.convertToBuTimeZoneForObject(sfeClock, fields, timeZoneId);
        }
    }

    public List<SnSpecInstructions> convertTimeZoneForSpecInstruction(List<SnSpecInstructions> specificInstructionList) throws Exception{
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        List<SnSpecInstructions> instListWithUpdatedTimeZone = new ArrayList<>();
        for(SnSpecInstructions specInstructions : specificInstructionList) {
            SnSpecInstructions updatedInst = new SnSpecInstructions();
            BeanUtils.copyProperties(specInstructions, updatedInst);
            dateUtils.convertToBuTimeZoneForObject(updatedInst, fields, timeZoneId);
            instListWithUpdatedTimeZone.add(updatedInst);
        }
        return instListWithUpdatedTimeZone;
    }

    public FmeRecord convertTimeZoneForFME(FmeRecord fmeRecord) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"fmeDateCreat", "dateModified", "processDateWp", "processDateAppr", "processDateWcl", "processDateCls"};
        FmeRecord fmeRecordWithUpdatedTimeZone = new FmeRecord();
        BeanUtils.copyProperties(fmeRecord, fmeRecordWithUpdatedTimeZone);
        dateUtils.convertToBuTimeZoneForObject(fmeRecordWithUpdatedTimeZone, fields, timeZoneId);
        return fmeRecordWithUpdatedTimeZone;
    }

    public List<FmeAppr> convertTimeZoneForFMEApprovals(List<FmeAppr> approvalRows) throws Exception {
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        List<FmeAppr> approvalRowsWithUpdatedTimeZone = new ArrayList<>();
        for(FmeAppr fmeAppr : approvalRows) {
            FmeAppr updatedApprovalRow = new FmeAppr();
            BeanUtils.copyProperties(fmeAppr, updatedApprovalRow);
            dateUtils.convertToBuTimeZoneForObject(updatedApprovalRow, fields, timeZoneId);
            approvalRowsWithUpdatedTimeZone.add(updatedApprovalRow);
        }
        return approvalRowsWithUpdatedTimeZone;
    }

    public List<FmeAging> convertTimeZoneForFMEAging(List<FmeAging> fmeAgings) throws Exception{
        String timeZoneId = getBusinessUnitTimeZoneID();
        String [] fields = {"prevActionDate", "actionDate"};
        List<FmeAging> agingsWithUpdatedTimeZone = new ArrayList<>();
        for(FmeAging fmeAging : fmeAgings) {
            FmeAging updatedAging = new FmeAging();
            BeanUtils.copyProperties(fmeAging, updatedAging);
            dateUtils.convertToBuTimeZoneForObject(updatedAging, fields, timeZoneId);
            agingsWithUpdatedTimeZone.add(updatedAging);
        }
        return agingsWithUpdatedTimeZone;
    }

    public List<ChCustomData> convertTimeZoneForChCustomData(List<ChCustomData> chCustomDataList) throws Exception {
        String [] fields = {"dateValue", "startTime", "endTime", "dateModified"};
        String timeZoneId = getBusinessUnitTimeZoneID();
        List<ChCustomData> customDataWithUpdatedTimeZone = new ArrayList<>();
        for(ChCustomData chCustomData : chCustomDataList) {
            ChCustomData updatedCustomData = new ChCustomData();
            BeanUtils.copyProperties(chCustomData, updatedCustomData);
            dateUtils.convertToBuTimeZoneForObject(updatedCustomData, fields, timeZoneId);
            customDataWithUpdatedTimeZone.add(updatedCustomData);
        }
        return customDataWithUpdatedTimeZone;
    }

    public void convertTimeZoneForGtMaster(GtMaster gtMaster, String timeZoneId) throws Exception{
        String []fields = {"lastCalDate", "statusCodeDate", "lastActivityDate", "contractPostDate", "invDate", "invPostDate","hostLastImportDate"};
        dateUtils.convertToUTCTimeZoneForObject(gtMaster, fields, timeZoneId);
    }

    public void convertTimeZoneForSrReceiver(SrReceiver srReceiver, String timeZoneId) throws Exception {
        String [] fields = {"scheduleDate", "dateOrgPromised"};
        dateUtils.convertToUTCTimeZoneForObject(srReceiver, fields, timeZoneId);
    }

    public void convertTimeZoneForGtCalRecord(GtCalRecord gtCalRecord, String timeZoneId) throws Exception {
        String fields[] = {"startDate", "completeDate", "calDueDate", "nextCalDate"};
        dateUtils.convertToUTCTimeZoneForObject(gtCalRecord, fields, timeZoneId);
    }

    public void convertTimeZoneForCmListResultDTO(CmListResultDTO record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"cmDateCreat", "dateModified", "processDateWp", "processDateAppr",
                "processDateWcl", "processDateCls", "dateCompleted", "taskPlanDateModified"};
        dateUtils.convertToBuTimeZoneForObject(record, fields, targetTimeZone);
    }
    public CmRecord convertTimeZoneForCmRecord(CmRecord record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"cmDateCreat", "dateModified", "processDateWp", "processDateAppr",
                "processDateWcl", "processDateCls"};
        CmRecord updatedCmRecord = new CmRecord();
        BeanUtils.copyProperties(record, updatedCmRecord);
        dateUtils.convertToBuTimeZoneForObject(updatedCmRecord, fields, targetTimeZone);
        return updatedCmRecord;
    }

    public CmAppr convertTimeZoneForCmAppr(CmAppr record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        CmAppr updatedRecord = new CmAppr();
        BeanUtils.copyProperties(record, updatedRecord);
        dateUtils.convertToBuTimeZoneForObject(updatedRecord, fields, targetTimeZone);
        return updatedRecord;
    }

    public CmAging convertTimeZoneForCmAging(CmAging record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"actionDate", "prevActionDate"};
        CmAging updatedRecord = new CmAging();
        BeanUtils.copyProperties(record, updatedRecord);
        dateUtils.convertToBuTimeZoneForObject(updatedRecord, fields, targetTimeZone);
        return updatedRecord;
    }

    public RskRecord convertTimeZoneForRskRecord(RskRecord record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"rskDateCreat", "dateModified", "processDateWp", "processDateAppr",
                "processDateWcl", "processDateCls"};
        RskRecord updatedRecord = new RskRecord();
        BeanUtils.copyProperties(record, updatedRecord);
        dateUtils.convertToBuTimeZoneForObject(updatedRecord, fields, targetTimeZone);
        return updatedRecord;
    }

    public RskAppr convertTimeZoneForRskAppr(RskAppr record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"datetimeAppr"};
        RskAppr updatedRecord = new RskAppr();
        BeanUtils.copyProperties(record, updatedRecord);
        dateUtils.convertToBuTimeZoneForObject(updatedRecord, fields, targetTimeZone);
        return updatedRecord;
    }

    public RskAging convertTimeZoneForRskAging(RskAging record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"actionDate", "prevActionDate"};
        RskAging updatedRecord = new RskAging();
        BeanUtils.copyProperties(record, updatedRecord);
        dateUtils.convertToBuTimeZoneForObject(updatedRecord, fields, targetTimeZone);
        return updatedRecord;
    }

    public NcHoldRel convertTimeZoneForNcHoldRel(NcHoldRel record) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified"};
        NcHoldRel updatedRecord = new NcHoldRel();
        BeanUtils.copyProperties(record, updatedRecord);
        dateUtils.convertToBuTimeZoneForObject(updatedRecord, fields, targetTimeZone);
        return updatedRecord;
    }

    public void convertTimeZoneForGHostTrans(GHostTrans gHostTrans) throws Exception {
        String timeZoneId = interfaceDAO.getTimeZoneFromInterfaceProfile(gHostTrans.getBusinessUnit());
        String []fields = {"dateCompleted", "dateModified"};
        if (!StringHelper.isNullorEmpty(timeZoneId)) {
            dateUtils.convertToBuTimeZoneForObject(gHostTrans, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForGHostTransDisp(GHostTransDisp gHostTransDisp) throws Exception {
        String timeZoneId = interfaceDAO.getTimeZoneFromInterfaceProfile(gHostTransDisp.getBusinessUnit());
        String []fields = {"shelfLifeExpire", "dateModified"};
        if (!StringHelper.isNullorEmpty(timeZoneId)) {
            dateUtils.convertToBuTimeZoneForObject(gHostTransDisp, fields, timeZoneId);
        }
    }

    public void convertTimeZoneForSnCustomData(SnCustomData snCustomData) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String[] fields = {"dateValue"};
        dateUtils.convertToBuTimeZoneForObject(snCustomData, fields, targetTimeZone);
    }

    public void convertTimeZoneForDataSegmentExport(DataSegmentExportDTO dataSegmentExport)  throws Exception{
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"opDateTime", "dateVal", "timeLapseDateTimeRowCompletionDate", "startTime", "endTime"};
        dateUtils.convertToBuTimeZoneForObject(dataSegmentExport, fields, targetTimeZone);
    }

    public void convertTimeZoneForGroupData(SfeWorkOrderGroups sfeWorkOrderGroups) throws Exception {
        String targetTimeZone = getBusinessUnitTimeZoneID();
        String [] fields = {"dateModified", "startDateTime", "stopDateTime"};
        dateUtils.convertToBuTimeZoneForObject(sfeWorkOrderGroups, fields, targetTimeZone);
    }

    public void convertTimeZoneForIpLotCertificationLetter(IpLotCertificationLetterReportDTO reportDTO) throws Exception{
        String buTimeZone = getBusinessUnitTimeZoneID();
        dateUtils.convertToBuTimeZone(reportDTO.getDateCompleted(), buTimeZone);
        dateUtils.convertToBuTimeZone(reportDTO.getDateInsp(), buTimeZone);

        List<LinkedNcForLotCertLetterReportDTO> ipAssociatedNcList = reportDTO.getIpAssociatedNcList();
        if(ipAssociatedNcList != null) {
            for(LinkedNcForLotCertLetterReportDTO ncReportDto : ipAssociatedNcList) {
                ncReportDto.setNcDateCreat(dateUtils.convertToBuTimeZone(ncReportDto.getNcDateCreat(), buTimeZone));
            }
        }
        List<SerialDTO> ipTransactionList = reportDTO.getIpTransactionList();
        if(ipTransactionList != null) {
            for(SerialDTO ipTransactDTO : ipTransactionList) {
                ipTransactDTO.setDateTransact(dateUtils.convertToBuTimeZone(ipTransactDTO.getDateTransact(), buTimeZone));
            }
        }
    }
}
