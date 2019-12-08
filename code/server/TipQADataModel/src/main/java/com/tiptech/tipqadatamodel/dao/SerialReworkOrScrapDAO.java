// LINT_TAG 6E8EB3466680378435D486C8C9C57010CCD2C1F933FF287604F56CBEC5A13E54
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

@Repository( value = "SerialReworkOrScrapDAO" )
@Transactional
public class SerialReworkOrScrapDAO extends BaseDAO{

    public Boolean getSerialIsRework(String operationCode, String businessUnit, String partNumber, String serialnum, Long stepOrder, Long stepOrderSub){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SnTransHist.class);
        cr.add(Restrictions.eq("operation", operationCode));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("serialnum", serialnum));
        if(stepOrder != null){
            cr.add(Restrictions.eq("stepOrder", stepOrder));
        }else{
            cr.add(Restrictions.isNull("stepOrder"));
        }           
        if(stepOrderSub != null){
            cr.add(Restrictions.eq("stepOrderSub", stepOrderSub));
        }else{
            cr.add(Restrictions.isNull("stepOrderSub"));
        }       
        cr.add(Restrictions.eq("opControlInspection", "T"));
        List<SnTransHist> snTransHistList  = cr.list(); 
        
        if (null != snTransHistList && snTransHistList.size() > 0) {
            return true;
        } else {
            cr = session.createCriteria(IntSnTransTmp.class);
            cr.add(Restrictions.eq("operation", operationCode));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            cr.add(Restrictions.eq("partNumber", partNumber));
            cr.add(Restrictions.eq("serialnum", serialnum));
            if(stepOrder != null){
                cr.add(Restrictions.eq("stepOrder", stepOrder));
            }else{
                cr.add(Restrictions.isNull("stepOrder"));
            }           
            if(stepOrderSub != null){
                cr.add(Restrictions.eq("stepOrderSub", stepOrderSub));
            }else{
                cr.add(Restrictions.isNull("stepOrderSub"));
            }            
            List<IntSnTransTmp> snTransTmpList  = cr.list();
            return null != snTransTmpList && snTransTmpList.size() > 0;
        }
    }
    
    public Boolean getSerialIsScrapped(String dfltScrapOpCode, String businessUnit, String partNumber, String serialNum, String snUniqueOrSnPn){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(IntSnTransTmp.class);
        cr.add(Restrictions.eq("operation", dfltScrapOpCode));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if ("P".equals(snUniqueOrSnPn)) {
                        cr.add(Restrictions.eq("partNumber", partNumber));
        };
        cr.add(Restrictions.eq("serialnum", serialNum));
        List<IntSnTransTmp> snTransTmpList  = cr.list();

        if (null != snTransTmpList && snTransTmpList.size() > 0) {
            return true;
        } else {
            cr = session.createCriteria(SnTransCurr.class);
            cr.add(Restrictions.eq("lastOperation", dfltScrapOpCode));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            cr.add(Restrictions.eq("serialnum", serialNum));
            if ("P".equals(snUniqueOrSnPn)) {
              cr.add(Restrictions.eq("partNumber", partNumber));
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
        sqlQuery.append("select gdc.DEVICE_HISTORY_CHECK, nc.NC_DATE_CLS, nsd.*, nd.disposition\n");
        sqlQuery.append("from nc_serial_disp nsd, ncline_d nd, g_disp_codes gdc, nonconform nc\n");
        sqlQuery.append("where nsd.nc_transact_sn in(\n");
        sqlQuery.append("SELECT nsm.nc_transact_sn\n");
        sqlQuery.append("from nonconform n, nc_serial_master nsm\n");
        sqlQuery.append("where (nsm.sn = :serialnum)\n");
        sqlQuery.append("and (nsm.business_unit = :businessUnit)\n");
        sqlQuery.append("and (n.ncsn = nsm.ncsn)\n");
        sqlQuery.append("and (n.business_unit = nsm.business_unit)\n");
        sqlQuery.append("and (n.nc_status <> 'VD')\n");
        if ("P".equals(snUniqueOrSnPn)) {
            sqlQuery.append("and (n.nc_pn = :partNumber)\n");
        };
        sqlQuery.append(")\n");
        sqlQuery.append("and (nsd.business_unit = :businessUnit)\n");
        sqlQuery.append("and (nc.ncsn = nsd.ncsn)\n");
        sqlQuery.append("and (nc.business_unit = nsd.business_unit)\n");
        sqlQuery.append("and (nd.ncsn = nsd.ncsn)\n");
        sqlQuery.append("and (nd.nc_letter = nsd.nc_letter)\n");
        sqlQuery.append("and (nd.line_number = nsd.line_number)\n");
        sqlQuery.append("and (nd.business_unit = nsd.business_unit)\n");
        sqlQuery.append("and (gdc.dis_code = nd.disposition)\n");
        sqlQuery.append("and (gdc.business_unit = nd.business_unit)\n");
        sqlQuery.append("and (gdc.MRP_DIS_CODE = 'S')\n");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sqlQuery.toString());
        query.setParameter("serialnum", serialnum);
        query.setParameter("businessUnit", businessUnit);
        if ("P".equals(snUniqueOrSnPn)) {
            query.setParameter("partNumber", partNumber);
        }
        List<Object[]> result = query.list();
        if(result == null || result.isEmpty()){
            return false;
        } else {
            if("T".equals(result.get(0)[0])) {  //If the NC has a Device history dispoistion for this serial number, then the serial number is not scrapped if there is a closed reciever that has accepted the serial number.
                sqlQuery = new StringBuilder(200);
                sqlQuery.append("select ri.risn, ri.receiver_num, ri.r_status,\n");
                sqlQuery.append("ri.date_completed, rs.part_number, rs.beginning_sn,\n");
                sqlQuery.append("ri.insp_status, rs.action from ri_record RI, ri_transact rs\n");
                sqlQuery.append("where (ri.receiver_num = rs.receiver_num)\n");
                sqlQuery.append("and (ri.R_status = 'A')  and (rs.R_status = 'A')\n");
                sqlQuery.append("and (rs.action = 'A')  and (ri.Insp_status = 'C')\n");
                sqlQuery.append("and (rs.beginning_sn = :serialnum)\n");
                sqlQuery.append("and (rs.part_number = :partNumber)\n");
                sqlQuery.append("and (rs.business_unit = :businessUnit)\n");
                sqlQuery.append("and (ri.date_completed > :ncDateCls) \n");
                query.setParameter("serialnum", serialnum);
                query.setParameter("businessUnit", businessUnit);
                query.setParameter("partNumber", partNumber);
                query.setParameter("ncDateCls", result.get(0)[1]);
                session = sessionFactory.getCurrentSession();
                query = session.createSQLQuery(sqlQuery.toString());
                List<Object[]> resultListRI = query.list();
                return (resultListRI == null || resultListRI.isEmpty());
            } else {
                return true;
            }
        }
    }
}