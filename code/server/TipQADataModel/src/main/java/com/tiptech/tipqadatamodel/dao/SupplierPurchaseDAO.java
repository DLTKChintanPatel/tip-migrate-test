package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.PortalRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierPurchaseResponseDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.math.BigDecimal;
import java.time.LocalDate;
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

@Repository(value = "SupplierPurchaseDAO")
@Transactional
public class SupplierPurchaseDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
//    @Autowired
//    private BusinessUnitDAO businessUnitDAO;
    @Autowired
    DateUtils dateUtils;
    
    public List<Object[]> getSupplierPurchaseOrder(PortalRequestDTO aSupplierPortalRequest) {    
        StringBuilder sql = new StringBuilder(2048);

        sql.append("SELECT R.SITE_CODE, R.BUSINESS_UNIT, R.PO_NUMBER, R.PO_LINE, R.PO_LINE_STATUS, R.PART_NUMBER, R.PART_REVISION, ");
        sql.append("R.SCHEDULE_DATE, R.DATE_ORG_PROMISED, I.COMM_REF_NUM, I.PART_GROUP ");
        sql.append("FROM RI_PO_LINE_ITEM R ");
        sql.append("LEFT JOIN G_ITEM_MASTER I ON (R.PART_NUMBER = I.PART_NUMBER) AND (I.BUSINESS_UNIT IN (:BUSINESS_UNIT, :MBU)) ");
        sql.append("WHERE R.SUPPLIER = :SUPPLIER_NUMBER ");
        if ((aSupplierPortalRequest.getActivateSupplierBySiteCode()) && (aSupplierPortalRequest.getSiteCode() != null)) {
          sql.append("AND (SITE_CODE = :SUPPLIER_SITE) ");
        }
        sql.append("AND (R.BUSINESS_UNIT IN (:BUSINESS_UNIT, :MBU)) ");
        sql.append("AND (R.R_STATUS = 'A') ");  // TODO temp hard code value
        switch (aSupplierPortalRequest.getRecordStatus()) {
            case Open:
                sql.append("AND (R.PO_LINE_STATUS = 'O') ");
                break;
            case ClosedInLast365:
                sql.append("AND (R.PO_LINE_STATUS = 'C') and (R.PROCESS_DATE >= :PROCESSDATE) ");
                break;
            default:
            // to nothing
        }
// TODO - Rich
// a.    If the value of G_BUSINESS_UNIT.PO_FROM for the user's logged in business unit is "I" then add this SQL:
//     AND (RI_PO_LINE_ITEM.R_STATUS = 'A')
// 
// 2.    Depending on the Record Status radio button group box 
//   a.    “Open” then add this SQL
//     AND (PO_LINE_STATUS = 'O')
// 
//   b.    “Closed in past 365 Days” then add this SQL
//     AND (PO_LINE_STATUS = 'C') AND (PROCESS_DATE >= :PROCESS_DATE)
//   Parameter PROCESS_DATE is the current date minus 365 days
        sql.append("ORDER BY PART_NUMBER ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        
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
        switch (aSupplierPortalRequest.getRecordStatus()) {
            case ClosedInLast365:
//                LocalDate date = LocalDate.now();
//                date = date.minusDays(365);
//                Date saveDate = new Date(date.toEpochDay());
        
                Date saveDate = dateUtils.getDate();
                saveDate = dateUtils.addDay(saveDate, -365);                
                query.setParameter("PROCESSDATE", saveDate);
            default:
            // to nothing
        }
        List<Object[]> resultList = query.list();
        return resultList;
//        List<SupplierPurchaseResponseDTO> responseList = new ArrayList(resultList.size());
//        for (Object[] approval: resultList){
//            SupplierPurchaseResponseDTO responseDTO = new SupplierPurchaseResponseDTO();
//            responseDTO.setSiteCode((String)approval[0]);
//            responseDTO.setBusinessUnit((String)approval[1]);
//            responseDTO.setPoNumber((String)approval[2]);
//            responseDTO.setPoLineNumber((BigDecimal)approval[3]);
//            responseDTO.setPoLineStatus((String)approval[4]);
//            responseDTO.setPartNumber((String)approval[5]);
//            responseDTO.setPartRevision((String)approval[6]);
//            responseDTO.setDateScheduled((Date)approval[7]);
//            responseDTO.setDatePromised((Date)approval[8]);
//            responseDTO.setCommRefNum((String)approval[9]);
//            responseDTO.setPartGroup((String)approval[10]);
//            responseList.add(responseDTO);
//        }
//        
//        return responseList;
    }
}    