// LINT_TAG 949BA12F4BBC34A78E8A91F0B38EA00F4E703BEDD9F75173174134A52DA49654
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.SFEQueryDAO;
import com.tiptech.tipqadatamodel.domain.QSavedQuery;
import com.tiptech.tipqadatamodel.domain.QSavedQueryAcIdRel;
import com.tiptech.tipqadatamodel.domain.QSavedQuerySecGrpRel;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqaservices.dto.QuerySaveRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySaveResponseDTO;
import com.tiptech.tipqaservices.dto.QueryUserSavedRequestDTO;
import com.tiptech.tipqaservices.dto.QueryUserSavedResponseDTO;
import com.tiptech.tipqaservices.dto.SFQueryGetSavedResponseDTO;
import com.tiptech.tipqaservices.dto.SFQueryMachineResponseDTO;
import com.tiptech.tipqaservices.dto.SFQuerySaveMachineRequestDTO;
import com.tiptech.tipqaservices.dto.SFQuerySetupResponseDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;


/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
/**
 *
 * @author Paul
 */
@Service( value = "SFEQueryService" )
@Scope( "singleton" )
public class SFEQueryService {

    final static Logger logger = LogManager.getLogger( SFEQueryService.class );

    @Autowired
    private QueryDAO queryDAO;

    @Autowired
    private QueryService queryService;

    @Autowired
    private SFEQueryDAO sfeQueryDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private com.tiptech.tipqadatamodel.util.DateUtils dateUtils;

    @Autowired
    private SessionFactory sessionFactory;

    @Transactional
    public QuerySaveResponseDTO saveUserQuery ( QuerySaveRequestDTO req ) {
        Session session = sessionFactory.getCurrentSession();
        QuerySaveResponseDTO response = new QuerySaveResponseDTO();

        if ("T".equals(req.getqDefault())) {
            List<String> loginIdList = new ArrayList<>();
            loginIdList.add(userInfo.getLoginId());
            if (!ListUtils.isListNullOrEmpty(req.getLoginIds())) {
                loginIdList.addAll(req.getLoginIds());
            }
            int cnt = queryDAO.clearDefaultQuery(session, loginIdList, "SFE_WO" );
            cnt += queryDAO.clearDefaultQuery(session, loginIdList, "SFE_TI" );
            logger.debug("saveUserQuery cleared: " + Integer.toString( cnt ) );
        }

        QSavedQuery sq = queryDAO.saveQuery(session, userInfo.getLoginId(), req.getId(), req.getName(), req.getQueryType(),
                req.getqDefault(), req.getConditions(), req.getSavePublic(), userInfo.getBusinessUnit(), req.getSupervisedLoginId(),req.getAdditionalProperties());

        if (!isNull(sq)) {
            Date currentDate = dateUtils.getCurrentUTCDate();
            List<Object> relsToSave = new ArrayList<>();
            if ("T".equals(req.getSavePublic())) {
                if (!ListUtils.isListNullOrEmpty(req.getSecurityGroups())) {
                    relsToSave.addAll(updateSecGrpRel(session, sq.getId(), req.getSecurityGroups(), currentDate));
                }
            } else {
                queryDAO.deavtivateAllSecGrp(session, sq.getId());
            }

            if ("T".equals(req.getSupervisedLoginId())) {
                if (!ListUtils.isListNullOrEmpty(req.getLoginIds())) {
                    relsToSave.addAll(updateAcIdRel(session, sq.getId(), req.getLoginIds(), currentDate, sq.getBusinessUnit()));
                }
            } else {
                queryDAO.deactivateAllAcIdRel(session, sq.getId());
            }
            if (!relsToSave.isEmpty()) {
                queryDAO.saveOrUpdateObjects(session, relsToSave);
            }
            response.setId(sq.getId());
        }
        return response;
    }

    public SFQuerySetupResponseDTO getSetup ( String remoteHost ) throws Exception {
        SFQuerySetupResponseDTO response = new SFQuerySetupResponseDTO();

        response.setWoSetup( queryService.getQuerySetup( "SFE_WO" ) );
        response.setTiSetup( queryService.getQuerySetup( "SFE_TI" ) );

        return response;
    }

    public SFQueryMachineResponseDTO saveMachineQuery ( String remoteHost, SFQuerySaveMachineRequestDTO req ) throws Exception {
        SFQueryMachineResponseDTO response = new SFQueryMachineResponseDTO();
        String name = req.getName();
        if ( !name.endsWith( "(M)") ) {
            if ( name.length() > 50 ) {
                name = name.substring( 0, 50 );
            }
            name = name + " (M)";
        }

        boolean result = sfeQueryDAO.saveMachineQuery( remoteHost, name, userInfo.getLoginId(), userInfo.getBusinessUnit(), req.getConditions() );
        response.setSuccess( result );

        return response;
    }

    public SFQueryMachineResponseDTO deleteMachineQuery ( String remoteHost ) {

        SFQueryMachineResponseDTO response = new SFQueryMachineResponseDTO();

        String busUnit = userInfo.getBusinessUnit();

        boolean success = sfeQueryDAO.deleteMachineQuery( remoteHost, busUnit);
        response.setSuccess( success );

        return response;

    }

    public SFQueryGetSavedResponseDTO getSavedQueries ( String remoteHost ) throws Exception {

        SFQueryGetSavedResponseDTO response = new SFQueryGetSavedResponseDTO();

        QueryUserSavedRequestDTO request = new QueryUserSavedRequestDTO();
        request.setQueryType("SFE_WO");
        QueryUserSavedResponseDTO responseDTO = queryService.getUserSavedQueries(request);

        response.setSecurityGroupList(responseDTO.getSecurityGroupList());
        response.setWoList(responseDTO.getQueries());

        request.setQueryType("SFE_TI");
        responseDTO = queryService.getUserSavedQueries(request);

        response.setTiList(responseDTO.getQueries());

        return response;
    }

    private List<QSavedQuerySecGrpRel> updateSecGrpRel(Session session, long id, List<Long> securityGrpList, Date currentDate) {
        List<QSavedQuerySecGrpRel> existingSecGroups = queryDAO.getAllQSavedQuerySecGrpRelList(session, id);
        List<QSavedQuerySecGrpRel> relToSave = new ArrayList<>();

        List<QSavedQuerySecGrpRel> relToDelete = existingSecGroups.stream()
                .filter(existing -> securityGrpList.stream().noneMatch(newRel -> newRel == existing.getAcSecurityGroupPk()))
                .collect(Collectors.toList());

        relToDelete.forEach(item -> {
            item.setrStatus("I");
            item.setDateModified(currentDate);
            item.setWhoModified(userInfo.getLoginId());
        });

        securityGrpList.forEach(secGrp -> {
            QSavedQuerySecGrpRel existing = existingSecGroups.stream()
                    .filter(oldSecGrp -> oldSecGrp.getqSavedQueryId() == secGrp).findFirst().orElse(null);

            if (isNull(existing)) {
                QSavedQuerySecGrpRel newSecGrpRel = new QSavedQuerySecGrpRel();
                newSecGrpRel.setqSavedQueryId(id);
                newSecGrpRel.setAcSecurityGroupPk(secGrp);
                newSecGrpRel.setrStatus("A");
                newSecGrpRel.setDateModified(currentDate);
                newSecGrpRel.setWhoModified(userInfo.getLoginId());
                relToSave.add(newSecGrpRel);
            } else if ("I".equals(existing.getrStatus())){
                existing.setrStatus("A");
            }
        });
        return relToSave;
    }

    private List<QSavedQueryAcIdRel> updateAcIdRel(Session session, long id, List<String> acIdList, Date currentDate, String businessUnit) {
        List<QSavedQueryAcIdRel> existingAcIds = queryDAO.getAllQSavedQueryAcIdRelList(session, id);
        List<QSavedQueryAcIdRel> relToSave = new ArrayList<>();
        List<QSavedQueryAcIdRel> relToDelete = existingAcIds.stream()
                .filter(existing -> acIdList.stream().noneMatch(newRel -> newRel.equals(existing.getLoginid())))
                .collect(Collectors.toList());

        relToDelete.forEach(item -> {
            item.setrStatus("I");
            item.setDateModified(currentDate);
            item.setWhoModified(userInfo.getLoginId());
        });

        acIdList.forEach(loginId -> {
            QSavedQueryAcIdRel existing = existingAcIds.stream()
                    .filter(oldAcId -> loginId.equals(oldAcId.getLoginid())).findFirst().orElse(null);

            if (isNull(existing)) {
                QSavedQueryAcIdRel newAcIdRel = new QSavedQueryAcIdRel();
                newAcIdRel.setqSavedQueryId(id);
                newAcIdRel.setLoginid(loginId);
                newAcIdRel.setrStatus("A");
                newAcIdRel.setDateModified(currentDate);
                newAcIdRel.setWhoModified(userInfo.getLoginId());
                newAcIdRel.setBusinessUnit(businessUnit);
                relToSave.add(newAcIdRel);
            } else if ("I".equals(existing.getrStatus())) {
                existing.setrStatus("A");
            }
        });
        return relToSave;
    }
}
