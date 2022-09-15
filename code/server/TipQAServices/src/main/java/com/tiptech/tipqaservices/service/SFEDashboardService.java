// LINT_TAG 67B1CB5D5997CE74326C33B95DEEB28C576A53E52F050EA716D2E56156723043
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
import com.tiptech.tipqadatamodel.dto.FindFormSkillPersonnelRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardNcActivityResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardOperatorResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardRecentActivityResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSaveOperatorRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSkillsResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardWorkAssignmentsResponseDTO;
import com.tiptech.tipqadatamodel.dto.SkillPersonnelDataDTO;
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
import java.util.HashSet;
import java.util.List;
import java.util.Set;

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
        response.setSfeWorkAssignmentsDataList(sfeDashboardDAO.getSFEDashboardWorkAssignmentsList(request.getLoginid(),request.getBusinessUnit(),request.getInterval()));
        return response;
    }

    public BaseDTO saveSfeOperator(SFEDashboardSaveOperatorRequestDTO request) throws SQLException {
        BaseDTO response = new BaseDTO();
        boolean isOperatorExist = true;
        if (!StringHelper.isNullorEmpty(request.getOperator())) {
            FindFormSkillPersonnelRequestDTO skillPersonnelRequestDTO = new FindFormSkillPersonnelRequestDTO();
            skillPersonnelRequestDTO.setBusinessUnit(request.getBusinessUnit());
            skillPersonnelRequestDTO.setFromSfeDashboard(request.isFromSfeDashboard());
            List<SkillPersonnelDataDTO> skillPersonnelDataList = tmCodeMaintDAO.getSkillPersonnelList(skillPersonnelRequestDTO);
            isOperatorExist = skillPersonnelDataList.stream().map(SkillPersonnelDataDTO::getLoginId).toList().contains(request.getOperator());
        }
        if (!isOperatorExist) {
            response.setMessage("INVALID_LOGINID");
        } else {
            sfeDashboardDAO.saveSfeOperator(request);
        }
        return response;
    }

}
