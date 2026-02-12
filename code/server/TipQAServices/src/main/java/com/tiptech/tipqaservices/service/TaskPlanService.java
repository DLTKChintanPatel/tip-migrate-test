package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AdvProductQualityDAO;
import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.ChangeManagementDAO;
import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.DMDocumentDAO;
import com.tiptech.tipqadatamodel.dao.DMTypeDAO;
import com.tiptech.tipqadatamodel.dao.FailureModeEffectsDAO;
import com.tiptech.tipqadatamodel.dao.FmeTypeDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.dao.RiskManagementDAO;
import com.tiptech.tipqadatamodel.dao.RskTypeDAO;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmTaskPlan;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.DmDocument;
import com.tiptech.tipqadatamodel.domain.DmTypeHist;
import com.tiptech.tipqadatamodel.domain.FmeRecord;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlan;
import com.tiptech.tipqadatamodel.domain.FmeTypeHist;
import com.tiptech.tipqadatamodel.domain.GTaskPlan;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.RskRecord;
import com.tiptech.tipqadatamodel.domain.RskTaskPlan;
import com.tiptech.tipqadatamodel.domain.RskTypeHist;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaTypeHistDTO;
import com.tiptech.tipqadatamodel.dto.NcTypeHistDTO;
import com.tiptech.tipqaservices.dto.TaskPlanEmailRequestDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import com.tiptech.tipqadatamodel.util.ListUtils;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

import static java.util.stream.Collectors.groupingBy;

@Service(value = "TaskPlanService")
@Scope("singleton")
public class TaskPlanService {

    @Autowired
    private NotificationTemplateService notificationTemplateService;

    @Autowired
    private NonconformanceDAO nonconformanceDAO;

    @Autowired
    private NcTypeDAO ncTypeDAO;

    @Autowired
    private CorrectiveActionDAO correctiveActionDAO;

    @Autowired
    private CaTypeDAO caTypeDAO;

    @Autowired
    private AdvProductQualityDAO advProductQualityDAO;

    @Autowired
    private ApqTypeDAO apqTypeDAO;

    @Autowired
    private ChangeManagementDAO changeManagementDAO;

    @Autowired
    private CmTypeDAO cmTypeDAO;

    @Autowired
    private RiskManagementDAO riskManagementDAO;

    @Autowired
    private RskTypeDAO rskTypeDAO;

    @Autowired
    private FailureModeEffectsDAO failureModeEffectsDAO;

    @Autowired
    private FmeTypeDAO fmeTypeDAO;

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DMDocumentService dmDocumentService;

    @Autowired
    private DMDocumentDAO dmDocumentDAO;

    @Autowired
    private DMTypeDAO dmTypeDAO;

    public BaseDTO sendEmailsForTaskPlans(TaskPlanEmailRequestDTO request) {
        BaseDTO response = new BaseDTO();


        if (!ListUtils.isListNullOrEmpty(request.getNcTaskPlans())) {
            sendTaskPlanAssigneeEmailForNc(request);
        }

        if (!ListUtils.isListNullOrEmpty(request.getCaTaskPlans())) {
            sendTaskPlanAssigneeEmailForCa(request);
        }

        if (!ListUtils.isListNullOrEmpty(request.getApqTaskPlans())) {
            sendTaskPlanAssigneeEmailForApq(request);
        }

        if (!ListUtils.isListNullOrEmpty(request.getCmTaskPlans())) {
            sendTaskPlanAssigneeEmailForCm(request);
        }

        if (!ListUtils.isListNullOrEmpty(request.getRskTaskPlans())) {
            sendTaskPlanAssigneeEmailForRsk(request);
        }

        if (!ListUtils.isListNullOrEmpty(request.getFmeTaskPlans())) {
            sendTaskPlanAssigneeEmailForFme(request);
        }

        if (!ListUtils.isListNullOrEmpty(request.getDmTaskPlans())) {
            sendTaskPlanAssigneeEmailForDm(request);
        }

        return response;
    }

    public void sendTaskPlanAssigneeEmailForNc(TaskPlanEmailRequestDTO request) {
        List<NcTaskPlan> selectedTaskPlansForAssignedEmail = request.getNcTaskPlans();

        Nonconform ncRecord = nonconformanceDAO.getNonconformance(request.getNcTaskPlans().get(0).getNcsn(), request.getNcTaskPlans().get(0).getBusinessUnit());

        NcTypeHistDTO ncTypeHistObj = ncTypeDAO.getNcTypeHistForBu(ncRecord.getNcType(), ncRecord.getNcTypeRev(), ncRecord.getBusinessUnit());

        if ("T".equals(ncTypeHistObj.getSendTaskEmailAssigned())
                && (("P".equals(ncTypeHistObj.getStatusForTaskEmail()) && !"WCL".equals(ncRecord.getNcStatus()))
                || ("W".equals(ncTypeHistObj.getStatusForTaskEmail()) && "WCL".equals(ncRecord.getNcStatus())))) {

            selectedTaskPlansForAssignedEmail.sort(Comparator.comparing(NcTaskPlan::getTaskSequence).thenComparing(NcTaskPlan::getTaskCode));
            selectedTaskPlansForAssignedEmail.stream().collect(groupingBy(NcTaskPlan::getAssignTo)).forEach((assignTo, ncTaskPlanGroup) -> {
                List<String> taskCodeList = new ArrayList<>();
                for (NcTaskPlan ncTaskPlan : ncTaskPlanGroup) {
                    taskCodeList.add(ncTaskPlan.getTaskCode());
                }
                notificationTemplateService.sendSingleTaskPlanEmailForNc(ncRecord, ncTypeHistObj.getNotiTempltAssigned(), assignTo, taskCodeList);
            });
        }
    }

    public void sendTaskPlanAssigneeEmailForCa(TaskPlanEmailRequestDTO request) {
        List<CaTaskPlan> selectedTaskPlansForAssignedEmail = request.getCaTaskPlans();
        Correct caRecord = correctiveActionDAO.getCaRecords(request.getCaTaskPlans().get(0).getBusinessUnit(), request.getCaTaskPlans().get(0).getCasn());

        if (caRecord == null) {
            return;
        }

        CaTypeHistDTO caTypeHistObj = caTypeDAO.getCaTypeHistDTO(caRecord.getCaType(), caRecord.getTypeRev(), List.of(caRecord.getBusinessUnit()));

        if (caTypeHistObj != null && "T".equals(caTypeHistObj.getSendTaskEmailAssigned())
                && (("P".equals(caTypeHistObj.getStatusForTaskEmail()) && !"WCL".equals(caRecord.getCaStatus()))
                || ("W".equals(caTypeHistObj.getStatusForTaskEmail()) && "WCL".equals(caRecord.getCaStatus())))) {

            selectedTaskPlansForAssignedEmail.sort(Comparator.comparing(CaTaskPlan::getTaskSequence, Comparator.nullsLast(Comparator.naturalOrder())).thenComparing(CaTaskPlan::getCorrectCode));
            selectedTaskPlansForAssignedEmail.stream().collect(groupingBy(CaTaskPlan::getAssignTo)).forEach((assignTo, caTaskPlanGroup) -> {
                List<String> taskCodeList = new ArrayList<>();
                for (CaTaskPlan caTaskPlan : caTaskPlanGroup) {
                    taskCodeList.add(caTaskPlan.getCorrectCode());
                }
                notificationTemplateService.sendSingleTaskPlanEmailForCa(caRecord, caTypeHistObj.getNotiTempltAssigned(), assignTo, taskCodeList);
            });
        }
    }

    public void sendTaskPlanAssigneeEmailForApq(TaskPlanEmailRequestDTO request) {
        List<ApqTaskPlan> selectedTaskPlansForAssignedEmail = request.getApqTaskPlans();
        ApqRecord apqRecord = advProductQualityDAO.getApqRecordByApqSn(request.getApqTaskPlans().get(0).getApqsn(), request.getApqTaskPlans().get(0).getBusinessUnit());

        if (apqRecord == null) {
            return;
        }

        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(apqRecord.getBusinessUnit());
        ApqTypeHist apqTypeHistObj = apqTypeDAO.getApqTypeHist(apqRecord.getApqType(), apqRecord.getTypeRev(), businessUnitList);

        if (apqTypeHistObj != null && "T".equals(apqTypeHistObj.getSendTaskEmailAssigned())
                && ((("P".equals(apqTypeHistObj.getStatusForTaskEmail()) || apqTypeHistObj.getStatusForTaskEmail() == null) && !"WCL".equals(apqRecord.getApqStatus()))
                || ("W".equals(apqTypeHistObj.getStatusForTaskEmail()) && "WCL".equals(apqRecord.getApqStatus())))) {

            selectedTaskPlansForAssignedEmail.sort(Comparator.comparing(ApqTaskPlan::getTaskSequence, Comparator.nullsLast(Comparator.naturalOrder())).thenComparing(ApqTaskPlan::getTaskCode));
            selectedTaskPlansForAssignedEmail.stream().collect(groupingBy(ApqTaskPlan::getAssignTo)).forEach((assignTo, apqTaskPlanGroup) -> {
                List<String> taskCodeList = new ArrayList<>();
                for (ApqTaskPlan apqTaskPlan : apqTaskPlanGroup) {
                    taskCodeList.add(apqTaskPlan.getTaskCode());
                }
                notificationTemplateService.sendSingleTaskPlanEmailForApq(apqRecord, apqTypeHistObj.getNotiTempltAssigned(), assignTo, taskCodeList);
            });
        }
    }

    public void sendTaskPlanAssigneeEmailForCm(TaskPlanEmailRequestDTO request) {
        List<CmTaskPlan> selectedTaskPlansForAssignedEmail = request.getCmTaskPlans();
        long cmsn = request.getCmTaskPlans().get(0).getCmsn();
        String businessUnit = request.getCmTaskPlans().get(0).getBusinessUnit();

        CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(cmsn, businessUnit);

        if (cmRecord == null) {
            return;
        }

        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(cmRecord.getBusinessUnit());
        CmTypeHist cmTypeHistObj = cmTypeDAO.getCmTypeHistByRevision(cmRecord.getCmType(), cmRecord.getTypeRev(), businessUnitList);

        if (cmTypeHistObj != null && "T".equals(cmTypeHistObj.getSendTaskEmailAssigned())) {

            selectedTaskPlansForAssignedEmail.sort(Comparator.comparing(CmTaskPlan::getTaskSequence, Comparator.nullsLast(Comparator.naturalOrder())).thenComparing(CmTaskPlan::getTaskCode));
            selectedTaskPlansForAssignedEmail.stream().collect(groupingBy(CmTaskPlan::getAssignTo)).forEach((assignTo, cmTaskPlanGroup) -> {
                List<String> taskCodeList = new ArrayList<>();
                for (CmTaskPlan cmTaskPlan : cmTaskPlanGroup) {
                    taskCodeList.add(cmTaskPlan.getTaskCode());
                }
                notificationTemplateService.sendSingleTaskPlanEmailForCm(cmRecord, cmTypeHistObj.getNotiTempltAssigned(), assignTo, taskCodeList);
            });
        }
    }

    public void sendTaskPlanAssigneeEmailForRsk(TaskPlanEmailRequestDTO request) {
        List<RskTaskPlan> selectedTaskPlansForAssignedEmail = request.getRskTaskPlans();
        long rsksn = request.getRskTaskPlans().get(0).getRsksn();
        String businessUnit = request.getRskTaskPlans().get(0).getBusinessUnit();

        RskRecord rskRecord = riskManagementDAO.getRskRecordByRskSn(rsksn, businessUnit);

        if (rskRecord == null) {
            return;
        }

        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(rskRecord.getBusinessUnit());
        RskTypeHist rskTypeHistObj = rskTypeDAO.getRskTypeHistByRevision(rskRecord.getRskType(), rskRecord.getTypeRev(), businessUnitList);

        if (rskTypeHistObj != null && "T".equals(rskTypeHistObj.getSendTaskEmailAssigned())) {

            selectedTaskPlansForAssignedEmail.sort(Comparator.comparing(RskTaskPlan::getTaskSequence, Comparator.nullsLast(Comparator.naturalOrder())).thenComparing(RskTaskPlan::getRisk));
            selectedTaskPlansForAssignedEmail.stream().collect(groupingBy(RskTaskPlan::getAssignTo)).forEach((assignTo, rskTaskPlanGroup) -> {
                List<String> taskCodeList = new ArrayList<>();
                for (RskTaskPlan rskTaskPlan : rskTaskPlanGroup) {
                    taskCodeList.add(rskTaskPlan.getRisk() != null ? rskTaskPlan.getRisk() : String.valueOf(rskTaskPlan.getTaskSequence()));
                }
                notificationTemplateService.sendSingleTaskPlanEmailForRsk(rskRecord, rskTypeHistObj.getNotiTempltAssigned(), assignTo, taskCodeList);
            });
        }
    }

    public void sendTaskPlanAssigneeEmailForFme(TaskPlanEmailRequestDTO request) {
        List<FmeTaskPlan> selectedTaskPlansForAssignedEmail = request.getFmeTaskPlans();
        long fmesn = request.getFmeTaskPlans().get(0).getFmesn();
        String businessUnit = request.getFmeTaskPlans().get(0).getBusinessUnit();

        FmeRecord fmeRecord = failureModeEffectsDAO.getFmeRecordByFmeSn(fmesn, businessUnit);

        if (fmeRecord == null) {
            return;
        }

        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(fmeRecord.getBusinessUnit());
        FmeTypeHist fmeTypeHistObj = fmeTypeDAO.getFmeTypeHist(fmeRecord.getFmeType(), fmeRecord.getTypeRev(), businessUnitList);

        if (fmeTypeHistObj != null && "T".equals(fmeTypeHistObj.getSendTaskEmailAssigned())) {

            selectedTaskPlansForAssignedEmail.sort(Comparator.comparing(FmeTaskPlan::getTaskSequence, Comparator.nullsLast(Comparator.naturalOrder())).thenComparing(FmeTaskPlan::getAction, Comparator.nullsLast(Comparator.naturalOrder())));
            selectedTaskPlansForAssignedEmail.stream().collect(groupingBy(FmeTaskPlan::getAssignTo)).forEach((assignTo, fmeTaskPlanGroup) -> {
                List<String> taskCodeList = new ArrayList<>();
                for (FmeTaskPlan fmeTaskPlan : fmeTaskPlanGroup) {
                    // Use item field if available, otherwise fall back to action or task sequence
                    String taskDescription = fmeTaskPlan.getItem() != null ? fmeTaskPlan.getItem() :
                                            (fmeTaskPlan.getAction() != null ? fmeTaskPlan.getAction() :
                                            String.valueOf(fmeTaskPlan.getTaskSequence()));
                    taskCodeList.add(taskDescription);
                }
                notificationTemplateService.sendSingleTaskPlanEmailForFme(fmeRecord, fmeTypeHistObj.getNotiTempltAssigned(), assignTo, taskCodeList);
            });
        }
    }

    public void sendTaskPlanAssigneeEmailForDm(TaskPlanEmailRequestDTO request) {
        List<GTaskPlan> selectedTaskPlansForAssignedEmail = request.getDmTaskPlans();

        if (ListUtils.isListNullOrEmpty(selectedTaskPlansForAssignedEmail)) {
            return;
        }

        long dmsn = selectedTaskPlansForAssignedEmail.get(0).getSn();
        String businessUnit = selectedTaskPlansForAssignedEmail.get(0).getBusinessUnit();

        DmDocument dmDocument = dmDocumentDAO.getDmDocument(businessUnit, dmsn);

        if (dmDocument == null) {
            return;
        }

        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(dmDocument.getBusinessUnit());
        DmTypeHist dmTypeHistObj = dmTypeDAO.getDmTypeHist(businessUnitList, dmDocument.getDmTypeCode());

        if (dmTypeHistObj != null && "T".equals(dmTypeHistObj.getSendTaskEmailAssigned())) {

            selectedTaskPlansForAssignedEmail.sort(Comparator.comparing(GTaskPlan::getTaskSequence, Comparator.nullsLast(Comparator.naturalOrder())).thenComparing(GTaskPlan::getTaskCode, Comparator.nullsLast(Comparator.naturalOrder())));
            selectedTaskPlansForAssignedEmail.stream().collect(groupingBy(GTaskPlan::getAssignTo)).forEach((assignTo, dmTaskPlanGroup) -> {
                List<String> taskCodeList = new ArrayList<>();
                for (GTaskPlan dmTaskPlan : dmTaskPlanGroup) {
                    taskCodeList.add(dmTaskPlan.getTaskCode() != null ? dmTaskPlan.getTaskCode() : String.valueOf(dmTaskPlan.getTaskSequence()));
                }
                notificationTemplateService.sendSingleTaskPlanEmailForDm(dmDocument, dmTypeHistObj.getNotiTempltAssigned(), assignTo, taskCodeList);
            });
        }
    }

}
