package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.InspectionDAO;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class TestNextIdService {

    @Autowired
    private InspectionDAO inspectionDAO;

    public void testNextId() {
        inspectionDAO.testNextIdFunctionality();
    }

}
