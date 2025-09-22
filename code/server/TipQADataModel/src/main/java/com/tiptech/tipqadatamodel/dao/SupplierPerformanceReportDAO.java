// LINT_TAG 8A7E1BAC7E8A32B3D931BE8718815AA083D03EA75E23014B8AB2C267BD011011
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.SrLetterDistribution;
import com.tiptech.tipqadatamodel.domain.SupplierRating;
import com.tiptech.tipqadatamodel.dto.SrLetterDistributionListRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierAddressDTO;
import com.tiptech.tipqadatamodel.dto.SupplierLetterDistributionRequestDTO;
import com.tiptech.tipqadatamodel.dto.SupplierSearchDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.NoResultException;
import java.util.ArrayList;
import java.util.List;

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
    @Autowired
    BusinessUnitDAO businessUnitDAO;
    
    public SupplierAddressDTO getSupplierAddressForReport(SupplierSearchDTO vendorData, String siteCode, String userBusinessUnit){
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(userBusinessUnit);

        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT V.V_NUMBER, V.V_NAME, VS.ADD1, VS.ADD2, VS.ADD3, VS.ADD4, VS.ADD5, VS.ADD6, VS.CITY, VS.STATE, VS.ZIP, VRS.V_QUAL_EMAIL, VS.DEFAULT_INTERNAL_CONTACT1\n" +
                    "FROM G_VENDOR V\n" +
                    "LEFT JOIN G_VENDOR_SITES VS\n" +
                    "  ON VS.V_NUMBER = V.V_NUMBER\n" +
                    "  AND VS.BUSINESS_UNIT = V.BUSINESS_UNIT\n" +
                    "LEFT JOIN G_VENDOR_REPORT_SETUP VRS\n" +
                    "  ON VRS.SUPPLIER       = V.V_NUMBER\n" +
                    (!isSupplierBySiteCodeActivated(gBusinessUnit) ? "  AND VRS.SITE_CODE     = :DEFAULT_SITE_CODE\n"
                            : "  AND VRS.SITE_CODE     = VS.SITE_CODE\n") +
                    "  AND VRS.BUSINESS_UNIT = V.BUSINESS_UNIT\n" +
                    "WHERE \n" +
                    "  V.V_NUMBER = :SUPPLIER \n" +
                    "  AND V.BUSINESS_UNIT = :BUSINESS_UNIT\n");

        if (!StringHelper.isNullorEmpty(siteCode)) {
            sql.append(" AND VS.SITE_CODE = :SITE_CODE ");
        }else {
            sql.append(" AND VS.USE_FOR_REPORTS = 'T' ");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("SUPPLIER", vendorData.getSupplier());
        query.setParameter("BUSINESS_UNIT", vendorData.getBusinessUnit());
        if (!StringHelper.isNullorEmpty(siteCode)) {
            query.setParameter("SITE_CODE", siteCode);
        }
        if (!isSupplierBySiteCodeActivated(gBusinessUnit)) {
            query.setParameter("DEFAULT_SITE_CODE", gBusinessUnit.getDefaultSiteCode());
        }
        List<Object[]> qryResponseList = query.list();
        SupplierAddressDTO dto = null;
        if(qryResponseList != null && !qryResponseList.isEmpty()){
            dto = new SupplierAddressDTO();
            dto.setSupplier((String)qryResponseList.get(0)[0]);
            dto.setSupplierName((String)qryResponseList.get(0)[1]);
            dto.setAdd1((String)qryResponseList.get(0)[2]);
            dto.setAdd2((String)qryResponseList.get(0)[3]);
            dto.setAdd3((String)qryResponseList.get(0)[4]);
            dto.setAdd4((String)qryResponseList.get(0)[5]);
            dto.setAdd5((String)qryResponseList.get(0)[6]);
            dto.setAdd6((String)qryResponseList.get(0)[7]);
            dto.setCity((String)qryResponseList.get(0)[8]);
            dto.setState((String)qryResponseList.get(0)[9]);
            dto.setZip((String)qryResponseList.get(0)[10]);
            dto.setDestinationEmail((String)qryResponseList.get(0)[11]);
            dto.setDefaultInternalContact1((String) qryResponseList.get(0)[12]);
        }
        return dto;
    }

    private boolean isSupplierBySiteCodeActivated(GBusinessUnit gBusinessUnit) {
        return gBusinessUnit != null && "T".equals(gBusinessUnit.getActivateSupplierBySiteCode());
    }
            
    public List<SupplierSearchDTO> getSupplierSiteList(SupplierLetterDistributionRequestDTO request){
        GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(request.getBusinessUnit());
        boolean siteCodeActivated = "T".equals(gBusinessUnit.getActivateSupplierBySiteCode());
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT V.V_NUMBER, V.V_STATUS, V.SR_CATEGORY, V.V_TYPE, VS.SITE_CODE, VRS.LETTER_GROUP, V.V_NAME, V.BUSINESS_UNIT, VRS.DEST_BY_EMAIL, ");
        sql.append("SR_STAT.NEW_STATUS \n");
        sql.append(" FROM G_VENDOR V ");
        sql.append(" LEFT JOIN G_VENDOR_SITES VS ");
        sql.append("    ON VS.V_NUMBER = V.V_NUMBER ");
        if ("supplier".equals(request.getReportOption())) {
            sql.append(" AND VS.USE_FOR_REPORTS = 'T' ");
        } else {
            if(!"T".equals(request.getUseAllSiteCodes())) {
                sql.append("    AND VS.SITE_CODE = :SITE_CODE ");
            }
        }
        sql.append("    AND VS.BUSINESS_UNIT = V.BUSINESS_UNIT ");
        sql.append("    AND VS.R_STATUS = 'A' ");
        sql.append(" LEFT JOIN G_VENDOR_REPORT_SETUP VRS ");
        sql.append("    ON VRS.SUPPLIER = V.V_NUMBER ");
        if ("supplier".equals(request.getReportOption())) {
            if (!siteCodeActivated) {
                sql.append("    AND VRS.SITE_CODE = 'N/A' ");
            }
        }else{
            sql.append("    AND VRS.SITE_CODE = VS.SITE_CODE ");
        }
        sql.append("    AND VRS.BUSINESS_UNIT = V.BUSINESS_UNIT ");
        sql.append("    AND VRS.R_STATUS = 'A' ");
        sql.append(" LEFT JOIN SR_STAT_CHANGE SR_STAT").append(getNolockString());
        sql.append("ON SR_STAT.SR_STAT_CHANGE_PK in (SELECT max(ss1.SR_STAT_CHANGE_PK) FROM SR_STAT_CHANGE ss1 WHERE ss1.V_NUMBER = V.V_NUMBER AND ss1.BUSINESS_UNIT = V.BUSINESS_UNIT ");
        if (siteCodeActivated) {
            sql.append(" AND ss1.SITE_CODE = VS.SITE_CODE \n");
        }
        sql.append("        AND ss1.C_DATETIME = (SELECT MAX(ss2.C_DATETIME) FROM SR_STAT_CHANGE ss2 WHERE ss2.V_NUMBER = V.V_NUMBER ");
        if (siteCodeActivated) {
            sql.append(" AND ss2.SITE_CODE = VS.SITE_CODE \n");
        }
        sql.append(" AND ss2.BUSINESS_UNIT = V.BUSINESS_UNIT ))  \n");
        sql.append(" WHERE V.BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("    and V.R_STATUS = 'A' ");
        if (!StringHelper.isNullorEmpty(request.getSupplier())) {
            sql.append("    and V.V_NUMBER = :SUPPLIER ");
        }
        if (!StringHelper.isNullorEmpty(request.getSrCategory())) {
            sql.append("    and V.SR_CATEGORY = :SR_CATEGORY ");
        }
        if (!StringHelper.isNullorEmpty(request.getSupplierType())) {
            sql.append("    AND V.V_TYPE = :SUPPLIER_TYPE ");
        }
        if (!StringHelper.isNullorEmpty(request.getMrpStatus())) {
            sql.append("    AND (V.V_STATUS = :MRP_STATUS OR SR_STAT.NEW_STATUS=:MRP_STATUS)");
        }
        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sql.append("    AND VRS.LETTER_GROUP = :PRINT_GROUP ");
        }
        logger.debug(sql.toString());

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createSQLQuery(sql.toString());
        if (!StringHelper.isNullorEmpty(request.getSupplier())) {
            query.setParameter("SUPPLIER", request.getSupplier());
        }
        if (!StringHelper.isNullorEmpty(request.getSupplierType())) {
            query.setParameter("SUPPLIER_TYPE", request.getSupplierType());
        }
        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            query.setParameter("PRINT_GROUP", request.getPrintGroup());
        }
        if (!StringHelper.isNullorEmpty(request.getMrpStatus())) {
            query.setParameter("MRP_STATUS", request.getMrpStatus());
        }
        if (!StringHelper.isNullorEmpty(request.getSrCategory())) {
            query.setParameter("SR_CATEGORY", request.getSrCategory());
        }
        if (!"supplier".equals(request.getReportOption()) && !"T".equals(request.getUseAllSiteCodes())){
            query.setParameter("SITE_CODE", request.getSiteCode());
        }
        query.setParameter("BUSINESS_UNIT", request.getBusinessUnit());
        
        List<Object[]> qryResponseList = query.list();
        List<SupplierSearchDTO> response = new ArrayList();
        for (Object[] qryResponse : qryResponseList) {
            SupplierSearchDTO dto = new SupplierSearchDTO();
            dto.setSupplier((String)qryResponse[0]);
            if (qryResponse[9] != null) {
                dto.setMrpStatus((String)qryResponse[9]);
            } else {
                dto.setMrpStatus((String)qryResponse[1]);
            }
            dto.setSrCategory((String)qryResponse[2]);
            dto.setSupplierType((String)qryResponse[3]);
            dto.setSiteCode((String)qryResponse[4]);
            dto.setDistributionGroup((String)qryResponse[5]);
            dto.setSupplierName((String)qryResponse[6]);
            dto.setBusinessUnit((String)qryResponse[7]);
            dto.setDestByEmail((String)qryResponse[8]);
            response.add(dto); 
        }
        return response;
    }
    
    public List<SupplierRating>  getLetterDistributionData(SupplierLetterDistributionRequestDTO request,
                                                            int startYear, 
                                                            int startMonth,
                                                            int endYear, 
                                                            int endMonth ) {
        StringBuilder sql = new StringBuilder(2048);
        
        Long sYear = Long.valueOf(request.getYear()); 
        Long sMonth = Long.valueOf(request.getMonth()); 
        
        //todo: The end date is from letter setup "Periods To Show"
        Long eYear = Long.valueOf(endYear); 
        Long eMonth = Long.valueOf(endMonth); 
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
//        sql.append("select V.*, S.*, R.*, VR.*, VRA.* ");
        sql.append("select V.V_NUMBER, S.SITE_CODE, VR.R_YR, VR.R_MNT,VR.ACTIVITY ");
        sql.append("from G_VENDOR V ");
        sql.append("  left outer join G_VENDOR_SITES S ");
        sql.append("    on S.BUSINESS_UNIT = V.BUSINESS_UNIT ");
        sql.append("      and S.V_NUMBER = V.V_NUMBER ");
        if ("supplier".equals(request.getReportOption())) {
            sql.append("  and S.SITE_CODE = 'N/A' ");
        }
        else {
            sql.append("  and S.SITE_CODE = :SITE_CODE ");
        }
        
        sql.append("  left outer join G_VENDOR_REPORT_SETUP R ");
        sql.append("    on R.BUSINESS_UNIT = V.BUSINESS_UNIT ");
        sql.append("      and R.SUPPLIER = V.V_NUMBER ");
        if ("supplier".equals(request.getReportOption())) {
            sql.append("      and R.SITE_CODE = 'N/A' ");
        }
        else {
            sql.append("      and R.SITE_CODE = S.SITE_CODE ");
        }
        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            sql.append("      and R.LETTER_GROUP = :PRINT_GROUP ");
        }
        
        sql.append("  left outer join SR_VENDOR_RATE VR ");
        sql.append("    on VR.BUSINESS_UNIT = V.BUSINESS_UNIT ");
        sql.append("      and VR.V_NUMBER = V.V_NUMBER ");
                if (sYear.equals(eYear)) {
            sql.append("  AND (((VR.R_YR = :START_YEAR) AND (VR.R_MNT <= :START_MONTH)) AND ((VR.R_YR = :END_YEAR) AND (VR.R_MNT >= :END_MONTH))) ");
        }
        else {
            sql.append("  AND (((VR.R_YR = :START_YEAR) AND (VR.R_MNT <= :START_MONTH)) ");
            sql.append("       OR ((VR.R_YR <= :START_YEAR_MIN_1) AND (VR.R_YR > :END_YEAR)) ");
            sql.append("       OR ((VR.R_YR = :END_YEAR) AND (VR.R_MNT >= :END_MONTH))) ");
        }
        if ("supplier".equals(request.getReportOption())) {
            sql.append("  AND (VR.SITE_CODE = '' or VR.SITE_CODE is null) ");
        }
        else {
            sql.append("  AND (VR.SITE_CODE = :SITE_CODE) ");
        }
     
        sql.append("  left outer join SR_VENDOR_RATE_ACTIVITY VRA ");
        sql.append("    on VRA.RATE_FK = VR.SR_VENDOR_RATE_PK and VRA.RATING_TYPE = 'S' ");
//        sql.append("  left outer join SR_VENDOR_RATE_QM VRM ");
//        sql.append("    on VRA.RATE_FK = VR.SR_VENDOR_RATE_PK and VRM.RATING_TYPE = 'S' ");
        sql.append("where V.BUSINESS_UNIT = :BUSINESS_UNIT ");
        if (!StringHelper.isNullorEmpty(request.getSupplier())) {
            sql.append("    and V.V_NUMBER = :SUPPLIER ");
        }
        sql.append("    and V.R_STATUS = 'A' ");
        


        if (!StringHelper.isNullorEmpty(request.getMrpStatus())) {
            sql.append("and V.V_STATUS = :MRP_STATUS ");
        }

        if (!StringHelper.isNullorEmpty(request.getSrCategory())) {
            sql.append("and V.SR_CATEGORY = :SR_CATEGORY ");
        }

        sql.append("order by V.V_NUMBER ");
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        query.setParameter("BUSINESS_UNIT", request.getBusinessUnit());
        
        if (!StringHelper.isNullorEmpty(request.getSupplier())) {
            query.setParameter("SUPPLIER", request.getSupplier());
        }
        //if (!"supplier".equals(request.getReportOption())) {
        //    query.setParameter("SITE_CODE", request.getSiteCode());
        //}
        if (!StringHelper.isNullorEmpty(request.getPrintGroup())) {
            query.setParameter("PRINT_GROUP", request.getPrintGroup());
        }
        if (!StringHelper.isNullorEmpty(request.getMrpStatus())) {
            query.setParameter("MRP_STATUS", request.getMrpStatus());
        }
        if (!StringHelper.isNullorEmpty(request.getSrCategory())) {
            query.setParameter("SR_CATEGORY", request.getSrCategory());
        }
        
        query.setParameter("START_YEAR", sYear);
        query.setParameter("START_MONTH", sMonth);
        query.setParameter("END_YEAR", eYear);
        query.setParameter("END_MONTH", eMonth);
        if (!sYear.equals(eYear)) {
            query.setParameter("START_YEAR_MIN_1", sYear-1);
        }

        //List<Object[]> qryResponseList = query.list();
        List<SupplierRating> response = new ArrayList();
        //for (Object[] qryResponse : qryResponseList) {
        //    response.add(new SupplierData(qryResponse)); 
        //}
        return response;
    }

    public List<SrLetterDistribution> getSrLetterDistributionByDistributionName(String distributionName, List<String> businessUnitList){

        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "distributionName", distributionName));
        List<SrLetterDistribution> response;
        try {
            response = queryList(SrLetterDistribution.class, conditions, session);
        }
        catch (NoResultException ex) {
            response = null;
        }
        return response;
    }

    public SrLetterDistribution saveOrUpdateSrLetterDistributionRecord(SrLetterDistribution record, boolean isNew){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if(isNew){
                session.save(record);
            } else {
                session.update(record);
            }
            tx.commit();
        } catch (Exception e) {
            if ( tx != null ) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return record;
    }

    public List<SrLetterDistribution> getSrLetterDistributionList(List<String> businessUnitList, SrLetterDistributionListRequestDTO req, int limit){
        Session session = sessionFactory.getCurrentSession();

        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        conditions.add(new QueryCondition(ConditionType.EQ, "rStatus", req.getrStatus()));

        if (!StringHelper.isNullorEmpty(req.getDistributionName())) {
            if (req.getDistributionName().contains("%") || req.getDistributionName().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.ILIKE, "distributionName", req.getDistributionName()));
            } else {
                conditions.add(new QueryCondition(ConditionType.IEQ, "distributionName", req.getDistributionName()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getDistributionDesc())) {
            if (req.getDistributionDesc().contains("%") || req.getDistributionDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "distributionDesc", req.getDistributionDesc()));
            } else{
                conditions.add(new QueryCondition(ConditionType.EQ, "distributionDesc", req.getDistributionDesc()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getSupplier())) {
            if (req.getSupplier().contains("%") || req.getSupplier().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "supplier", req.getSupplier()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "supplier", req.getSupplier()));
            }
        }

        if(!StringHelper.isNullorEmpty(req.getSupplierType())){
            if (req.getSupplierType().contains("%") || req.getSupplierType().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "supplierType", req.getSupplierType()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "supplierType", req.getSupplierType()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getSrCategory())) {
            if (req.getSrCategory().contains("%") || req.getSrCategory().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "srCategory", req.getSrCategory()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "srCategory", req.getSrCategory()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getPrintGroup())) {
            if (req.getPrintGroup().contains("%") || req.getPrintGroup().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "printGroup", req.getPrintGroup()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "printGroup", req.getPrintGroup()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getMrpStatus())) {
            if (req.getMrpStatus().contains("%") || req.getMrpStatus().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "mrpStatus", req.getMrpStatus()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "mrpStatus", req.getMrpStatus()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getAutomateDistribution())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "automateDistribution", req.getAutomateDistribution()));
        }

        if (limit > 0) {
            return queryList(SrLetterDistribution.class, conditions, session, limit);
        }
        else{
            return queryList(SrLetterDistribution.class, conditions, session);
        }

    }
}
