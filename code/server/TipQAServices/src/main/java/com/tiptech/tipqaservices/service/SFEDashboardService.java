// LINT_TAG 1AFE7461F8EAB12648E4473438291EDC146D3EEC53D8508BE8CD5F6C9B916858
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardAssignedUsersDAO;
import com.tiptech.tipqadatamodel.dao.GDashboardUserWebDAO;
import com.tiptech.tipqadatamodel.dao.GUserSettingsDAO;
import com.tiptech.tipqadatamodel.dao.ManufacturingPlanDAO;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.SFEDashboardDAO;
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



//    public SFEDashboardOperatorStatusResponseDTO getOperatorStatus(SFEDashboardOperatorStatusDTO request) {
//        SFEDashboardOperatorStatusResponseDTO response = new SFEDashboardOperatorStatusResponseDTO();
//        response.setDashboardAssignedToCountList(sfeDashboardDAO.getSFEDashboardOperatorList(request.getLoginid(), null));
//        return response;
//    }


}
