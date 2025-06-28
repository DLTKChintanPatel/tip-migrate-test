// LINT_TAG DA88A4A807E648A9944480CE3059BB36745B2EEEB88CE116869C7ECE32879B4C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.FracasIdentifierDAO;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.FracasIdentifierListRequestDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierRequestDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierResponseDTO;
import com.tiptech.tipqaservices.util.CodeMaintenanceUtilService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.codehaus.plexus.util.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 *
 * @author Dhaivat
 */
@Service(value = "FracasIdentifierService")
@Scope("singleton")
public class FracasIdentifierService {
    final static Logger logger = LogManager.getLogger(FracasIdentifierService.class);
    
    @Autowired
    private BusinessUnitService businessUnitService;
    
    @Autowired
    private FracasIdentifierDAO fracasIdentifierDAO;
    
    @Autowired
    private DateUtils dateUtils;
    
    @Autowired
    private UserInfo userInfo;
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private CodeMaintenanceUtilService codeMaintenanceUtilService;
    
    public FracasIdentifierListResponseDTO getFracasIdentifierList(FracasIdentifierListRequestDTO req) {
        String rstatus = req.getrStatus();
        if(StringUtils.isEmpty(rstatus)) {
            rstatus = "A";
        }
        FracasIdentifierListResponseDTO response = new FracasIdentifierListResponseDTO();
        List<String> businessUnits;
        if(req.getQueryLbu()) {
            businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
        } else {
            businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        }
        List<GFracasIdentifier> fracasList = fracasIdentifierDAO.getFracasIdentifierList(businessUnits, rstatus, req.getFracasIdentifier(), req.getDescription());
        response.setgFracasIdentifierList(fracasList);
        return response;
    }
    
    public FracasIdentifierListResponseDTO getActiveorDeactiveFracasIdentifiersList(BaseRequestDTO req) {
        FracasIdentifierListResponseDTO response = new FracasIdentifierListResponseDTO();
        String rstatus = req.getrStatus();
        if(StringUtils.isEmpty(rstatus)) {
            rstatus = "A";
        }
        List<String> businessUnits = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        List<GFracasIdentifier> gFracasList = fracasIdentifierDAO.getAcitveOrDeactiveFracasIdentifier(businessUnits, rstatus);
        response.setgFracasIdentifierList(gFracasList);
        List<String> fracasIdentfierList = gFracasList.stream().map(s -> s.getFracasIdentifier()).collect(Collectors.toList());
        fracasIdentfierList.add("");
        response.setFracasIdentifierStringList(fracasIdentfierList);
        return response;
    }
    
    @Transactional
    public FracasIdentifierResponseDTO saveFracasIdentifier(FracasIdentifierRequestDTO req) throws Exception {
        FracasIdentifierResponseDTO response = new FracasIdentifierResponseDTO();
        Session session = sessionFactory.getCurrentSession();
        
        if (req.getgFracasIdentifierPk() == null || req.getgFracasIdentifierPk() == 0 || req.isReactivating()) {
            String duplicateMessage = codeMaintenanceUtilService.isDuplicateCodeFound(
                    GFracasIdentifier.class,
                    "fracasIdentifier",
                    req.getFracasIdentifier(),
                    req.getBusinessUnit(),
                    req.getgFracasIdentifierPk() == null || req.getgFracasIdentifierPk() == 0 ? true : false,
                    req.isReactivating()
            );

            if (duplicateMessage != null) {
                response.setMessage(duplicateMessage);
                response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
                return response;
            }
        }
        
        GFracasIdentifier ident = null;
        if(req.getgFracasIdentifierPk() == null || req.getgFracasIdentifierPk() == 0) {
            ident = new GFracasIdentifier();
            ident.setGFracasIdentifierPk(0);
            ident.setFracasIdentifier(req.getFracasIdentifier());
            ident.setBusinessUnit(req.getBusinessUnit());
            ident.setDescription(req.getDescription());
            ident.setRStatus("A");
        } else {
            ident = fracasIdentifierDAO.getFracasIdentifier(session, req.getgFracasIdentifierPk());
            ident.setDescription(req.getDescription());
            ident.setRStatus(req.getrStatus());
        }
        
        ident.setDateRevised(dateUtils.getCurrentUTCDate());
        ident.setRevisedBy(userInfo.getLoginId());
        
        session.saveOrUpdate(ident);
        
        response.setgFracasIdentier(ident);
        
        return response;
    }
    
}
