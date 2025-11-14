package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CaTypeDAO;
import com.tiptech.tipqadatamodel.dao.CorrectiveActionDAO;
import com.tiptech.tipqadatamodel.dao.NcTypeDAO;
import com.tiptech.tipqadatamodel.dao.NonconformanceDAO;
import com.tiptech.tipqadatamodel.domain.CaTaskPlan;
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

    public BaseDTO sendEmailsForTaskPlans(TaskPlanEmailRequestDTO request) {
        BaseDTO response = new BaseDTO();


        if (!ListUtils.isListNullOrEmpty(request.getNcTaskPlans())) {
            sendTaskPlanAssigneeEmailForNc(request);
        }

        if (!ListUtils.isListNullOrEmpty(request.getCaTaskPlans())) {
            sendTaskPlanAssigneeEmailForCa(request);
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

}
