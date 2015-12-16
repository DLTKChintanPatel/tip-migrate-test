package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rjw
 */
@Repository
@Transactional
public class DeviceApprovalDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    private static boolean nullOrEmpty(String s) {
        return s == null || s.isEmpty();
    }
            
//    public DeviceApprovalResponseDTO getDeviceApproval(DeviceApprovalRequestDTO aRequest) throws SQLException {
    public List<SnUpperLevel> getSnUpperLevel(DeviceApprovalRequestDTO aRequest) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("ulPartNumber", aRequest.getPartNumber()));
        cr.add(Restrictions.eq("businessUnit", aRequest.getBusinessUnit()));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder( Order.asc("ulPartNumber"));
        cr.addOrder( Order.asc("ulPartNumber"));
        
        // We do actually need to check for (field = "" or field is null), as
        //  some places may have either value. 
        if (nullOrEmpty(aRequest.getSerialNumber())) {
            cr.add(Restrictions.or(Restrictions.isNull("ulSerialNumber"), Restrictions.eq("ulSerialNumber", "")));
        } else {
            cr.add(Restrictions.eq("ulSerialNumber", aRequest.getSerialNumber()));
        }
        if (nullOrEmpty(aRequest.getOrderNum())) {
            cr.add(Restrictions.or(Restrictions.isNull("workOrder"), Restrictions.eq("workOrder", "")));
        } else {
            cr.add(Restrictions.eq("workOrder", aRequest.getOrderNum()));
        }
        if (nullOrEmpty(aRequest.getHeatCode())) {
            cr.add(Restrictions.or(Restrictions.isNull("ulHeatCode"), Restrictions.eq("ulHeatCode", "")));
        } else {
            cr.add(Restrictions.eq("ulHeatCode", aRequest.getHeatCode()));
        }
        if (nullOrEmpty(aRequest.getDateCode())) {
            cr.add(Restrictions.or(Restrictions.isNull("ulDateCode"), Restrictions.eq("ulDateCode", "")));
        } else {
            cr.add(Restrictions.eq("ulDateCode", aRequest.getDateCode()));
        }
        if (nullOrEmpty(aRequest.getLotCode())) {
            cr.add(Restrictions.or(Restrictions.isNull("ulLotCode"), Restrictions.eq("ulLotCode", "")));
        } else {
            cr.add(Restrictions.eq("ulLotCode", aRequest.getLotCode()));
        }
        if (nullOrEmpty(aRequest.getTraceCode())) {
            cr.add(Restrictions.or(Restrictions.isNull("ulTraceCode"), Restrictions.eq("ulTraceCode", "")));
        } else {
            cr.add(Restrictions.eq("ulTraceCode", aRequest.getTraceCode()));
        }

        List<SnUpperLevel> snUpperLevel = cr.list();
        return snUpperLevel;
    }

    public List<SnLowerLevel> getSnLowerLevel(SnUpperLevel snUpperLevel) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnLowerLevel.class);
        cr.add(Restrictions.eq("llUlsn", snUpperLevel.getUlsn()));
        cr.add(Restrictions.eq("ulRev", snUpperLevel.getUlRev()));
        cr.add(Restrictions.eq("businessUnit", snUpperLevel.getBusinessUnit()));
        
        List<SnLowerLevel> snLowerLevel = cr.list();
        return snLowerLevel;        
    }
    
    public SnSetup getSnSetup(String businessUnit) {
        StringBuilder sb = new StringBuilder(200);
        sb.append("SELECT * ");
        sb.append("from SN_SETUP  ");
        sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("and SNSETUP_SN = (select Max(SNSETUP_SN)  ");
        sb.append("        	      from SN_SETUP  ");
        sb.append("		     where BUSINESS_UNIT = :BUSINESS_UNIT) ");

        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.addEntity(SnSetup.class);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        return (SnSetup) query.uniqueResult();
    }
    
//    private String getPartDesc(String partNumber, String businessUnit, String masterBu) {
//        StringBuilder sb = new StringBuilder(200);
//        String response = "";
//        sb.append("SELECT part_desc from G_ITEM_MASTER ");
//        sb.append("where (PART_NUMBER = :PART_NUMBER)  ");
//        sb.append("and (BUSINESS_UNIT in (:BUSINESS_UNIT, :MASTER_BU) ");
//        Session session = sessionFactory.getCurrentSession();
//        SQLQuery query = session.createSQLQuery(sb.toString());        
//        query.setParameter("PART_NUMBER", partNumber);
//        query.setParameter("BUSINESS_UNIT", businessUnit);
//        query.setParameter("MASTER_BU", masterBu);
//        Object[] o  = (Object[])query.uniqueResult();
//        if (o != null) {
//             response = (String)o[1];
//        }
//        return response;
//    }
    

}

//    public BaseDAO getNcDispInfo(long ncsn, String businessUnit, String partNumber,
//                String serialNumber) {
//        StringBuilder sb = new StringBuilder(200);
//        sb.append("select nsm.sn, nsd.*, nd.disposition, gdc.* ");
//        sb.append("from nc_serial_master nsm, nc_serial_disp nsd, ncline_d nd, g_disp_codes gdc ");
//        sb.append("where (nsd.ncsn = :ncsn) and (nsd.business_unit = :business_unit) and  (nsm.sn  = :sn) ");
//        sb.append("and (nsd.ncsn = nsm.ncsn) ");
//        sb.append("and (nsd.nc_transact_sn = nsm.nc_transact_sn) ");
//        sb.append("and (nsd.business_unit = nsm.business_unit) ");
//        sb.append("and (nsd.ncsn = nd.ncsn) and (nsd.nc_letter = nd.nc_letter) ");
//        sb.append("and (nsd.line_number = nd.line_number) ");
//        sb.append("and (nsd.business_unit = nd.business_unit) ");
//        sb.append("and (gdc.dis_code = nd.disposition) ");
//        sb.append("and (gdc.business_unit = nd.business_unit) ");
//        sb.append("and (gdc.MRP_DIS_CODE <> ''A'')'");
//        Session session = sessionFactory.getCurrentSession();
//        SQLQuery query = session.createSQLQuery(sb.toString());
//        
//    }
