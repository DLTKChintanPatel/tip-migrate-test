package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AdvProductQualityDAO;
import com.tiptech.tipqadatamodel.dao.ApqTypeDAO;
import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.ChangeManagementDAO;
import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.domain.ApqRecord;
import com.tiptech.tipqadatamodel.domain.ApqTaskPlan;
import com.tiptech.tipqadatamodel.domain.ApqTypeHist;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
import com.tiptech.tipqadatamodel.domain.CmRecord;
import com.tiptech.tipqadatamodel.domain.CmTaskPlan;
import com.tiptech.tipqadatamodel.domain.CmTypeHist;
import com.tiptech.tipqadatamodel.domain.Correct;
import com.tiptech.tipqadatamodel.domain.NcTaskPlan;
import com.tiptech.tipqadatamodel.domain.Nonconform;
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
    private BusinessUnitService businessUnitService;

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
        System.out.println("🔔 sendTaskPlanAssigneeEmailForApq CALLED at " + new java.util.Date());
        System.out.println("📊 Number of task plans in request: " + request.getApqTaskPlans().size());

        List<ApqTaskPlan> selectedTaskPlansForAssignedEmail = request.getApqTaskPlans();
        ApqRecord apqRecord = advProductQualityDAO.getApqRecordByApqSn(request.getApqTaskPlans().get(0).getApqsn(), request.getApqTaskPlans().get(0).getBusinessUnit());

        if (apqRecord == null) {
            return;
        }

        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(apqRecord.getBusinessUnit());
        ApqTypeHist apqTypeHistObj = apqTypeDAO.getApqTypeHist(apqRecord.getApqType(), apqRecord.getTypeRev(), businessUnitList);

        if (apqTypeHistObj != null && "T".equals(apqTypeHistObj.getSendTaskEmailAssigned())) {

            selectedTaskPlansForAssignedEmail.sort(Comparator.comparing(ApqTaskPlan::getTaskSequence, Comparator.nullsLast(Comparator.naturalOrder())).thenComparing(ApqTaskPlan::getTaskCode));
            selectedTaskPlansForAssignedEmail.stream().collect(groupingBy(ApqTaskPlan::getAssignTo)).forEach((assignTo, apqTaskPlanGroup) -> {
                List<String> taskCodeList = new ArrayList<>();
                for (ApqTaskPlan apqTaskPlan : apqTaskPlanGroup) {
                    taskCodeList.add(apqTaskPlan.getTaskCode());
                }
                System.out.println("✉️ SENDING EMAIL to: " + assignTo + " for tasks: " + taskCodeList);
                System.out.println("📧 Template: " + apqTypeHistObj.getNotiTempltAssigned());
                notificationTemplateService.sendSingleTaskPlanEmailForApq(apqRecord, apqTypeHistObj.getNotiTempltAssigned(), assignTo, taskCodeList);
                System.out.println("✅ Email sent successfully");
            });
        }
    }

    public void sendTaskPlanAssigneeEmailForCm(TaskPlanEmailRequestDTO request) {
        System.out.println("🔔 sendTaskPlanAssigneeEmailForCm CALLED at " + new java.util.Date());
        System.out.println("📊 Number of task plans in request: " + request.getCmTaskPlans().size());

        List<CmTaskPlan> selectedTaskPlansForAssignedEmail = request.getCmTaskPlans();
        long cmsn = request.getCmTaskPlans().get(0).getCmsn();
        String businessUnit = request.getCmTaskPlans().get(0).getBusinessUnit();

        System.out.println("🔍 Fetching CM record: cmsn=" + cmsn + ", businessUnit=" + businessUnit);
        CmRecord cmRecord = changeManagementDAO.getCmRecordByCmsn(cmsn, businessUnit);

        if (cmRecord == null) {
            System.out.println("❌ ERROR: CM Record is NULL! Cannot send email.");
            return;
        }

        System.out.println("✅ CM Record found: cmNumber=" + cmRecord.getCmnumber() + ", cmType=" + cmRecord.getCmType());

        List<String> businessUnitList = businessUnitService.getChildParentBusinessUnitList(cmRecord.getBusinessUnit());
        CmTypeHist cmTypeHistObj = cmTypeDAO.getCmTypeHistByRevision(cmRecord.getCmType(), cmRecord.getTypeRev(), businessUnitList);

        System.out.println("📋 CM Type: " + (cmTypeHistObj != null ? "Found" : "NULL"));

        if (cmTypeHistObj != null && "T".equals(cmTypeHistObj.getSendTaskEmailAssigned())) {

            selectedTaskPlansForAssignedEmail.sort(Comparator.comparing(CmTaskPlan::getTaskSequence, Comparator.nullsLast(Comparator.naturalOrder())).thenComparing(CmTaskPlan::getTaskCode));
            selectedTaskPlansForAssignedEmail.stream().collect(groupingBy(CmTaskPlan::getAssignTo)).forEach((assignTo, cmTaskPlanGroup) -> {
                List<String> taskCodeList = new ArrayList<>();
                for (CmTaskPlan cmTaskPlan : cmTaskPlanGroup) {
                    taskCodeList.add(cmTaskPlan.getTaskCode());
                }
                System.out.println("✉️ SENDING EMAIL to: " + assignTo + " for tasks: " + taskCodeList);
                System.out.println("📧 Template: " + cmTypeHistObj.getNotiTempltAssigned());
                notificationTemplateService.sendSingleTaskPlanEmailForCm(cmRecord, cmTypeHistObj.getNotiTempltAssigned(), assignTo, taskCodeList);
                System.out.println("✅ Email sent successfully");
            });
        }
    }

}
