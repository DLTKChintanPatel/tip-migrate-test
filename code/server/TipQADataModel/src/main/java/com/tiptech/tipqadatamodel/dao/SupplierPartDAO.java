// LINT_TAG B3238A5C44C63B756A2A15E5612A6F5F7A1AC8EA5999C4103A3E3D079406F27C
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartResponseDTO;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Rich Werning
 */

@Repository(value = "SupplierPartDAO")
@Transactional
public class SupplierPartDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<SupplierPartResponseDTO> getSupplierPartStatus(PortalRequestDTO aSupplierPortalRequest) {    
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT S.PART_NUMBER, S.SUPPLIER_STATUS, S.EFFECTIVE_FROM, S.EFFECTIVE_TO, ");
        sql.append("S.SITE_CODE, S.WHO_MODIFIED, S.DATE_MODIFIED, S.BUSINESS_UNIT, I.COMM_REF_NUM ");
        sql.append("FROM SR_PART_NUMBER_STATUS S, G_ITEM_MASTER I WHERE  SUPPLIER_NUMBER = :SUPPLIER_NUMBER ");
        if ((aSupplierPortalRequest.getActivateSupplierBySiteCode()) && (aSupplierPortalRequest.getSiteCode() != null)) {
          sql.append("AND (SITE_CODE = :SUPPLIER_SITE) ");
        }
        sql.append("AND (S.BUSINESS_UNIT IN (:BUSINESS_UNIT, :MBU)) ");
        sql.append("AND (I.PART_NUMBER = S.PART_NUMBER) "); 
        sql.append("AND (I.BUSINESS_UNIT IN (:BUSINESS_UNIT, :MBU)) ");
        sql.append("ORDER BY PART_NUMBER ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createSQLQuery(sql.toString());
        
        if (aSupplierPortalRequest.getMasterBusinessUnit() != null) {
            query.setParameter("MBU", aSupplierPortalRequest.getMasterBusinessUnit());
        } else {
            query.setParameter("MBU", "");
        }
        
        if ((aSupplierPortalRequest.getActivateSupplierBySiteCode()) && (aSupplierPortalRequest.getSiteCode() != null)) {
            query.setParameter("SUPPLIER_SITE", aSupplierPortalRequest.getSiteCode());
        }
        
        query.setParameter("SUPPLIER_NUMBER", aSupplierPortalRequest.getSupplier());
        query.setParameter("BUSINESS_UNIT", aSupplierPortalRequest.getBusinessUnit());
        List<Object[]> resultList = query.list();
        List<SupplierPartResponseDTO> responseList = new ArrayList(resultList.size());
        for (Object[] approval: resultList){
            SupplierPartResponseDTO responseDTO = new SupplierPartResponseDTO();
            responseDTO.setPartNumber((String)approval[0]);
            responseDTO.setSupplierStatus((String)approval[1]);
            responseDTO.setEffectiveFrom((Date)approval[2]);
            responseDTO.setEffectiveTo((Date)approval[3]);
            responseDTO.setSiteCode((String)approval[4]);
            responseDTO.setWhoModified((String)approval[5]);
            responseDTO.setDateModified((Date)approval[6]);
            responseDTO.setBusinessUnit((String)approval[7]);
            responseDTO.setCommRefNum((String)approval[8]);
            responseList.add(responseDTO);
        }
        
        return responseList;
    }

    public List<SrPartNumberStatus> getSupplierPartNumberStatus(String supplierStatus, List<String> businessUnits){
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "supplierStatus", supplierStatus));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        return queryList(SrPartNumberStatus.class, conditions, session);
    }
}    