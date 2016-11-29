package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IntSnTransTmp;
import com.tiptech.tipqadatamodel.domain.SnTransCurr;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class SerialReworkOrScrapDAO extends BaseDAO{

    public Boolean getSerialIsRework(String operationCode, String businessUnit, String partNumber, String serialnum, Long stepOrder, Long stepOrderSub){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnTransHist.class);
        cr.add(Restrictions.eq("OPERATION_CODE", operationCode));
        cr.add(Restrictions.eq("BUSINESS_UNIT", businessUnit));
        cr.add(Restrictions.eq("PART_NUMBER", partNumber));
        cr.add(Restrictions.eq("SERIALNUM", serialnum));
        cr.add(Restrictions.eq("STEP_ORDER", stepOrder));
        cr.add(Restrictions.eq("STEP_ORDER_SUB", stepOrderSub));
        cr.add(Restrictions.eq("OP_CONTROL_INSPECTION", "T"));
        List<SnTransHist> snTransHistList  = cr.list(); 
        
        if (null != snTransHistList && snTransHistList.size() > 0) {
            return true;
        } else {
            cr = session.createCriteria(IntSnTransTmp.class);
            cr.add(Restrictions.eq("OPERATION_CODE", operationCode));
            cr.add(Restrictions.eq("BUSINESS_UNIT", businessUnit));
            cr.add(Restrictions.eq("PART_NUMBER", partNumber));
            cr.add(Restrictions.eq("SERIALNUM", serialnum));
            cr.add(Restrictions.eq("STEP_ORDER", stepOrder));
            cr.add(Restrictions.eq("STEP_ORDER_SUB", stepOrderSub));
            List<IntSnTransTmp> snTransTmpList  = cr.list();

            return null != snTransTmpList && snTransTmpList.size() > 0;
        }
    }
    
    public Boolean getSerialIsScrapped(String dfltScrapOpCode, String businessUnit, String partNumber, String serialNum, String snUniqueOrSnPn){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IntSnTransTmp.class);
        cr.add(Restrictions.eq("OPERATION_CODE", dfltScrapOpCode));
        cr.add(Restrictions.eq("BUSINESS_UNIT", businessUnit));
        if ("T".equals(snUniqueOrSnPn)) {
                        cr.add(Restrictions.eq("PART_NUMBER", partNumber));
        };
        cr.add(Restrictions.eq("SERIALNUM", serialNum));
        List<IntSnTransTmp> snTransTmpList  = cr.list();

        if (null != snTransTmpList && snTransTmpList.size() > 0) {
            return true;
        } else {
            cr = session.createCriteria(SnTransCurr.class);
            cr.add(Restrictions.eq("OPERATION_CODE", dfltScrapOpCode));
            cr.add(Restrictions.eq("BUSINESS_UNIT", businessUnit));
            cr.add(Restrictions.eq("SERIALNUM", serialNum));
            if ("T".equals(snUniqueOrSnPn)) {
              cr.add(Restrictions.eq("PART_NUMBER", partNumber));
            };
            List<SnTransCurr> snTransCurrList = cr.list();               
            if (null != snTransCurrList && snTransCurrList.size() > 0) {
                return true;
            } else {
                return ncHasScrappedDisposition(businessUnit, partNumber, serialNum, snUniqueOrSnPn);
           }
        }
    }
    
    public Boolean ncHasScrappedDisposition(String businessUnit, String partNumber, String serialnum, String snUniqueOrSnPn){
        StringBuilder sqlQuery = new StringBuilder(200);
        sqlQuery.append("select gdc.DEVICE_HISTORY_CHECK, nc.NC_DATE_CLS, nsd.*, nd.disposition");
        sqlQuery.append("from nc_serial_disp nsd, ncline_d nd, g_disp_codes gdc, , nonconform nc");
        sqlQuery.append("where nsd.nc_transact_sn in(");
        sqlQuery.append("SELECT nsm.nc_transact_sn");
        sqlQuery.append("from nonconform n, nc_serial_master nsm");
        sqlQuery.append("where (nsm.sn = :serialnum)");
        sqlQuery.append("and (nsm.business_unit = :businessUnit)");
        sqlQuery.append("and (n.ncsn = nsm.ncsn)");
        sqlQuery.append("and (n.business_unit = nsm.business_unit)");
        sqlQuery.append("and (n.nc_status <> 'VD')");
        if ("T".equals(snUniqueOrSnPn)) {
            sqlQuery.append("and (n.nc_pn = :partNumber)");
        };
        sqlQuery.append(")");
        sqlQuery.append("and (nsd.business_unit = :businessUnit)");
        sqlQuery.append("and (nc.ncsn = nsd.ncsn)");
        sqlQuery.append("and (nc.business_unit = nsd.business_unit)");
        sqlQuery.append("and (nd.ncsn = nsd.ncsn)");
        sqlQuery.append("and (nd.nc_letter = nsd.nc_letter)");
        sqlQuery.append("and (nd.line_number = nsd.line_number)");
        sqlQuery.append("and (nd.business_unit = nsd.business_unit)");
        sqlQuery.append("and (gdc.dis_code = nd.disposition)");
        sqlQuery.append("and (gdc.business_unit = nd.business_unit)");
        sqlQuery.append("and (gdc.MRP_DIS_CODE = 'S')");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sqlQuery.toString());
        query.setParameter("serialnum", serialnum);
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("partNumber", partNumber);
        List<Object[]> result = query.list();
        if(result == null){
          return false;
        } else {
            if(result.get(0)[0] == "T") {
                sqlQuery = new StringBuilder(200);
                sqlQuery.append("select ri.risn, ri.receiver_num, ri.r_status,");
                sqlQuery.append("ri.date_completed, rs.part_number, rs.beginning_sn,");
                sqlQuery.append("ri.insp_status, rs.action from ri_record RI, ri_transact rs");
                sqlQuery.append("where (ri.receiver_num = rs.receiver_num)");
                sqlQuery.append("and (ri.R_status = 'A')  and (rs.R_status = 'A')");
                sqlQuery.append("and (rs.action = 'A')  and (ri.Insp_status = 'C')");
                sqlQuery.append("and (rs.beginning_sn = :serialnum)");
                sqlQuery.append("and (rs.part_number = :partNumber)");
                sqlQuery.append("and (rs.business_unit = :businessUnit)");
                sqlQuery.append("and (ri.date_completed > ");
                sqlQuery.append(result.get(0)[1]).append(")");
                session = sessionFactory.getCurrentSession();
                query = session.createSQLQuery(sqlQuery.toString());
                List<Object[]> resultListRI = query.list();
                return resultListRI == null;
            } else {
                return true;
            }
        }
    }
}