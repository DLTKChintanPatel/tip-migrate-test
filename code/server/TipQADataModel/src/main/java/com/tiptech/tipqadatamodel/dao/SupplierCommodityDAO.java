// LINT_TAG 34850E05A288E6FA2C11BCD884174F9890EFB2D08D9959244FAD9A0BA9FB99E4
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommodityResponseDTO;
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

@Repository(value = "SupplierCommodityDAO")
@Transactional
public class SupplierCommodityDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public List<SupplierCommodityResponseDTO> getSupplierCommodityStatus(PortalRequestDTO aSupplierPortalRequest) {    
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT  COMM_REF_NUM, SUPPLIER_STATUS, SITE_CODE, WHO_MODIFIED, DATE_MODIFIED, BUSINESS_UNIT ");
        sql.append("FROM SR_COMMODITY_STATUS WHERE  SUPPLIER_NUMBER = :SUPPLIER_NUMBER ");
		if ((aSupplierPortalRequest.getActivateSupplierBySiteCode()) && (aSupplierPortalRequest.getSiteCode() != null)) {
            sql.append("AND (SITE_CODE = :SUPPLIER_SITE) ");
        }
        sql.append("AND (BUSINESS_UNIT IN (:BUSINESS_UNIT, :MBU))");
        
        sql.append("ORDER BY COMM_REF_NUM ");
        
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
// http://stackoverflow.com/questions/5216386/how-to-display-data-obtained-from-dao-in-jsp        
        List<Object[]> resultList = query.list();
        List<SupplierCommodityResponseDTO> responseList = new ArrayList(resultList.size());
        for (Object[] approval: resultList){
            SupplierCommodityResponseDTO responseDTO = new SupplierCommodityResponseDTO();
            responseDTO.setSupplierStatus((String)approval[1]);
            responseDTO.setCommRefNum((String)approval[0]);
            responseDTO.setSiteCode((String)approval[2]);
            responseDTO.setWhoModified((String)approval[3]);
            responseDTO.setDateModified((Date)approval[4]);
            responseDTO.setBusinessUnit((String)approval[5]);
            responseList.add(responseDTO);
        }
        
        return responseList;
    }

    public GCommCode getCommodity(String commRefNum, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "commRefNum", commRefNum));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        return querySingle(session, GCommCode.class, conditions);
    }
    
}    