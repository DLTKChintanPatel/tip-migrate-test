// LINT_TAG C4BD9AC03DB97B77033012F5B2D189147A5302B6508A1441C301D25F6E4C9415
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GFindingCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.FindingCodeDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.FindingCodeListRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author lgh
 */

@Repository(value = "GFindingDAO")
@Transactional
public class GFindingCodeDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;    
    
    public List<GFindingCodes> listFindingCodes(List<String> businessUnits, FindingCodeListRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GFindingCodes> criteria = builder.createQuery(GFindingCodes.class);
        Root<GFindingCodes> root = criteria.from(GFindingCodes.class);
        final List<Predicate> predicates = new ArrayList<>(5);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));
        
        if(!StringHelper.isNullorEmpty(req.getRStatus())) {
            predicates.add(builder.equal(root.get("RStatus"), req.getRStatus()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getIsReplacementFinding())) {
            predicates.add(builder.equal(root.get("isReplacementFinding"), req.getIsReplacementFinding()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getIsDfltReplacementFinding())) {
            predicates.add(builder.equal(root.get("isDfltReplacementFinding"), req.getIsDfltReplacementFinding()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getFindingCode())){
            if(req.getFindingCode().contains("%") || req.getFindingCode().contains("_")){
                predicates.add(builder.like(root.get("findingCode"), req.getFindingCode()));
            }else{
                predicates.add(builder.equal(root.get("findingCode"), req.getFindingCode()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getFindingCodeDesc())){
            if(req.getFindingCodeDesc().contains("%") || req.getFindingCodeDesc().contains("_")){
                predicates.add(builder.like(root.get("findingCodeDesc"), req.getFindingCodeDesc()));
            }else{
                predicates.add(builder.equal(root.get("findingCodeDesc"), req.getFindingCodeDesc()));
            }
        }
        
        criteria.orderBy(builder.asc(root.get("findingCode")));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GFindingCodes> findingCodes = session.createQuery(criteria).getResultList();
        if(isNull(findingCodes)) {
            return new ArrayList<>();
        } else {
            return findingCodes;
        }
    }
    
    public void updateSaveFindingCode(GFindingCodes findingCode, boolean isNew) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        findingCode.setDateRevised(dateUtils.getCurrentUTCDate());
        if(isNew) {
            findingCode.setRStatus("A");
            session.save(findingCode);
        } else {
            session.update(findingCode);
        }
    }
    
    public BaseDTO deleteOrReactivateFindingCode(FindingCodeDeleteOrReactivateRequestDTO request, String loginId) throws SQLException {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GFindingCodes> criteria = builder.createQuery(GFindingCodes.class);
        Root<GFindingCodes> root = criteria.from(GFindingCodes.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("businessUnit"), request.getBusinessUnit()));
        predicates.add(builder.equal(root.get("findingCode"), request.getFindingCode()));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GFindingCodes> recordList = session.createQuery(criteria).getResultList();
        if(!isNull(recordList) && !recordList.isEmpty()) {
            GFindingCodes record = recordList.get(0);
            if("A".equals(record.getRStatus())) {
                record.setRStatus("I");
            } else {
                record.setRStatus("A");
            }
            record.setRevisedBy(loginId);
            record.setDateRevised(dateUtils.getCurrentUTCDate());
            session.update(record);
        } else {
            response.setMessage("FINDING_CODE_NOT_FOUND");
            response.setMessageType(MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
