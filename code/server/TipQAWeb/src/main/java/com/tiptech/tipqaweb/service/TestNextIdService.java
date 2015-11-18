package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;
import com.tiptech.tipqadatamodel.domain.ZNextId;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class TestNextIdService {

    @Autowired
    private InspectionDAO inspectionDAO;

    public void testNextId() {
        ZNextId zNextId = inspectionDAO.getNext("IP_RECORD", "DEM", "IPSN");
        inspectionDAO.testNextIdFunctionality();
    }

}
