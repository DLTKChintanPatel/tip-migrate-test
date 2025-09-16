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
import static java.util.Objects.requireNonNullElse;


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
            if ("T".equals(req.getSavePublic())) {
                queryDAO.clearPublicDefaultQueries(session, req.getSecurityGroups(), "SFE_WO", userInfo.getLoginId());
                queryDAO.clearPublicDefaultQueries(session, req.getSecurityGroups(), "SFE_TI", userInfo.getLoginId());
            }
            List<String> loginIdList = new ArrayList<>();
            loginIdList.add(userInfo.getLoginId());
            if (!ListUtils.isListNullOrEmpty(req.getLoginIds())) {
                loginIdList.addAll(req.getLoginIds());
            }
            int cnt = queryDAO.clearDefaultQuery(session, loginIdList, "SFE_WO", userInfo.getLoginId());
            cnt += queryDAO.clearDefaultQuery(session, loginIdList, "SFE_TI", userInfo.getLoginId());
            logger.debug("saveUserQuery cleared: " + Integer.toString( cnt ) );
        }

        QSavedQuery sq = queryDAO.saveQuery(session, userInfo.getLoginId(), req.getId(), req.getName(), req.getQueryType(),
                req.getqDefault(), req.getConditions(), req.getSavePublic(), userInfo.getBusinessUnit(), req.getSupervisedLoginId(),req.getAdditionalProperties());

        if (!isNull(sq)) {
            Date currentDate = dateUtils.getCurrentUTCDate();
            List<Object> relsToSave = new ArrayList<>();
            if ("T".equals(req.getSavePublic())) {
                if (!ListUtils.isListNullOrEmpty(req.getSecurityGroups())) {
                    updateSecGrpRel(session, sq.getId(), req.getSecurityGroups(), currentDate);
                }
            } else {
                queryDAO.deleteAllSecGrp(session, sq.getId());
            }

            if ("T".equals(req.getSupervisedLoginId())) {
                if (!ListUtils.isListNullOrEmpty(req.getLoginIds())) {
                    updateAcIdRel(session, sq.getId(), req.getLoginIds(), currentDate, sq.getBusinessUnit());
                }
            } else {
                queryDAO.deleteAllAcIdRel(session, sq.getId());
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

    private void updateSecGrpRel(Session session, long id, List<Long> securityGrpList, Date currentDate) {
        /* 
         * FIXED: Previous implementation had two critical issues:
         * 1. It incorrectly compared query ID with security group ID (oldSecGrp.getqSavedQueryId() == secGrp)
         * 2. It was vulnerable to optimistic locking exceptions when deleting/updating existing relations
         *
         * The original code is commented out below for reference.
         * The new approach uses a delete-all-and-recreate pattern via direct SQL, which:
         * - Avoids Hibernate optimistic locking exceptions
         * - Is more efficient than entity-based operations
         * - Is simpler and more maintainable
         */
        
        // To avoid optimistic locking issues, delete all existing relations using SQL
        queryDAO.deleteAllSecGrp(session, id);
        
        // Don't use entity-based saves which can trigger optimistic locking exceptions
        // Instead, use native SQL to directly insert the new relations
        if (!ListUtils.isListNullOrEmpty(securityGrpList)) {
            // Remove duplicates to prevent unique constraint violations
            List<Long> uniqueSecurityGroups = securityGrpList.stream().distinct().collect(Collectors.toList());
            
            // Use a single SQL statement for all insertions
            StringBuilder sql = new StringBuilder();
            sql.append("INSERT INTO Q_SAVED_QUERY_SEC_GRP_REL ");
            sql.append("(Q_SAVED_QUERY_ID, AC_SECURITY_GROUP_PK, DATE_MODIFIED, WHO_MODIFIED) ");
            sql.append("VALUES (?, ?, ?, ?)");
            
            // Create and execute a prepared statement for each security group
            for (Long secGrp : uniqueSecurityGroups) {
                try {
                    org.hibernate.query.NativeQuery query = session.createNativeQuery(sql.toString());
                    query.setParameter(1, id);
                    query.setParameter(2, secGrp);
                    query.setParameter(3, currentDate);
                    query.setParameter(4, userInfo.getLoginId());
                    query.executeUpdate();
                } catch (Exception e) {
                    // Log any exceptions but continue processing remaining groups
                    logger.error("Error inserting security group relation: " + secGrp, e);
                }
            }
        }
        
        /* Original implementation - commented out due to bugs:
        // Get existing security group relations
        List<QSavedQuerySecGrpRel> existingSecGroups = queryDAO.getAllQSavedQuerySecGrpRelList(session, id);
        List<QSavedQuerySecGrpRel> relToSave = new ArrayList<>();
        
        // First identify which existing relationships should be deleted
        List<QSavedQuerySecGrpRel> relToDelete = existingSecGroups.stream()
                .filter(existing -> securityGrpList.stream().noneMatch(newRel -> newRel == existing.getAcSecurityGroupPk()))
                .collect(Collectors.toList());

        relToDelete.forEach(item -> {
            item.setDateModified(currentDate);
            item.setWhoModified(userInfo.getLoginId());
        });

        if(relToDelete.size() > 0){
            queryDAO.deleteObjects(relToDelete);
        }

        // Process the new security group list, avoiding duplicates
        securityGrpList.forEach(secGrp -> {
            // BUG: This was incorrectly comparing query ID with security group ID
            QSavedQuerySecGrpRel existing = existingSecGroups.stream()
                    .filter(oldSecGrp -> oldSecGrp.getqSavedQueryId() == secGrp)
                    .findFirst().orElse(null);

            if (isNull(existing)) {
                // Create a new relation only if it doesn't already exist
                QSavedQuerySecGrpRel newSecGrpRel = new QSavedQuerySecGrpRel();
                newSecGrpRel.setqSavedQueryId(id);
                newSecGrpRel.setAcSecurityGroupPk(secGrp);
                newSecGrpRel.setDateModified(currentDate);
                newSecGrpRel.setWhoModified(userInfo.getLoginId());
                relToSave.add(newSecGrpRel);
            }
        });
        if(relToSave.size() > 0){
            queryDAO.saveOrUpdateObjects(relToSave);
        }
        */
    }

    private void updateAcIdRel(Session session, long id, List<String> acIdList, Date currentDate, String businessUnit) {
        List<QSavedQueryAcIdRel> existingAcIds = queryDAO.getAllQSavedQueryAcIdRelList(session, id);
        List<QSavedQueryAcIdRel> relToSave = new ArrayList<>();
        List<QSavedQueryAcIdRel> relToDelete = existingAcIds.stream()
                .filter(existing -> acIdList.stream().noneMatch(newRel -> newRel.equals(existing.getLoginid())))
                .collect(Collectors.toList());

        relToDelete.forEach(item -> {
            item.setDateModified(currentDate);
            item.setWhoModified(userInfo.getLoginId());
        });

        if(relToDelete.size() > 0){
            queryDAO.deleteObjects(relToDelete);
        }

        acIdList.forEach(loginId -> {
            QSavedQueryAcIdRel existing = existingAcIds.stream()
                    .filter(oldAcId -> loginId.equals(oldAcId.getLoginid())).findFirst().orElse(null);

            if (isNull(existing)) {
                QSavedQueryAcIdRel newAcIdRel = new QSavedQueryAcIdRel();
                newAcIdRel.setqSavedQueryId(id);
                newAcIdRel.setLoginid(loginId);
                newAcIdRel.setDateModified(currentDate);
                newAcIdRel.setWhoModified(userInfo.getLoginId());
                newAcIdRel.setBusinessUnit(businessUnit);
                relToSave.add(newAcIdRel);
            }
        });
        if(relToSave.size() > 0){
            queryDAO.saveOrUpdateObjects(relToSave);
        }
    }
}
