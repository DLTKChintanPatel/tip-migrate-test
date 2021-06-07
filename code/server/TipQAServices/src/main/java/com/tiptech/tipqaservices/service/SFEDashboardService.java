// LINT_TAG 1AFE7461F8EAB12648E4473438291EDC146D3EEC53D8508BE8CD5F6C9B916858
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardAssignedUsersDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardUserWebDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.SFEDashboardDAO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardNcActivityResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardOperatorResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardOperatorStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardRecentActivityResponseDTO;
//import com.tiptech.tipqadatamodel.dto.SFEDashboardSaveOperatorRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSaveOperatorRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSaveOperatorResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardSkillsResponseDTO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardWorkAssignmentsResponseDTO;
import com.tiptech.tipqaservices.dto.SFEDashboardOperatorRequestDTO;
import com.tiptech.tipqaservices.dto.SFEDashboardOperatorStatusDTO;
import com.tiptech.tipqaservices.dto.SFEDashboardRecentActivityRequestDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.sql.SQLException;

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



    public SFEDashboardOperatorResponseDTO getOperatorStatus(SFEDashboardOperatorRequestDTO request) {
        SFEDashboardOperatorResponseDTO response = new SFEDashboardOperatorResponseDTO();
        response.setSfeOperatorDataList(sfeDashboardDAO.getSFEDashboardOperatorList(request.getLoginid(), request.getBusinessUnit(),request.getInterval()));
        return response;
    }
    public SFEDashboardRecentActivityResponseDTO getOperatorRecentActivity(SFEDashboardRecentActivityRequestDTO request) {
        SFEDashboardRecentActivityResponseDTO response = new SFEDashboardRecentActivityResponseDTO();
        response.setSfeRecentActivityDataList(sfeDashboardDAO.getSFEDashboardRecentActivityList(request.getLoginid(),request.getBusinessUnit()));
        return response;
    }

    public SFEDashboardNcActivityResponseDTO getOperatorNcActivity(SFEDashboardRecentActivityRequestDTO request) {
        SFEDashboardNcActivityResponseDTO response = new SFEDashboardNcActivityResponseDTO();
        response.setSfeNcActivityDataList(sfeDashboardDAO.getSFEDashboardNcActivityList(request.getLoginid(),request.getBusinessUnit()));
        return response;
    }

    public SFEDashboardSkillsResponseDTO getOperatorSkills(SFEDashboardRecentActivityRequestDTO request) {
        SFEDashboardSkillsResponseDTO response = new SFEDashboardSkillsResponseDTO();
        response.setSfeSkillsDataList(sfeDashboardDAO.getSFEDashboardSkillsList(request.getLoginid(),request.getBusinessUnit()));
        return response;
    }

    public SFEDashboardWorkAssignmentsResponseDTO getWorkAssignments(SFEDashboardOperatorRequestDTO request) {
        SFEDashboardWorkAssignmentsResponseDTO response = new SFEDashboardWorkAssignmentsResponseDTO();
        response.setSfeWorkAssignmentsDataList(sfeDashboardDAO.getSFEDashboardWorkAssignmentsList(request.getLoginid(),request.getBusinessUnit(),request.getInterval()));
        return response;
    }

    public BaseDTO saveSfeOperator(SFEDashboardSaveOperatorRequestDTO request) throws SQLException {
        BaseDTO response = null;
        response = sfeDashboardDAO.saveSfeOperator(request);
        return response;
    }

}
