// LINT_TAG 2C6EE1A836A119802B995D828DC86DFF8A19090D09D2A077E726B3B581A10F58
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.NcCostPopup;
import com.tiptech.tipqadatamodel.domain.NcTracePopupDetail;
import com.tiptech.tipqadatamodel.domain.NcTracePopupHeader;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.NcTracePopupDetailInfoDTO;
import java.util.ArrayList;
import java.util.List;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */

@Repository(value = "NcTracePopupDAO")
@Transactional
public class NcTracePopupDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(NcTracePopupDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public NcTracePopupHeader getNcTracePopupHeader(long ncsn, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcTracePopupHeader> criteria = builder.createQuery(NcTracePopupHeader.class);
        Root<NcTracePopupHeader> root = criteria.from(NcTracePopupHeader.class);
        final List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.equal(root.get("businessUnit"), aBusinessUnit));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        NcTracePopupHeader response = session.createQuery(criteria).uniqueResult();
        return response;
    }
    
    public List<NcTracePopupDetailInfoDTO> getNcTracePopupDetailInfo(String businessUnit, long ncsn) {
        StringBuilder sql = new StringBuilder(2048);
            sql.append("SELECT NCP.PART_NUMBER, \n" +
                        "  NCP.SERIAL_NUMBER, \n" +
                        "  NCP.WHO_MODIFIED, \n" +
                        "  NCP.DATE_MODIFIED, \n" +
                        "  NCP.NCSN, \n" +
                        "  NCP.POPUP_ID, \n" +
                        "  NCP.NC_TRACE_POPUP_DETAIL_PK, \n" +
                        "  NCP.BUSINESS_UNIT, \n" +
                        "  IM.PART_DESC , \n" +
                        "  IM.PART_CRITICALITY_CODE , \n" +
                        "  GPC.PART_CRITICALITY_DESC \n" +
                        "FROM NC_TRACE_POPUP_DETAIL NCP \n" +
                        "LEFT JOIN G_ITEM_MASTER IM \n" +
                        "ON NCP.PART_NUMBER    = IM.PART_NUMBER \n" +
                        "AND NCP.BUSINESS_UNIT = IM.BUSINESS_UNIT \n" +
                        "LEFT JOIN G_PART_CRITICALITY GPC \n" +
                        "ON IM.PART_CRITICALITY_CODE = GPC.PART_CRITICALITY_CODE \n" +
                        "AND IM.BUSINESS_UNIT        = GPC.BUSINESS_UNIT \n" +
                        "WHERE NCP.NCSN                = :ncsn \n" +
                        "AND NCP.BUSINESS_UNIT       = :businessUnit ");
            
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("ncsn", ncsn);
        
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        List<NcTracePopupDetailInfoDTO> response = new ArrayList<>();
        
        for(Object[] element: queryResponseList){
            NcTracePopupDetailInfoDTO item = new NcTracePopupDetailInfoDTO(element);
            response.add(item);
        }
        return response;
    }

    public NcCostPopup getNcCostPopupData(long ncsn, String letter, long lineNumber, String aBusinessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<NcCostPopup> criteria = builder.createQuery(NcCostPopup.class);
        Root<NcCostPopup> root = criteria.from(NcCostPopup.class);
        final List<Predicate> predicates = new ArrayList<>(4);
        predicates.add(builder.equal(root.get("businessUnit"), aBusinessUnit));
        predicates.add(builder.equal(root.get("ncsn"), ncsn));
        predicates.add(builder.equal(root.get("ncLetter"), letter));
        predicates.add(builder.equal(root.get("lineNumber"), lineNumber));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        NcCostPopup response = session.createQuery(criteria).uniqueResult();
        return response;
    }
    
    public Boolean saveOrUpdateNcTracePopupDetail(NcTracePopupDetail ncTracePopupDetail, boolean isNew){
        ZNextId zNextId = null;
        if(isNew) {
            zNextId = getNext("NC_TRACE_POPUP_DETAIL", ncTracePopupDetail.getBusinessUnit(), "POPUP_ID");
            ncTracePopupDetail.setPopupId(zNextId.getNextId());
        }
        
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            if(isNew){
                session.save(ncTracePopupDetail); 
            }
            else{
                session.update(ncTracePopupDetail); 
            }
            tx.commit(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            }
            throw e; 
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return isSuccess;
    }
    
}
