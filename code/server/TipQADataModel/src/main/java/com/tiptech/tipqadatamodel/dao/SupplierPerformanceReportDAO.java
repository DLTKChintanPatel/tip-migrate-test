/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.dto.SupplierLetterDistributionRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */
@Repository(value = "SupplierPerformanceReportDAO")
@Transactional
public class SupplierPerformanceReportDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(SupplierPerformanceReportDAO.class);
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<SupplierRating>  getLetterDistributionData(SupplierLetterDistributionRequestDTO request) {
        StringBuilder sql = new StringBuilder(2048);
        
        Long sYear = Long.valueOf(request.getYear()); 
        Long sMonth = Long.valueOf(request.getMonth()); 
        
        //todo: The end date is from letter setup "Periods To Show"
        //Long eYear = Long.valueOf(endYear); 
        //Long eMonth = Long.valueOf(endMonth); 
/*
//Vendor
---------        
Select V.*, S.*, R.*, VR.*, VRA.*, VRM.*
from G_VENDOR V
  left outer join G_VENDOR_SITES S
    on V.V_NUMBER = S.V_NUMBER
      and V.BUSINESS_UNIT = S.BUSINESS_UNIT
      and SITE_CODE = 'N/A'
  left outer join G_VENDOR_REPORT_SETUP R
    on S.V_NUMBER = R.SUPPLIER
      and S.BUSINESS_UNIT = R.BUSINESS_UNIT
      and S.SITE_CODE = R.SITE_CODE
  left outer join SR_VENDOR_RATE VR
    on VR.V_NUMBER = V.V_NUMBER
      and VR.BUSINESS_UNIT = V.BUSINESS_UNIT
      and ((VR.SITE_CODE = '') or (VR.SITE_CODE is null))
      and VR.R_YR = '2017'
      and VR.R_MNT = '9' 
  left outer join SR_VENDOR_RATE_ACTIVITY VRA
    on VRA.RATE_FK = VR.SR_VENDOR_RATE_PK
      and VRA.RATING_TYPE = 'S'
  left outer join SR_VENDOR_RATE_QM VRM
    on VRM.RATE_FK = VR.SR_VENDOR_RATE_PK
      and VRM.RATING_TYPE = 'S'
where V.BUSINESS_UNIT in ('ORA', 'MBU')
  and V.V_NUMBER = '5037'
  and V.V_TYPE = 'GOODS'
order by V.V_NUMBER;

//Vendor Site
---------        
Select V.*, S.*, R.*, VR.*, VRA.*, VRM.*
from G_VENDOR V
  left outer join G_VENDOR_SITES S
    on V.V_NUMBER = S.V_NUMBER
      and V.BUSINESS_UNIT = S.BUSINESS_UNIT
      and SITE_CODE = 'CORP HQ'
  left outer join G_VENDOR_REPORT_SETUP R
    on S.V_NUMBER = R.SUPPLIER
      and S.BUSINESS_UNIT = R.BUSINESS_UNIT
      and S.SITE_CODE = R.SITE_CODE
  left outer join SR_VENDOR_RATE VR
    on VR.V_NUMBER = V.V_NUMBER
      and VR.BUSINESS_UNIT = V.BUSINESS_UNIT
      and VR.SITE_CODE = 'CORP HQ'
      and VR.R_YR = '2017'
      and VR.R_MNT = '9' 
  left outer join SR_VENDOR_RATE_ACTIVITY VRA
    on VRA.RATE_FK = VR.SR_VENDOR_RATE_PK
      and VRA.RATING_TYPE = 'S'
  left outer join SR_VENDOR_RATE_QM VRM
    on VRM.RATE_FK = VR.SR_VENDOR_RATE_PK
      and VRM.RATING_TYPE = 'S'
where V.BUSINESS_UNIT in ('ORA', 'MBU')
  and V.V_NUMBER = '5037'
  and V.V_TYPE = 'GOODS'
  and S.SITE_CODE = 'CORP HQ'
order by V.V_NUMBER;
*/
        sql.append("V.*, S.*, R.*, VR.*, VRA.*, VRQ.* ");
        sql.append("from G_VENDOR V ");
        sql.append("  left outer join SR_VENDOR_SITES S ");
        sql.append("    on S.BUSINESS_UNIT = V.BUSINESS_UNIT ");
        sql.append("      and S.V_NUMBER = V.V_NUMBER ");
        if ("supplier".equals(request.getReportOption())) {
            sql.append("  and S.SITE_CODE = 'N/A' ");
        }
        else {
            sql.append("  and S.SITE_CODE = :SITE_CODE ");
        }
        
        sql.append("  left outer join SR_VENDOR_REPORT_SETUP R ");
        sql.append("    on R.BUSINESS_UNIT = V.BUSINESS_UNIT ");
        sql.append("      and R.SUPPLIER = V.V_NUMBER ");
        sql.append("      and R.SITE_CODE = S.SITE_CODE ");
        
        sql.append("  left outer join SR_VENDOR_RATE VR ");
        sql.append("    on VR.BUSINESS_UNIT = V.BUSINESS_UNIT ");
        sql.append("      and VR.V_NUMBER = V.V_NUMBER ");
        sql.append("      and VR.R_YR = :START_YEAR ");
        sql.append("      and VR.R_MNT = :START_MONTH ");
        if ("supplier".equals(request.getReportOption())) {
            sql.append("  and (VR.SITE_CODE = '' or VR.SITE_CODE is null) ");
        }
        else {
            sql.append("  and (VR.SITE_CODE = :SITE_CODE) ");
        }

        sql.append("  left outer join SR_VENDOR_RATE_ACTIVITY VRA ");
        sql.append("    on VRA.RATE_FK = VR.SR_VENDOR_RATE_PK and VRA.RATING_TYPE = 'S' ");
        sql.append("  left outer join SR_VENDOR_RATE_QM VRM ");
        sql.append("    on VRA.RATE_FK = VR.SR_VENDOR_RATE_PK and VRM.RATING_TYPE = 'S' ");
        sql.append("where V.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("    and V.V_NUMBER = :SUPPLIER ");
        sql.append("    and V.R_STATUS = 'A' ");
        
        if (!"supplier".equals(request.getReportOption())) {
            sql.append("and S.SITE_CODE = :SITE_CODE ");
        }
        if (!StringHelper.isNullorEmpty(request.getSupplierType())) {
            sql.append("and V.V_TYPE = :SUPPLIER_TYPE ");
        }

        if (!StringHelper.isNullorEmpty(request.getDestGroup())) {
            sql.append("and R.LETTER_GROUP = :DEST_GROUP ");
        }

        if (!StringHelper.isNullorEmpty(request.getMrpStatus())) {
            sql.append("and S.V_STATUS = :MRP_STATUS ");
        }

        if (!StringHelper.isNullorEmpty(request.getSrCategory())) {
            sql.append("and S.SR_CATEGORY = :SR_CATEGORY ");
        }

//        if (sYear.equals(eYear)) {
//            sql.append("  AND (((VR.R_YR = :START_YEAR) AND (VR.R_MNT <= :START_MONTH)) AND ((VR.R_YR = :END_YEAR) AND (VR.R_MNT >= :END_MONTH))) ");
//        }
//        else {
//            sql.append("  AND (((VR.R_YR = :START_YEAR) AND (VR.R_MNT < :START_MONTH)) ");
//            sql.append("       OR ((VR.R_YR <= :START_YEAR_MIN_1) AND (VR.R_YR > :END_YEAR)) ");
//            sql.append("       OR ((VR.R_YR = :END_YEAR) AND (VR.R_MNT >= :END_MONTH))) ");
//        }
        sql.append("order by V.V_NUMBER ");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());

        query.setParameter("BUSINESS_UNIT", request.getBusinessUnit());
        query.setParameter("SUPPLIER", request.getSupplier());
        //if (!"supplier".equals(request.getReportOption())) {
        //    query.setParameter("SITE_CODE", request.getSiteCode());
        //}

        query.setParameter("START_YEAR", sYear);
        query.setParameter("START_MONTH", sMonth);
        //query.setParameter("END_YEAR", eYear);
        //query.setParameter("END_MONTH", eMonth);
        //if (!sYear.equals(eYear)) {
        //    query.setParameter("START_YEAR_MIN_1", sYear-1);
        //}

        List<Object[]> qryResponseList = query.list();
        List<SupplierRating> response = new ArrayList();
        //for (Object[] qryResponse : qryResponseList) {
        //    response.add(new SupplierData(qryResponse)); 
        //}
        return response;
    }

}
