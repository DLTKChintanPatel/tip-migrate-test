// LINT_TAG 235AB8CEB3D0201C0D4940A424A39E2EC2A4961D41CD097A4538CA4C81941766
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardAssignedUsersDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardUserWebDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.SFEDashboardDAO;
import com.tiptech.tipqadatamodel.dao.TmCodeMaintDAO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardNcActivityResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardOperatorResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardRecentActivityResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSaveOperatorRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSkillsResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardWorkAssignmentsDataDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardWorkAssignmentsResponseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.SFEDashboardOperatorRequestDTO;
import com.tiptech.tipqaservices.dto.SFEDashboardRecentActivityRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardOperatorDataDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

//import com.tiptech.tipqadatamodel.dto.SFEDashboardSaveOperatorRequestDTO;

@Service(value = "SFEDashboardService")
@Scope("singleton")
public class SFEDashboardService {
    final static Logger LOGGER = LogManager.getLogger(SFEDashboardService.class);

    @Autowired
    private AccessControlDAO accessControlDAO; //NOPMD

    @Autowired
    GUserSettingsDAO gUserSettingsDAO;

    @Autowired
    private SessionFactory sessionFactory; //NOPMD

    @Autowired
    private GDashboardAssignedUsersDAO gDashboardAssignedUsersDAO; //NOPMD

    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO; //NOPMD

    @Autowired
    private ManufacturingPlanService manufacturingPlanService; //NOPMD

    @Autowired
    QueryDAO queryDAO;

    @Autowired
    private QueryService queryService; //NOPMD

    @Autowired
    private UserInfo userInfo; //NOPMD

    @Autowired
    GDashboardUserWebDAO gDashboardUserWebDAO;

    @Autowired
    BusinessUnitService businessUnitService;

    @Autowired
    SFEDashboardDAO sfeDashboardDAO;

    @Autowired
    TmCodeMaintDAO tmCodeMaintDAO;

    public SFEDashboardOperatorResponseDTO getOperatorStatus(SFEDashboardOperatorRequestDTO request) {
        SFEDashboardOperatorResponseDTO response = new SFEDashboardOperatorResponseDTO();
        Set<String> alreadyIncludedLoginId = new HashSet<>();
        List<SFEDashboardOperatorDataDTO> operatorList = new ArrayList<>();

        sfeDashboardDAO.getSFEDashboardOperatorListForSfeClock(request.getLoginid(), request.getBusinessUnit(), alreadyIncludedLoginId, operatorList);
        sfeDashboardDAO.getSFEDashboardOperatorListForNonSfeClock(request.getLoginid(), request.getBusinessUnit(), alreadyIncludedLoginId, operatorList);
        sfeDashboardDAO.getSFEDashboardOperatorListForOnlyOperator(request.getLoginid(), alreadyIncludedLoginId, operatorList);

        response.setSfeOperatorDataList(operatorList);
        return response;
    }
    public SFEDashboardRecentActivityResponseDTO getOperatorRecentActivity(SFEDashboardRecentActivityRequestDTO request) {
        SFEDashboardRecentActivityResponseDTO response = new SFEDashboardRecentActivityResponseDTO();
        response.setSfeRecentActivityDataList(sfeDashboardDAO.getSFEDashboardRecentActivityList(request.getLoginid(),
                request.getBusinessUnit(), request.getInterval()));
        return response;
    }

    public SFEDashboardNcActivityResponseDTO getOperatorNcActivity(SFEDashboardRecentActivityRequestDTO request) {
        SFEDashboardNcActivityResponseDTO response = new SFEDashboardNcActivityResponseDTO();
        response.setSfeNcActivityDataList(sfeDashboardDAO.getSFEDashboardNcActivityList(request.getLoginid(),
                request.getBusinessUnit(), request.getInterval()));
        return response;
    }

    public SFEDashboardSkillsResponseDTO getOperatorSkills(SFEDashboardRecentActivityRequestDTO request) {
        SFEDashboardSkillsResponseDTO response = new SFEDashboardSkillsResponseDTO();
        response.setSfeSkillsDataList(sfeDashboardDAO.getSFEDashboardSkillsList(request.getLoginid(), request.getBusinessUnit()));
        return response;
    }

    public SFEDashboardWorkAssignmentsResponseDTO getWorkAssignments(SFEDashboardOperatorRequestDTO request) {
        SFEDashboardWorkAssignmentsResponseDTO response = new SFEDashboardWorkAssignmentsResponseDTO();
        List<SFEDashboardWorkAssignmentsDataDTO> workAssignmentsList = sfeDashboardDAO.getSFEDashboardWorkAssignmentsList(request.getLoginid(),request.getBusinessUnit(),request.getInterval());
        List<SFEDashboardWorkAssignmentsDataDTO> assignmentListContainsSingleRowForSameOpStep = getAssignmentListWithCommaSeparetedSkillLevelsForSameOpSteps(workAssignmentsList);
        response.setSfeWorkAssignmentsDataList(assignmentListContainsSingleRowForSameOpStep);
        return response;
    }

    public BaseDTO saveSfeOperator(SFEDashboardSaveOperatorRequestDTO request) throws SQLException {
        BaseDTO response = new BaseDTO();
        sfeDashboardDAO.saveSfeOperator(request);
        return response;
    }

    public List<SFEDashboardWorkAssignmentsDataDTO> getAssignmentListWithCommaSeparetedSkillLevelsForSameOpSteps(List<SFEDashboardWorkAssignmentsDataDTO> workAssignmentsList) {
        Map<String, SFEDashboardWorkAssignmentsDataDTO> assignmentRowForSameOpStepsWithDifferentSkills = new HashMap<>();
        if (workAssignmentsList != null) {
            for (SFEDashboardWorkAssignmentsDataDTO workAssignmentsData : workAssignmentsList) {
                String key = workAssignmentsData.getWorkOrder() + "#" + workAssignmentsData.getOperationCode() + "#" +
                        workAssignmentsData.getStepOrder() + "#" +  workAssignmentsData.getStepOrderSub() + "#" +
                        workAssignmentsData.getBusinessUnit();

                if (assignmentRowForSameOpStepsWithDifferentSkills.containsKey(key)) {
                    String skillFromMap = assignmentRowForSameOpStepsWithDifferentSkills.get(key).getSkillsRequired();
                    String skillFromData = workAssignmentsData.getSkillsRequired();
                    if (!StringHelper.isNullorEmpty(skillFromMap) && !StringHelper.isNullorEmpty(skillFromData)) {
                        workAssignmentsData.setSkillsRequired(skillFromMap + ", " + skillFromData);
                    } else if (!StringHelper.isNullorEmpty(skillFromMap)) {
                        workAssignmentsData.setSkillsRequired(skillFromMap);
                    }
                }
                assignmentRowForSameOpStepsWithDifferentSkills.put(key, workAssignmentsData);
            }
            workAssignmentsList = assignmentRowForSameOpStepsWithDifferentSkills.values()
                    .stream().collect(Collectors.toList());
        }
        return workAssignmentsList;
    }
}
