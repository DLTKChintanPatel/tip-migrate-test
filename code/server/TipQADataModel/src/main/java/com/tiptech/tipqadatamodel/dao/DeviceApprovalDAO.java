package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.Nonconform;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnSetup;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalNonconformDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;
import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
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
    public SnUpperLevel getSnUpperLevel(DeviceApprovalRequestDTO aRequest, boolean isNested) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnUpperLevel.class);
        cr.add(Restrictions.eq("ulPartNumber", aRequest.getPartNumber()));
        cr.add(Restrictions.eq("businessUnit", aRequest.getBusinessUnit()));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder( Order.asc("ulSerialNumber"));
        cr.addOrder( Order.asc("ulPartNumber"));
        
        // We do actually need to check for (field = "" or field is null), as
        //  some places may have either value. 
        if (nullOrEmpty(aRequest.getSerialNumber())) {
            cr.add(Restrictions.or(Restrictions.isNull("ulSerialNumber"), Restrictions.eq("ulSerialNumber", "")));
        } else {
            cr.add(Restrictions.eq("ulSerialNumber", aRequest.getSerialNumber()));
        }
        // Only check WO if it's the root Upperlevel, or there is no serial
        if (isNested && nullOrEmpty(aRequest.getSerialNumber()) || !isNested) {
            if (nullOrEmpty(aRequest.getOrderNum())) {
                cr.add(Restrictions.or(Restrictions.isNull("workOrder"), Restrictions.eq("workOrder", "")));
            } else {
                cr.add(Restrictions.eq("workOrder", aRequest.getOrderNum()));
            }
        }
        if (nullOrEmpty(aRequest.getSerialNumber())) {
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
        }
        SnUpperLevel snUpperLevel = (SnUpperLevel) cr.uniqueResult();
//        List<SnUpperLevel> snUpperLevel = cr.list();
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

//SELECT ncsn, operation_code, step_order, step_order_sub, nc_type, nc_type_rev, work_order, nc_date_cls, nc_pn, ncnumber, nc_status, 
//nc_who_resp, business_unit from nonconform n
//where (ncsn in (select ncsn from nc_serial_master nsm
//   where (nsm.sn = 'SN-0664-0102') and (nsm.business_unit = n.business_unit)))
//and (business_unit = 'DEM')
//and (nc_status <> 'VD');
//
// If 
//  and (nc_pn = 'TQA-SN');    

    public List<DeviceApprovalNonconformDTO> getNonconforms(SnUpperLevel snUpperLevel, boolean snUniquePartSerial) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query;
        StringBuilder sql = new StringBuilder(200);
        sql.append("SELECT ncsn, operation_code, step_order, step_order_sub, ");
        sql.append("nc_type, nc_type_rev, work_order, nc_date_cls, nc_pn, ");
        sql.append("ncnumber, nc_status, nc_who_resp, business_unit, ");
        if (nullOrEmpty(snUpperLevel.getUlSerialNumber())) {
            sql.append("'T' as NC_OPEN_NOT_UNIQUE, ");
        } else {
            sql.append("'F' as NC_OPEN_NOT_UNIQUE, ");            
        }
        sql.append("(select AUTO_ALLOCATE_SN_AT_WCL from NC_TYPE_HIST nth ");
        sql.append("  where nth.TYPE_CODE = n.NC_TYPE ");
        sql.append("  and nth.TYPE_REV = n.NC_TYPE_REV ");
        sql.append("  and nth.BUSINESS_UNIT = n.BUSINESS_UNIT) as AUTO_ALLOCATE_SN_AT_WCL ");
        sql.append("from nonconform n ");
        
        if (nullOrEmpty(snUpperLevel.getUlSerialNumber())) {
            // TODO: rjw - This was done for Serialized only. There is much to do
            //  implementing the Nonserialized portion of TSnReports.FillNcSerialData
            //  essentially all of "(aSerialNum = '') and (aWorkOrder <> '')" down.
            //
            // It should use the same select fields, what changes is how we're
            //  doing the select statement
            List<DeviceApprovalNonconformDTO> responseList = new ArrayList(0);
            return responseList;
        } else {
            sql.append("where (ncsn in (select ncsn from nc_serial_master nsm ");
            sql.append("  where (nsm.sn = :SN) ");
            sql.append("    and (nsm.business_unit = n.business_unit))) ");
            sql.append("and (business_unit = :BUSINESS_UNIT) ");
            sql.append("and (nc_status <> :NC_STATUS) ");
            if (snUniquePartSerial) {
                sql.append("and (nc_pn = :NC_PN) ");
            }                    
            query = session.createSQLQuery(sql.toString());
            query.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
            query.setParameter("SN", snUpperLevel.getUlSerialNumber());
            query.setParameter("NC_STATUS", "VD");
            if (snUniquePartSerial) {
                query.setParameter("NC_PN", snUpperLevel.getUlPartNumber());
            }                    
        }        

        List<Object[]> resultList = query.list();
        List<DeviceApprovalNonconformDTO> responseList = new ArrayList(resultList.size());
        resultList.stream().map((nonconform) -> {
            DeviceApprovalNonconformDTO responseDTO = new DeviceApprovalNonconformDTO();
            responseDTO.setNcsn((BigDecimal) nonconform[0]);
            responseDTO.setOperationCode((String) nonconform[1]);
            if (nonconform[2] != null) {
                responseDTO.setStepOrder((BigDecimal) nonconform[2]);
            }
            if (nonconform[3] != null) {
                responseDTO.setStepOrderSub((BigDecimal) nonconform[3]);
            }
            responseDTO.setNcType((String) nonconform[4]);
            responseDTO.setNcTypeRev((BigDecimal) nonconform[5]);
            responseDTO.setWorkOrder((String) nonconform[6]);
            responseDTO.setNcDateCls((Date) nonconform[7]);
            responseDTO.setNcPn((String) nonconform[8]);
            responseDTO.setNcnumber((String) nonconform[9]);
            responseDTO.setNcStatus((String) nonconform[10]);
            responseDTO.setNcWhoResp((String) nonconform[11]);
            responseDTO.setBusinessUnit((String) nonconform[12]);
            responseDTO.setNcOpenNotUnique((char) nonconform[13]);
            responseDTO.setAutoAllocateSnAtWcl((String) nonconform[14]);
            return responseDTO;
        }).forEach((responseDTO) -> {
            responseList.add(responseDTO);
        });
        return responseList;
    }
    
    public Boolean getNcClsAllocated(long ncsn, String businessUnit, String serialNumber) {
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query;
        boolean response = false;
        StringBuilder sql = new StringBuilder(200);
        sql.append("Select count(*) as rowCount from NC_SERIAL_CLS nsc ");
        sql.append("where NCSN = :NSCN and BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("and NC_TRANSACT_SN = (Select NC_TRANSACT_SN ");
        sql.append("  from NC_SERIAL_MASTER where NCSN = nsc.NCSN ");
        sql.append("  and BUSINESS_UNIT = nsc.BUSINESS_UNIT and SN = :SN) ");
        query = session.createSQLQuery(sql.toString());
        query.setParameter("NSCN", ncsn);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("SN", serialNumber);
        Object[] o  = (Object[])query.uniqueResult();
        if (o != null) {
            BigDecimal rowCount = (BigDecimal)o[1];
            response = (rowCount.compareTo(BigDecimal.ZERO) > 0);
        }

        return response;
    }
    
    public String getNcDispInfo(long ncsn, String businessUnit, String serialNumber, String partNumber, Date closeDate) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(200);
        String response = "";        

        sb.append("select gdc.DIS_CODE, gdc.DIS_LONG_DESC, gdc.DEVICE_HISTORY_CHECK ");
        sb.append("from nc_serial_master nsm, nc_serial_disp nsd, ncline_d nd, g_disp_codes gdc ");
        sb.append("where (nsd.ncsn = :NCSN) and (nsd.business_unit = :BUSINESS_UNIT) and  (nsm.sn  = :SN) ");
        sb.append("and (nsd.ncsn = nsm.ncsn) ");
        sb.append("and (nsd.nc_transact_sn = nsm.nc_transact_sn) ");
        sb.append("and (nsd.business_unit = nsm.business_unit) ");
        sb.append("and (nsd.ncsn = nd.ncsn) and (nsd.nc_letter = nd.nc_letter) ");
        sb.append("and (nsd.line_number = nd.line_number) ");
        sb.append("and (nsd.business_unit = nd.business_unit) ");
        sb.append("and (gdc.dis_code = nd.disposition) ");
        sb.append("and (gdc.business_unit = nd.business_unit) ");
        sb.append("and (gdc.MRP_DIS_CODE <> :MRP_DIS_CODE)");

        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("NCSN", ncsn);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        query.setParameter("SN", serialNumber);
        query.setParameter("MRP_DIS_CODE", "A");
        
        Object[] o  = (Object[])query.uniqueResult();
        if (o != null) {
            boolean isException = true;
            String deviceHistoryCheck = (String)o[2];
            if (deviceHistoryCheck.equalsIgnoreCase("T")) {
                sb.setLength(0);
                sb.append("select ri.date_completed ");
                sb.append("from ri_record RI, ri_transact rs ");
                sb.append("where (ri.receiver_num = rs.receiver_num) ");
                sb.append("and (ri.R_STATUS = :R_STATUS) ");
                sb.append("and (rs.R_STATUS = ri.R_STATUS) ");
                sb.append("and (rs.ACTION = :ACTION) ");
                sb.append("and (ri.INSP_STATUS = :INSP_STATUS) ");
                sb.append("and (rs.BEGINNING_SN = :BEGINNING_SN) ");
                sb.append("and (rs.PART_NUMBER = :PART_NUMBER) ");
                sb.append("and (rs.BUSINESS_UNIT = :BUSINESS_UNIT) ");
                sb.append("order by ri.DATE_COMPLETED desc ");
                SQLQuery queryRi = session.createSQLQuery(sb.toString());

                queryRi.setParameter("R_STATUS", "A");
                queryRi.setParameter("ACTION", "A");
                queryRi.setParameter("INSP_STATUS", "C");
                queryRi.setParameter("BEGINNING_SN", serialNumber);
                queryRi.setParameter("PART_NUMBER", partNumber);
                queryRi.setParameter("BUSINESS_UNIT", businessUnit);
                Object[] ri  = (Object[])query.uniqueResult();
                if (ri != null) {
                    isException = (closeDate.compareTo((Date)ri[1]) < 0);
                }                
            }
            if (isException) {
                response = (String)o[1] + (String)o[2];
            }
        }
        return response;
    }
    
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
    