package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.SupplierCommodityRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierCommodityResponseDTO;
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
public class SupplierCommodityDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    public List<SupplierCommodityResponseDTO> getSupplierCommodityStatus(SupplierCommodityRequestDTO aSupplierCommodityRequest) {    
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT  COMM_REF_NUM, SUPPLIER_STATUS, SITE_CODE, WHO_MODIFIED, DATE_MODIFIED, BUSINESS_UNIT ");
        sql.append("FROM SR_COMMODITY_STATUS WHERE  SUPPLIER_NUMBER = :SUPPLIER_NUMBER ");
		if ((aSupplierCommodityRequest.getActivateSupplierBySiteCode()) && (aSupplierCommodityRequest.getSiteCode() != null)) {
            sql.append("AND (SITE_CODE = :SUPPLIER_SITE) ");
        }
        sql.append("AND (BUSINESS_UNIT IN (:BUSINESS_UNIT, :MBU))");
        
        sql.append("ORDER BY COMM_REF_NUM ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        
        if (aSupplierCommodityRequest.getMBU() != null) {
            query.setParameter("MBU", aSupplierCommodityRequest.getMBU());
        } else {
            query.setParameter("MBU", "");
        }
        
        if ((aSupplierCommodityRequest.getActivateSupplierBySiteCode()) && (aSupplierCommodityRequest.getSiteCode() != null)) {
            query.setParameter("SUPPLIER_SITE", aSupplierCommodityRequest.getSiteCode());
        }
        
        query.setParameter("SUPPLIER_NUMBER", aSupplierCommodityRequest.getSupplier());
        query.setParameter("BUSINESS_UNIT", aSupplierCommodityRequest.getBusinessUnit());
// http://stackoverflow.com/questions/5216386/how-to-display-data-obtained-from-dao-in-jsp        
        List<Object[]> resultList = query.list();
        List<SupplierCommodityResponseDTO> supplierCommodityStatus = new ArrayList(resultList.size());
        for (Object[] approval: resultList){
            SupplierCommodityResponseDTO commodityDTO = new SupplierCommodityResponseDTO();
            commodityDTO.setSupplierStatus((String)approval[1]);
            commodityDTO.setCommRefNum((String)approval[0]);
            commodityDTO.setSiteCode((String)approval[2]);
            commodityDTO.setWhoModified((String)approval[3]);
            commodityDTO.setDateModified((Date)approval[4]);
            commodityDTO.setBusinessUnit((String)approval[5]);
            supplierCommodityStatus.add(commodityDTO);
        }
        
        return supplierCommodityStatus;
    }
}    