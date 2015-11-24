package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.SupplierPartRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPartResponseDTO;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Rich Werning
 */

@Repository
@Transactional
public class SupplierPartDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    public List<SupplierPartResponseDTO> getSupplierPartStatus(SupplierPartRequestDTO aSupplierPartRequest) {    
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT S.PART_NUMBER, S.SUPPLIER_STATUS, S.EFFECTIVE_FROM, S.EFFECTIVE_TO, ");
        sql.append("S.SITE_CODE, S.WHO_MODIFIED, S.DATE_MODIFIED, S.BUSINESS_UNIT, I.COMM_REF_NUM ");
        sql.append("FROM SR_PART_NUMBER_STATUS S, G_ITEM_MASTER I WHERE  SUPPLIER_NUMBER = :SUPPLIER_NUMBER ");
        if ((aSupplierPartRequest.getActivateSupplierBySiteCode()) && (aSupplierPartRequest.getSiteCode() != null)) {
          sql.append("AND (SITE_CODE = :SUPPLIER_SITE) ");
        }
        sql.append("AND (S.BUSINESS_UNIT IN (:BUSINESS_UNIT, :MBU)) ");
        sql.append("AND (I.PART_NUMBER = S.PART_NUMBER) "); 
        sql.append("AND (I.BUSINESS_UNIT IN (:BUSINESS_UNIT, :MBU)) ");
        sql.append("ORDER BY PART_NUMBER ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        
        if (aSupplierPartRequest.getMBU() != null) {
            query.setParameter("MBU", aSupplierPartRequest.getMBU());
        } else {
            query.setParameter("MBU", "");
        }
        
        if ((aSupplierPartRequest.getActivateSupplierBySiteCode()) && (aSupplierPartRequest.getSiteCode() != null)) {
            query.setParameter("SUPPLIER_SITE", aSupplierPartRequest.getSiteCode());
        }
        
        query.setParameter("SUPPLIER_NUMBER", aSupplierPartRequest.getSupplier());
        query.setParameter("BUSINESS_UNIT", aSupplierPartRequest.getBusinessUnit());
        List<Object[]> resultList = query.list();
        List<SupplierPartResponseDTO> supplierCommodityStatus = new ArrayList(resultList.size());
        for (Object[] approval: resultList){
            SupplierPartResponseDTO commodityDTO = new SupplierPartResponseDTO();
            commodityDTO.setPartNumber((String)approval[0]);
            commodityDTO.setSupplierStatus((String)approval[1]);
            commodityDTO.setEffectiveFrom((Date)approval[2]);
            commodityDTO.setEffectiveTo((Date)approval[3]);
            commodityDTO.setSiteCode((String)approval[4]);
            commodityDTO.setWhoModified((String)approval[5]);
            commodityDTO.setDateModified((Date)approval[6]);
            commodityDTO.setBusinessUnit((String)approval[7]);
            commodityDTO.setCommRefNum((String)approval[8]);
            supplierCommodityStatus.add(commodityDTO);
        }
        
        return supplierCommodityStatus;
    }
}    