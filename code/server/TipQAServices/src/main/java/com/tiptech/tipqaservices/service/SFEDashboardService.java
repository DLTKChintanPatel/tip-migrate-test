package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardAssignedUsersDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardUserWebDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.SFEDashboardDAO;
import com.tiptech.tipqadatamodel.dto.SFEDashboardOperatorStatusResponseDTO;
import com.tiptech.tipqaservices.dto.SFEDashboardOperatorStatusDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "SFEDashboardService")
@Scope("singleton")
public class SFEDashboardService {
    final static Logger LOGGER = LogManager.getLogger(SFEDashboardService.class);

    @Autowired
    private AccessControlDAO accessControlDAO;

    @Autowired
    GUserSettingsDAO gUserSettingsDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private GDashboardAssignedUsersDAO gDashboardAssignedUsersDAO;

    @Autowired
    private ManufacturingPlanDAO manufacturingPlanDAO;

    @Autowired
    private ManufacturingPlanService manufacturingPlanService;

    @Autowired
    QueryDAO queryDAO;

    @Autowired
    private QueryService queryService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    GDashboardUserWebDAO gDashboardUserWebDAO;

    @Autowired
    BusinessUnitService businessUnitService;

    @Autowired
    SFEDashboardDAO sfeDashboardDAO;



    public SFEDashboardOperatorStatusResponseDTO getOperatorStatus(SFEDashboardOperatorStatusDTO request) {
        SFEDashboardOperatorStatusResponseDTO response = new SFEDashboardOperatorStatusResponseDTO();
        response.setDashboardAssignedToCountList(sfeDashboardDAO.getSFEDashboardOperatorList(request.getLoginid(), null));
        return response;
    }


}
