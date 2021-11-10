// LINT_TAG 80ACC248E5F8F82B59B96A0F3CF9957E1E1BE767D7E30FF4E5488333AAE677F6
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
import org.springframework.beans.BeanUtils;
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
            if (ListUtils.isListNullOrEmpty(req.getLoginIds())) {
                loginIdList.addAll(req.getLoginIds());
            }
            int cnt = queryDAO.clearDefaultQuery(session, loginIdList, "SFE_WO" );
            cnt += queryDAO.clearDefaultQuery(session, loginIdList, "SFE_TI" );
            logger.debug("saveUserQuery cleared: " + Integer.toString( cnt ) );
        }

        QSavedQuery sq = queryDAO.saveQuery(session, userInfo.getLoginId(), req.getId(), req.getName(), req.getQueryType(),
                req.getqDefault(), req.getConditions(), req.getSavePublic(), userInfo.getBusinessUnit(), req.getSupervisedLoginId());

        if (!isNull(sq)) {
            Date currentDate = dateUtils.getCurrentUTCDate();
            List<Object> relsToSave = new ArrayList<>();
            if ("T".equals(req.getSavePublic())) {
                if (ListUtils.isListNullOrEmpty(req.getSecurityGroups())) {
                    relsToSave.addAll(updateSecGrpRel(sq.getId(), req.getSecurityGroups(), currentDate));
                }
            } else {
                queryDAO.deavtivateAllSecGrp(session, sq.getId());
            }

            if ("T".equals(req.getSupervisedLoginId())) {
                if (ListUtils.isListNullOrEmpty(req.getLoginIds())) {
                    relsToSave.addAll(updateAcIdRel(sq.getId(), req.getLoginIds(), currentDate));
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

    private List<QSavedQuerySecGrpRel> updateSecGrpRel(long id, List<Long> securityGrpList, Date currentDate) {
        List<QSavedQuerySecGrpRel> existingSecGroups = queryDAO.getAllQSavedQuerySecGrpRelList(id);

        List<QSavedQuerySecGrpRel> relToSave = existingSecGroups.stream()
                .filter(existing -> securityGrpList.stream().noneMatch(newRel -> newRel == existing.getAcSecurityGroupPk()))
                .collect(Collectors.toList());

        relToSave.forEach(item -> {
            item.setrStatus("I");
            item.setDateModified(currentDate);
            item.setWhoModified(userInfo.getLoginId());
        });

        securityGrpList.forEach(secGrp -> {
            QSavedQuerySecGrpRel existing = existingSecGroups.stream()
                    .filter(oldSecGrp -> oldSecGrp.getqSavedQueryId() == secGrp).findFirst().orElse(null);

            QSavedQuerySecGrpRel newSecGrpRel = new QSavedQuerySecGrpRel();
            if (!isNull(existing)) {
                BeanUtils.copyProperties(existing, newSecGrpRel);
            } else {
                newSecGrpRel.setqSavedQueryId(id);
                newSecGrpRel.setAcSecurityGroupPk(secGrp);
            }
            newSecGrpRel.setrStatus("A");
            newSecGrpRel.setDateModified(currentDate);
            newSecGrpRel.setWhoModified(userInfo.getLoginId());
            relToSave.add(newSecGrpRel);
        });
        return relToSave;
    }

    private List<QSavedQueryAcIdRel> updateAcIdRel(long id, List<String> acIdList, Date currentDate) {
        List<QSavedQueryAcIdRel> existingAcIds = queryDAO.getAllQSavedQueryAcIdRelList(id);

        List<QSavedQueryAcIdRel> relToSave = existingAcIds.stream()
                .filter(existing -> acIdList.stream().noneMatch(newRel -> newRel.equals(existing.getLoginid())))
                .collect(Collectors.toList());

        relToSave.forEach(item -> {
            item.setrStatus("I");
            item.setDateModified(currentDate);
            item.setWhoModified(userInfo.getLoginId());
        });

        acIdList.forEach(loginId -> {
            QSavedQueryAcIdRel existing = existingAcIds.stream()
                    .filter(oldAcId -> loginId.equals(oldAcId.getLoginid())).findFirst().orElse(null);

            QSavedQueryAcIdRel newAcIdRel = new QSavedQueryAcIdRel();
            if (!isNull(existing)) {
                BeanUtils.copyProperties(existing, newAcIdRel);
            } else {
                newAcIdRel.setqSavedQueryId(id);
                newAcIdRel.setLoginid(loginId);
            }
            newAcIdRel.setrStatus("A");
            newAcIdRel.setDateModified(currentDate);
            newAcIdRel.setWhoModified(userInfo.getLoginId());
            relToSave.add(newAcIdRel);
        });
        return relToSave;
    }
}
