// LINT_TAG C7EB4390A0B6461DCD5647AADE89B9A13FCE5A16C5E3E65465CEE654DE399F55
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.FracasIdentifierDAO;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqaservices.dto.FracasIdentifierListRequestDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierListResponseDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierRequestDTO;
import com.tiptech.tipqaservices.dto.FracasIdentifierResponseDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.codehaus.plexus.util.StringUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Service(value = "FracasIdentifierService")
@Scope("singleton")
public class FracasIdentifierService {
    final static Logger logger = LogManager.getLogger(FracasIdentifierService.class);
    
    @Autowired
    private BusinessUnitDAO businessUnitDao;
    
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
    
    
    public FracasIdentifierListResponseDTO getFracasIdentifierList(FracasIdentifierListRequestDTO req) {
        String rstatus = req.getrStatus();
        if(StringUtils.isEmpty(rstatus)) {
            rstatus = "A";
        }
        FracasIdentifierListResponseDTO response = new FracasIdentifierListResponseDTO();
        List<String> businessUnits = businessUnitService.getChildrenOrParentBusinessUnits(req.getBusinessUnit());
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
    public FracasIdentifierResponseDTO saveFracasIdentifier(FracasIdentifierRequestDTO req) throws SQLException {
        FracasIdentifierResponseDTO response = new FracasIdentifierResponseDTO();
        
        Session session = sessionFactory.getCurrentSession();
        
        GFracasIdentifier ident = null;
        if(req.getgFracasIdentifierPk() == null || req.getgFracasIdentifierPk() == 0) {
            // check if already exists
            List<String> buList = new ArrayList<>();
            GBusinessUnit gBusinessUnit = businessUnitDao.getGBusinessUnitWithSession(req.getBusinessUnit(), session);
            if(StringUtils.isNotEmpty(gBusinessUnit.getParentBu())) {
                String pbu = gBusinessUnit.getParentBu();
               
                if(pbu.equals(gBusinessUnit.getBusinessUnit())) {
                    // master
                    buList.add(pbu);
                    List<GBusinessUnit> list = businessUnitDao.getGBusinessUnitChildren(session, pbu);
                    for(GBusinessUnit item : list) {
                        buList.add(item.getBusinessUnit());
                    }
                    
                } else {
                    buList.add(req.getBusinessUnit());
                    buList.add(pbu);
                }
            } else {
                buList.add(gBusinessUnit.getBusinessUnit());
            }
            GFracasIdentifier existing =  fracasIdentifierDAO.getFracasIdentifier(session, req.getFracasIdentifier(), buList);
            if(existing != null) {
                response.setMessage("DUPLICATE_FRACAS_IDENTIFIER");
                return response;
            }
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
