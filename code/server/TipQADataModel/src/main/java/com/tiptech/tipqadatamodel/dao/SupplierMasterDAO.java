/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.GUserSettings;
import com.tiptech.tipqadatamodel.dto.EffectiveDateFlagsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GBusinessUnitResponseDTO;
import com.tiptech.tipqadatamodel.dto.PartStatusResponseDTO;
import com.tiptech.tipqadatamodel.dto.SupplierBySiteCodeDTO;
import com.tiptech.tipqadatamodel.dto.SupplierListResultDTO;
import com.tiptech.tipqadatamodel.dto.SiteDetailsResultDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.sql.Clob;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import org.apache.logging.log4j.Level;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.maven.shared.utils.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "SupplierMasterDAO")
@Transactional
public class SupplierMasterDAO {
    
    final static Logger logger = LogManager.getLogger(SupplierMasterDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public SupplierBySiteCodeDTO getSupplierBySiteCode(String businessUnit){
        String sql = 
                "SELECT G_BUSINESS_UNIT.ACTIVATE_SUPPLIER_BY_SITE_CODE, \n" +
                "G_BUSINESS_UNIT.BU_IS_MASTER_BU, \n" +
                "G_BUSINESS_UNIT.PARENT_BU \n" +
                "FROM G_BUSINESS_UNIT \n" +
                "WHERE \n" +
                " (G_BUSINESS_UNIT.BUSINESS_UNIT = :businessUnit) \n" +
                " ORDER BY G_BUSINESS_UNIT.BUSINESS_UNIT_REV DESC";
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        List<Object[]> temp = query.list();
        SupplierBySiteCodeDTO response = new SupplierBySiteCodeDTO();
        
        response.setActivateSupplierBySiteCode((String)temp.get(0)[0]);
        response.setBuIsMaster((String)temp.get(0)[1]);
        response.setParentBU((String)temp.get(0)[2]);
        return response;
    }
    
    public List<SupplierListResultDTO> getSupplierList(String businessUnit,String parentBU, String queryRequest){
        
        String isoSQL = "YYYY-MM-DD HH24:MI:SS";
        StringBuilder sql = new StringBuilder(8192);
        sql.append("SELECT DISTINCT G_VENDOR.V_NUMBER, \n");     //  0              
        sql.append("G_VENDOR.V_NAME, \n");              //  1
        sql.append("G_VENDOR.V_STATUS, \n");            //  2
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("to_char(G_VENDOR.V_LAST_REC, '");   //  3
            sql.append(isoSQL); // 3
            sql.append("') AS V_LAST_REC, \n"); //3
        } else {
            sql.append("CONVERT(VARCHAR(19), G_VENDOR.V_LAST_REC, 20) AS V_LAST_REC, \n"); //  3
        }      
        sql.append("G_VENDOR.V_BUSS_CODE, \n");         //  4
        sql.append("G_VENDOR.V_LABOR_TYPE, \n");        //  5
        sql.append("G_VENDOR.V_QUALITY_RATE, \n");      //  6
        sql.append("G_VENDOR.V_DELIVER_RATE, \n");      //  7
        sql.append("G_VENDOR.V_PRICE_RATE, \n");        //  8
        sql.append("G_VENDOR.V_OTHER_RATE, \n");        //  9
        sql.append("G_VENDOR.V_OVERALL, \n");           // 10
        sql.append("G_VENDOR.V_OVERALL3, \n");          // 11
        sql.append("G_VENDOR.V_OVERALL12, \n");         // 12
        sql.append("G_VENDOR.V_QUALITY, \n");           // 13
        sql.append("G_VENDOR.V_QUALITY3, \n");          // 14
        sql.append("G_VENDOR.V_QUALITY12, \n");         // 15
        sql.append("G_VENDOR.V_PERCENT_GOAL, \n");      // 16
        sql.append("G_VENDOR.V_NUMBER_GOAL, \n");       // 17
        sql.append("G_VENDOR.V_TYPE, \n");              // 18
        sql.append("G_VENDOR.SUPPLIER_MTSN, \n");       // 19
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("to_char(G_VENDOR.DOCK_DATE, '");    // 20
            sql.append(isoSQL); // 20
            sql.append("') AS DOCK_DATE, \n"); // 20
        } else {
            sql.append("CONVERT(VARCHAR(19), G_VENDOR.DOCK_DATE, 20) AS DOCK_DATE, \n"); // 20
        }
        sql.append("G_VENDOR.R_STATUS, \n");            // 21
        sql.append("G_VENDOR.RATEMONTH, \n");           // 22
        sql.append("G_VENDOR.RATEYEAR, \n");            // 23
        sql.append("G_VENDOR.V_BUSS_TYPE, \n");         // 24
        sql.append("G_VENDOR.ACTIVITY, \n");            // 25
        sql.append("G_VENDOR.V_OVERALL6, \n");          // 26
        sql.append("G_VENDOR.V_QUALITY6, \n");          // 27
        sql.append("G_VENDOR.BUSINESS_UNIT, \n");       // 28
        sql.append("G_VENDOR.ATTACHMENT_GRP, \n");      // 29
        sql.append("G_VENDOR.SR_CATEGORY, \n");         // 30
        sql.append("G_VENDOR.PO_YR_TO_DATE_AMT, \n");   // 31
        sql.append("G_VENDOR.PYMNT_YR_TO_DATE_AMT, \n");// 32
        sql.append("G_VENDOR.PREVS_YR_PO_TOTAL_AMT, \n");// 33
        sql.append("G_VENDOR.SUPPLIER_STATUS, \n");     //34
        sql.append("G_VENDOR.APPLIES_TO_FRACAS, \n");   //35
        sql.append("G_VENDOR.PARENT_V_NUMBER, \n");     //36
        sql.append("G_VENDOR.ISSUING_AGENCY_CODE, \n"); //37
        sql.append("G_VENDOR.ENTERPRISE_IDENTIFIER, \n");//38
        sql.append("G_VENDOR.FROM_HOST, \n");           //39
        sql.append("G_VENDOR.HOST_MRP_TYPE, \n");       //40
        sql.append("G_VENDOR.HOST_ORGANIZATION, \n");   // 41
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("to_char(G_VENDOR.HOST_LAST_IMPORT_DATE, '");//42
            sql.append(isoSQL); // 42
            sql.append("') AS LAST_IMPORT_DATE, \n"); //42
        } else {
            sql.append("CONVERT(VARCHAR(19), G_VENDOR.HOST_LAST_IMPORT_DATE, 20) AS LAST_IMPORT_DATE, \n");
        }
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("to_char(G_VENDOR.DATE_LAST_LOGIN, '");// 43
            sql.append(isoSQL); // 43
            sql.append("') AS LAST_LOGIN_DATE, \n"); //43
        } else {
            sql.append("CONVERT(VARCHAR(19), G_VENDOR.DATE_LAST_LOGIN, 20) AS LAST_LOGIN_DATE, \n");
        }
        sql.append("G_VENDOR.TOOL_MFG_ONLY, \n");       // 44
        sql.append("G_VENDOR.G_VENDOR_PK, \n");         // 45
        sql.append("G_VENDOR.SUBTIER_TYPE, \n");        // 46
        sql.append("G_VENDOR.RI_ACTIVITY, \n");         // 47
        sql.append("G_VENDOR.PO_ACTIVITY, \n");         // 48
        sql.append("G_VENDOR.NC_ACTIVITY, \n");         // 49
        sql.append("G_VENDOR_SITES.CONTACT1, \n");      // 50
        sql.append("G_VENDOR_SITES.CONTACT1_PHONE, \n");// 51
        sql.append("G_VENDOR_SITES.CONTACT1_EMAIL, \n");// 52
        sql.append("G_VENDOR_REPORT_SETUP.V_QUAL_EMAIL, \n");//53
        sql.append("G_VENDOR_REPORT_SETUP.V_QUAL_FIRST, \n");//54
        sql.append("G_VENDOR_REPORT_SETUP.V_QUAL_LAST, \n");//55
        sql.append("G_VENDOR_REPORT_SETUP.LETTER_GROUP, \n");//56
        sql.append("SR_STAT_CHANGE.NEW_STATUS, \n");    // 57
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("to_char(G_VENDOR_SURVEY.SURVEY_LAST, '");  // 58
            sql.append(isoSQL); // 58
            sql.append("') AS SURVEY_LAST, \n"); // 58
        } else {
            sql.append("CONVERT(VARCHAR(19), G_VENDOR_SURVEY.SURVEY_LAST, 20) AS SURVEY_LAST, \n");
        }
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("to_char(G_VENDOR_SURVEY.SURVEY_NEXT, '");  // 59
            sql.append(isoSQL); // 59
            sql.append("') AS SURVEY_NEXT, \n"); // 59
        } else {
            sql.append("CONVERT(VARCHAR(19), G_VENDOR_SURVEY.SURVEY_NEXT, 20) AS SURVEY_NEXT, \n");
        }
        sql.append("G_VENDOR_SURVEY.SURVEY_TYPE, \n");  // 60
        sql.append("G_VENDOR_SURVEY.APP_CLASS, \n");    // 61
        sql.append("G_VENDOR_SURVEY.SURVEY_REQ, \n");   // 62
        sql.append("G_VENDOR_SURVEY.SURVEY_BY, \n");    // 63
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append("to_char(G_VENDOR_SURVEY.S_FOLLOW_DUE, '"); //64
            sql.append(isoSQL); // 64
            sql.append("') AS S_FOLLOW_DUE, \n"); //64
        } else {
            sql.append("CONVERT(VARCHAR(19), G_VENDOR_SURVEY.S_FOLLOW_DUE, 20) AS S_FOLLOW_DUE, \n");
        }
        sql.append("G_VENDOR_SITES.SITE_CODE \n");      // 65
        sql.append("FROM G_VENDOR \n");
        sql.append("Left JOIN G_VENDOR_SITES ON \n");
        sql.append("    (G_VENDOR.V_NUMBER = G_VENDOR_SITES.V_NUMBER) \n");
        sql.append("    AND (G_VENDOR.BUSINESS_UNIT = G_VENDOR_SITES.BUSINESS_UNIT) \n");
        sql.append("LEFT JOIN G_VENDOR_REPORT_SETUP ON \n");
        sql.append("    (G_VENDOR.BUSINESS_UNIT = G_VENDOR_REPORT_SETUP.BUSINESS_UNIT) \n");
        sql.append("    AND (G_VENDOR.V_NUMBER = G_VENDOR_REPORT_SETUP.SUPPLIER) \n");
        sql.append("LEFT JOIN SR_STAT_CHANGE ON \n");
        sql.append("     (G_VENDOR.V_NUMBER = SR_STAT_CHANGE.V_NUMBER) \n");
        sql.append("     AND G_VENDOR.BUSINESS_UNIT = SR_STAT_CHANGE.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_VENDOR_SURVEY ON \n");
        sql.append("   (G_VENDOR.V_NUMBER = G_VENDOR_SURVEY.SUPPLIER) \n");
        sql.append("   AND (G_VENDOR.BUSINESS_UNIT = G_VENDOR_SURVEY.BUSINESS_UNIT) \n");
        if (!StringUtils.isEmpty(queryRequest) && ( queryRequest != null ))
        {
            if ( queryRequest.contains("SR_P_CODES") ) {
                sql.append("LEFT OUTER JOIN SR_P_CODES ON \n");
                sql.append("   (SR_P_CODES.SUPPLIER_NUMBER = G_VENDOR.V_NUMBER) \n");
                sql.append("   AND (SR_P_CODES.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT) \n");
            }
        }
        sql.append(" WHERE G_VENDOR_SITES.USE_FOR_REPORTS = 'T' \n");
        sql.append(" AND SR_STAT_CHANGE.NEW_STATUS = 'A' \n");
        sql.append("    AND G_VENDOR.BUSINESS_UNIT = :businessUnit \n");
        sql.append("    AND (G_VENDOR_SITES.SITE_CODE = G_VENDOR_REPORT_SETUP.SITE_CODE) \n");

        if(parentBU != null && parentBU.length() > 0){
            sql.append(" AND ((G_VENDOR_SITES.SITE_CODE = G_VENDOR_SURVEY.SITE_CODE) OR G_VENDOR.BUSINESS_UNIT = :parentBU)");
        } else {
            sql.append(" AND (G_VENDOR_SITES.SITE_CODE = G_VENDOR_SURVEY.SITE_CODE)");       
        }
        
        //Must Start with and 
        if (!StringUtils.isEmpty(queryRequest) && ( queryRequest != null ))
        {
           sql.append(queryRequest);         
        }
        logger.log(Level.DEBUG, "SupplierMasterDAO: " + sql.toString());
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        if(parentBU != null){
            query.setParameter("parentBU", parentBU);
        }
        List<Object[]> queryResponse = query.list();
        List<SupplierListResultDTO> response = new ArrayList();
        DateTimeFormatter dtf = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
        Date date;
        for(Object item[] : queryResponse){
            SupplierListResultDTO supplier = new SupplierListResultDTO();
            
            supplier.setSupplier((String)item[0]);
            supplier.setSupplierName((String)item[1]);
            supplier.setMRP_Status((String)item[2]);
            date = null;
            try {               
                if ( ! StringHelper.isNullorEmpty((String)item[3]) ) {
                    ZonedDateTime zdt = (LocalDateTime.parse((String)item[3],dtf)).atZone(ZoneId.of("Z"));
                    date = Date.from(zdt.toInstant());
                }
            } catch (DateTimeParseException e) {
                date = null;
            }
            supplier.setLastReceipt(date);
            supplier.setBusinessCode((String)item[4]);
            supplier.setLaborType((String)item[5]);
            supplier.setQualityRating((String)item[6]);
            supplier.setDeliveryRating((String)item[7]);
            supplier.setPriceRating((String)item[8]);
            supplier.setOtherRating((String)item[9]);
            supplier.setOverall1Month((item[10] != null)?((BigDecimal)item[10]) : null);
            supplier.setOverall3Month((item[11] != null)?((BigDecimal)item[11]) : null);
            supplier.setOverall12Month((item[12] != null)?((BigDecimal)item[12]) : null);
            supplier.setQuality1Month((item[13] != null)?((BigDecimal)item[13]) : null);
            supplier.setQuality3Month((item[14] != null)?((BigDecimal)item[14]) : null);
            supplier.setQuality12Month((item[15] != null)?((BigDecimal)item[15]) : null);
            supplier.setPerGoal((item[16] != null)?((BigDecimal)item[16]) : null);
            supplier.setNumericGoal((item[17] != null)?((BigDecimal)item[17]) : null);
            supplier.setSupplierType((String)item[18]);
            supplier.setSupplierMtsn((item[19] != null )?((BigDecimal)item[19]).longValueExact():0L);
            date = null;
            try {               
                if ( ! StringHelper.isNullorEmpty((String)item[20]) ) {
                    ZonedDateTime zdt = (LocalDateTime.parse((String)item[20],dtf)).atZone(ZoneId.of("Z"));
                    date = Date.from(zdt.toInstant());
                }
            } catch (DateTimeParseException e) {
                date = null;
            }
            supplier.setDateReceivedOnDock(date);
            supplier.setRStatus((String)item[21]);
            supplier.setLastMonthRated((item[23] != null)?((BigDecimal)item[23]) : null);
            supplier.setLastYearRated((item[24] != null)?((BigDecimal)item[24]) : null);
            supplier.setOverall6Month((item[26] != null)?((BigDecimal)item[26]) : null);
            supplier.setQuality6Month((item[27] != null)?((BigDecimal)item[27]) : null);
            supplier.setBusinessUnit((String)item[28]);
            supplier.setSrCategory((String)item[30]);
            supplier.setPoYearToDate((item[31] != null)?((BigDecimal)item[31]) : null);
            supplier.setPaymentYearToDate((item[32] != null)?((BigDecimal)item[32]) : null); 
            supplier.setPreviousYearPOTotal((item[33] != null)?((BigDecimal)item[33]) : null);
            supplier.setSupplierStatus((String)item[34]);
            supplier.setAppliesToFRACAS((String)item[35]);
            supplier.setParentSupplierID((String)item[36]);
            date = null;
            try {               
                if ( ! StringHelper.isNullorEmpty((String)item[43]) ) {
                    ZonedDateTime zdt = (LocalDateTime.parse((String)item[43],dtf)).atZone(ZoneId.of("Z"));
                    date = Date.from(zdt.toInstant());
                }
            } catch (DateTimeParseException e) {
                date = null;
            }
            supplier.setDateSupplierLastLoggedIn(date);
            supplier.setSupplierLimitedToToolManufacturing((String)item[44]);
            supplier.setSubtierType((String)item[46]);
            supplier.setQualityContact((String)item[50]);
            supplier.setQualityContactPhone((String)item[51]);
            supplier.setQualityContactEmail((String)item[52]);
            supplier.setRatingLetterContactFirstName((String)item[54]);
            supplier.setRatingLetterContactLastName((String)item[55]);
            supplier.setPrintGroup((String)item[56]);
            date = null;
            try {               
                if ( ! StringHelper.isNullorEmpty((String)item[58]) ) {
                    ZonedDateTime zdt = (LocalDateTime.parse((String)item[58],dtf)).atZone(ZoneId.of("Z"));
                    date = Date.from(zdt.toInstant());
                }
            } catch (DateTimeParseException e) {
                date = null;
            }
            supplier.setDateLastSurveyed(date);
            date = null;
            try {               
                if ( ! StringHelper.isNullorEmpty((String)item[59]) ) {
                    ZonedDateTime zdt = (LocalDateTime.parse((String)item[59],dtf)).atZone(ZoneId.of("Z"));
                    date = Date.from(zdt.toInstant());
                }
            } catch (DateTimeParseException e) {
                date = null;
            }
            supplier.setDateSurveyDue(date);
            supplier.setSurveyType((String)item[60]);
            supplier.setSurveyApprovedClass((String)item[61]);
            supplier.setSurveyRequired((String)item[62]);
            supplier.setSurveyBy((String)item[63]);
            date = null;
            try {               
                if ( ! StringHelper.isNullorEmpty((String)item[64]) ) {
                    ZonedDateTime zdt = (LocalDateTime.parse((String)item[64],dtf)).atZone(ZoneId.of("Z"));
                    date = Date.from(zdt.toInstant());
                }
            //Date date = format.parse(item[63], DateTimeFormatter.ISO_LOCAL_DATE_TIME);
            } catch (DateTimeParseException e) {
                date = null;
            }
            supplier.setDateFollowupDue(date); // from item[64]
            supplier.setSiteCode((String)item[65]);
            
           response.add(supplier);
        }
        
        return response;
    }
    
    public SiteDetailsResultDTO getSiteDetails(String businessUnit,String VNumber, String siteCode){
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append( 
                "SELECT DISTINCT G_VENDOR_SITES.* \n" +
                    "FROM G_VENDOR \n" +
                    "Left JOIN G_VENDOR_SITES ON \n" +
                    "    (G_VENDOR.V_NUMBER = G_VENDOR_SITES.V_NUMBER) \n" +
                    "    AND (G_VENDOR.BUSINESS_UNIT = G_VENDOR_SITES.BUSINESS_UNIT) \n" +
                    "LEFT JOIN G_VENDOR_REPORT_SETUP ON \n" +
                    "    (G_VENDOR.BUSINESS_UNIT = G_VENDOR_REPORT_SETUP.BUSINESS_UNIT) \n" +
                    "    AND (G_VENDOR.V_NUMBER = G_VENDOR_REPORT_SETUP.SUPPLIER) \n" +
                    "LEFT JOIN SR_STAT_CHANGE ON \n" +
                    "     (G_VENDOR.V_NUMBER = SR_STAT_CHANGE.V_NUMBER) \n"+
                    "     AND G_VENDOR.BUSINESS_UNIT = SR_STAT_CHANGE.BUSINESS_UNIT \n" +
                    "LEFT JOIN G_VENDOR_SURVEY ON \n" +
                    "   (G_VENDOR.V_NUMBER = G_VENDOR_SURVEY.SUPPLIER) \n" +
                    "   AND (G_VENDOR.BUSINESS_UNIT = G_VENDOR_SURVEY.BUSINESS_UNIT) \n" +
                    "WHERE G_VENDOR_SITES.USE_FOR_REPORTS = 'T' \n" +
                        "AND G_VENDOR.BUSINESS_UNIT = :businessUnit \n" +
                        "AND G_VENDOR.V_NUMBER = :VNumber \n" +
                        "AND SR_STAT_CHANGE.NEW_STATUS = 'A' \n"+
                        "AND SR_STAT_CHANGE.SITE_CODE = G_VENDOR_SITES.SITE_CODE \n" +
                        "AND SR_STAT_CHANGE.C_DATETIME = (SELECT MAX(C_DATETIME) FROM SR_STAT_CHANGE WHERE BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT AND V_NUMBER = G_VENDOR.V_NUMBER AND SITE_CODE = G_VENDOR_SITES.SITE_CODE) \n"+
                        "AND G_VENDOR_SITES.SITE_CODE = :siteCode \n" +
                        "AND (G_VENDOR_SITES.SITE_CODE = G_VENDOR_REPORT_SETUP.SITE_CODE) \n" + 
                        " AND (G_VENDOR_SITES.SITE_CODE = G_VENDOR_SURVEY.SITE_CODE)");       
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("VNumber", VNumber);
        query.setParameter("siteCode", siteCode);
        
        Object[]  item = (Object[]) query.uniqueResult();
        
        SiteDetailsResultDTO siteDetails = new SiteDetailsResultDTO();
        
        if ( item == null) {
            return siteDetails;
        } else {
         
            siteDetails.setVNumber((String)item[0]);
            siteDetails.setSiteCode((String)item[1]);
            siteDetails.setBusinessUnit((String)item[2]);
            siteDetails.setAdd1((String)item[3]);
            siteDetails.setAdd2((String)item[4]);
            siteDetails.setAdd3((String)item[5]);
            siteDetails.setCity((String)item[6]);
            siteDetails.setState((String)item[7]);
            siteDetails.setZip((String)item[8]);
            siteDetails.setProvince((String)item[9]);
            siteDetails.setCounty((String)item[10]);
            siteDetails.setPhone((String)item[12]);
            siteDetails.setFax((String)item[13]);
            siteDetails.setWww((String)item[14]);
            siteDetails.setContact1((String)item[15]);
            siteDetails.setContact1Phone((String)item[16]);
            siteDetails.setContact1Email((String)item[17]);
            siteDetails.setContact2((String)item[18]);
            siteDetails.setContact2Phone((String)item[19]);
            siteDetails.setContact2Email((String)item[20]);
            siteDetails.setRStatus((String)item[22]);
            siteDetails.setAdd4((String)item[23]);
            siteDetails.setAdd5((String)item[24]);
            siteDetails.setAdd6((String)item[25]);
            siteDetails.setHostSiteId((String)item[27]);
            siteDetails.setEntidDCageCode((String)item[43]);
            siteDetails.setEntidLdDoDaac((String)item[45]);
            siteDetails.setEntidUnDuns((String)item[47]);
            siteDetails.setGVendorSitesPk(((BigDecimal)item[59]).longValueExact());
            siteDetails.setDfltIntQualContactApprvlGroup((String)item[60]);
            siteDetails.setDfltIntQualContactLoginId((String)item[61]);
            siteDetails.setIacDCageCode((String)item[28]);
            siteDetails.setIacLdDoDaac((String)item[30]);
            siteDetails.setIacUnDuns((String)item[32]);
            siteDetails.setUseForReports((String)item[21]);
            siteDetails.setIacLbAnsiTi220((String)item[29]);
            siteDetails.setIacLhEhibcc((String)item[31]);
            siteDetails.setIacEanUcc0((String)item[33]);
            siteDetails.setIacEanUcc1((String)item[34]);
            siteDetails.setIacEanUcc2((String)item[35]);
            siteDetails.setIacEanUcc3((String)item[36]);
            siteDetails.setIacEanUcc4((String)item[37]);
            siteDetails.setIacEanUcc5((String)item[38]);
            siteDetails.setIacEanUcc6((String)item[39]);
            siteDetails.setIacEanUcc7((String)item[40]);
            siteDetails.setIacEanUcc8((String)item[41]);
            siteDetails.setIacEanUcc9((String)item[42]);
            siteDetails.setCodeUsedForUid((String)item[58]);
   
        return siteDetails;
        }
    }
    
    public List<PartStatusResponseDTO> getPartStatusList(String businessUnit, String supplierNumber, String siteCode){
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append( 
        "SELECT SR_PART_NUMBER_STATUS.*, \n" +
                "G_ITEM_MASTER.PART_DESC, \n" +
                "G_ITEM_MASTER.COMM_REF_NUM \n" +
                "FROM \n" +
                "G_ITEM_MASTER, \n" +
                "SR_PART_NUMBER_STATUS \n" +
                "WHERE \n" +
                    "SR_PART_NUMBER_STATUS.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER AND \n" +
                    "SR_PART_NUMBER_STATUS.BUSINESS_UNIT = G_ITEM_MASTER.BUSINESS_UNIT AND \n" +
                    "SR_PART_NUMBER_STATUS.BUSINESS_UNIT = :businessUnit AND \n" +
                    "SR_PART_NUMBER_STATUS.SUPPLIER_NUMBER = :supplierNumber AND \n" +
                    "SR_PART_NUMBER_STATUS.SITE_CODE = :siteCode \n");
                                        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("supplierNumber", supplierNumber);
        query.setParameter("siteCode", siteCode);
        List<Object[]> queryResponse = query.list();
        List<PartStatusResponseDTO> response = new ArrayList();
        for(Object item[] : queryResponse){
            PartStatusResponseDTO partStatus = new PartStatusResponseDTO();
            
            partStatus.setSupplierNumber((String)item[0]);
            partStatus.setSiteCode((String)item[3]);
            partStatus.setPartNumber((String)item[1]);
            partStatus.setPartDesc((String)item[13]);
            partStatus.setCommRefNum((String)item[14]);
            partStatus.setSupplierStatus((String)item[2]);
            partStatus.setEffectiveFrom((Date)item[10]);
            partStatus.setEffectiveTo((Date)item[11]);
            partStatus.setWhoModified((String)item[4]);
            partStatus.setDateModified((Date)item[5]);
            partStatus.setHostOrganization((String)item[7]);
            partStatus.setBusinessUnit((String)item[9]);
            partStatus.setSrPartNumberStatusPk(((BigDecimal)item[12]).longValueExact());
           response.add(partStatus);
        }
        
        return response;
    }
    
        public GBusinessUnitResponseDTO getHostOrganization(String businessUnit){
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append( 
                     "SELECT BUSINESS_UNIT, HOST_ORGANIZATION_ASL_DEFAULT, \n" +
                        " HOST_ORGANIZATION_ASL_ENABLED, HOST_ORGANIZATION_ASL_LIST \n" +
                        " FROM G_BUSINESS_UNIT \n" +
                        " WHERE R_STATUS = 'A' AND \n" +
                        " BUSINESS_UNIT = :businessUnit " );
                
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        Object[]  item = (Object[]) query.uniqueResult();
        
        GBusinessUnitResponseDTO gbuResponse = new GBusinessUnitResponseDTO();
         
        GBusinessUnit gbu = new GBusinessUnit();
        gbu.setBusinessUnit((String)item[0]);
        gbu.setHostOrganizationAslDefault((String)item[1]);
        gbu.setHostOrganizationAslEnabled((String)item[2]);
        gbu.setHostOrganizationAslList((String)item[3]);
  
        gbuResponse.setBuRecord(gbu);
        return gbuResponse;    
    }
        
    public EffectiveDateFlagsResponseDTO getEffectiveDateFlags(String businessUnit, String supplierNumber){
        
        StringBuilder sql = new StringBuilder(2048);
        sql.append( 
        "select sr_setup.part_status_effective_from, sr_setup.part_status_effective_to \n" +
            " from g_vendor, sr_setup \n" + 
            " where sr_setup.business_unit = g_vendor.business_unit and \n" + 
            " sr_setup.sr_category = g_vendor.sr_category and \n" +
            " g_vendor.v_number = :supplierNumber and \n" + 
            " g_vendor.business_unit = :businessUnit and \n " + 
            " sr_setup.r_status = 'A' \n");
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("supplierNumber", supplierNumber);
        Object[]  item = (Object[]) query.uniqueResult();
        
        EffectiveDateFlagsResponseDTO response = new EffectiveDateFlagsResponseDTO();
         
        response.setEffectiveFromFlag((String)item[0]);
        response.setEffectiveToFlag((String)item[1]);
        
        return response;    
    }
    
        public Boolean deletePartStatus(Long srPartNumberStatusPk){
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM SR_PART_NUMBER_STATUS \n" +
                    "WHERE SR_PART_NUMBER_STATUS_PK= :SR_PART_NUMBER_STATUS_PK");     
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("SR_PART_NUMBER_STATUS_PK", srPartNumberStatusPk);
        query.executeUpdate();
        return true;
    }
    
    public Boolean deleteCommodityStatus(Long srCommodityStatusPk){
        Session session = sessionFactory.getCurrentSession();
        
        StringBuilder sb = new StringBuilder(2000);
        sb.append("DELETE FROM SR_COMMODITY_STATUS \n" +
                    "WHERE SR_COMMODITY_STATUS_PK= :SR_COMMODITY_STATUS_PK");     
        SQLQuery query = session.createSQLQuery(sb.toString());
        query.setParameter("SR_COMMODITY_STATUS_PK", srCommodityStatusPk);
        query.executeUpdate();
        return true;
    }
    
    public GUserSettings updateGUserSettings(String loginId, String queryName, String queryDetails, boolean isDefault){
        
        String MODULE = "WEB";
        String SPECIFIC_NAME = "SAVED_QUERIES";
        String GENERIC_NAME = "suppliermaster";
        String SETTING_TYPE = "4";
        Long VERSION = isDefault ? 1L : 0L;
        
        
        Session session = sessionFactory.getCurrentSession();
        // If this record is default query, update the version for all the other queries to 0
        if (isDefault) {
//            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(GUserSettings.class);
            cr.add(Restrictions.eq("loginid", loginId));
            cr.add(Restrictions.eq("module", MODULE));
            cr.add(Restrictions.eq("specificName", SPECIFIC_NAME));
            cr.add(Restrictions.eq("settingType", SETTING_TYPE));
            cr.add(Restrictions.eq("genericName", GENERIC_NAME));
            List l = cr.list();
            if (l.size() > 0) {
                List<GUserSettings> gUserSettings = (List<GUserSettings>)l;
                
                StringBuilder sql = new StringBuilder(2048);
                sql.append(" UPDATE G_USER_SETTINGS ");
                sql.append(" SET VERSION = :version ");
                sql.append(" WHERE LOGINID = :loginid ");
                sql.append(" AND MODULE = :module ");
                sql.append(" AND SETTING_TYPE = :settingType ");
                sql.append(" AND GENERIC_NAME = :genericName ");
                sql.append(" AND SPECIFIC_NAME = :specificName ");
                SQLQuery query = session.createSQLQuery(sql.toString());
                query.setParameter("version", 0);
                query.setParameter("loginid", loginId);
                query.setParameter("module", MODULE);
                query.setParameter("settingType", SETTING_TYPE);
                query.setParameter("genericName", GENERIC_NAME);
                query.setParameter("specificName", SPECIFIC_NAME);
                query.executeUpdate();
//                session.close();
            } else {
//                session.close();
            }
        }
//        Session session = sessionFactory.getCurrentSession();
        
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("module", MODULE));
        cr.add(Restrictions.eq("specificName", SPECIFIC_NAME));
        cr.add(Restrictions.eq("settingType", SETTING_TYPE));
        cr.add(Restrictions.eq("genericName", GENERIC_NAME));
//        if(!StringHelper.isNullorEmpty(queryName)){
            cr.add(Restrictions.eq("SData", queryName));
//        }else{
//            cr.add(Restrictions.isNull("SData"));
//        }
        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
//        try {
            if (gUserSettings == null) {
                gUserSettings = new GUserSettings();
                gUserSettings.setLoginid(loginId);
                gUserSettings.setModule(MODULE);
                gUserSettings.setSettingType(SETTING_TYPE);
                gUserSettings.setGenericName(GENERIC_NAME);
                gUserSettings.setSpecificName(SPECIFIC_NAME);
                gUserSettings.setSData(queryName);
                gUserSettings.setVersion(VERSION);
                Clob clob = org.hibernate.Hibernate.getLobCreator(session).createClob(queryDetails);
                
                gUserSettings.setLData(clob);
                session.save(gUserSettings);
                return gUserSettings;
            } else {
                // rjw: not sure why, but during update the version is being updated from 3 to 4, 
                // so used executeUpdate instead to just update the 1 field
                //   gUserSettings.setLData(lData);
                //   session.update(gUserSettings);
        
                StringBuilder sql = new StringBuilder(2048);
                sql.append("UPDATE G_USER_SETTINGS ");
                sql.append("SET L_DATA = :ldata ");
                sql.append(",VERSION = :version ");
                sql.append("WHERE G_USER_SETTINGS_PK = :gUserSettingsPK ");
                SQLQuery query = session.createSQLQuery(sql.toString());
                query.setParameter("gUserSettingsPK", gUserSettings.getGUserSettingsPk());
                query.setParameter("version", VERSION);
                // rjw: doing update via execute, needed to treat as string or 
                //  the L_DATA was getting corrupted.
                query.setParameter("ldata", queryDetails);
                query.executeUpdate();
                return gUserSettings;
            }            
//        } catch (Exception e) {
//            return false;
//        }
    }

    public List<GUserSettings> getUserSavedQueries(String loginId) {
        String MODULE = "WEB";
        String SPECIFIC_NAME = "SAVED_QUERIES";
        String GENERIC_NAME = "suppliermaster";
        String SETTING_TYPE = "4";
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("module", MODULE));
        cr.add(Restrictions.eq("specificName", SPECIFIC_NAME));
        cr.add(Restrictions.eq("settingType", SETTING_TYPE));
        cr.add(Restrictions.eq("genericName", GENERIC_NAME));
        
        List l = cr.list();
//        GUserSettings gUserSettings = (GUserSettings)cr.list();
        List<GUserSettings> gUserSettings = (List<GUserSettings>)l;
        
        return gUserSettings;
    }

    public void deleteUserSavedQuery(String loginId, String queryName) {
        String MODULE = "WEB";
        String SPECIFIC_NAME = "SAVED_QUERIES";
        String GENERIC_NAME = "suppliermaster";
        String SETTING_TYPE = "4";
        
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GUserSettings.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("module", MODULE));
        cr.add(Restrictions.eq("specificName", SPECIFIC_NAME));
        cr.add(Restrictions.eq("settingType", SETTING_TYPE));
        cr.add(Restrictions.eq("genericName", GENERIC_NAME));
        cr.add(Restrictions.eq("SData", queryName));
    
        GUserSettings gUserSettings = (GUserSettings)cr.uniqueResult();
        
        if (gUserSettings != null) {
            session.delete(gUserSettings);
        }
        
    }
        
    public List<String> getVNumbers(String businessUnit,String parentBU, String queryRequest){
        
        StringBuilder sql = new StringBuilder(8192);
        sql.append("SELECT DISTINCT G_VENDOR.V_NUMBER \n");     //  0              
        sql.append("FROM G_VENDOR \n");
        sql.append("Left JOIN G_VENDOR_SITES ON \n");
        sql.append("    (G_VENDOR.V_NUMBER = G_VENDOR_SITES.V_NUMBER) \n");
        sql.append("    AND (G_VENDOR.BUSINESS_UNIT = G_VENDOR_SITES.BUSINESS_UNIT) \n");
        sql.append("LEFT JOIN G_VENDOR_REPORT_SETUP ON \n");
        sql.append("    (G_VENDOR.BUSINESS_UNIT = G_VENDOR_REPORT_SETUP.BUSINESS_UNIT) \n");
        sql.append("    AND (G_VENDOR.V_NUMBER = G_VENDOR_REPORT_SETUP.SUPPLIER) \n");
        sql.append("LEFT JOIN SR_STAT_CHANGE ON \n");
        sql.append("     (G_VENDOR.V_NUMBER = SR_STAT_CHANGE.V_NUMBER) \n");
        sql.append("     AND G_VENDOR.BUSINESS_UNIT = SR_STAT_CHANGE.BUSINESS_UNIT \n");
        sql.append("LEFT JOIN G_VENDOR_SURVEY ON \n");
        sql.append("   (G_VENDOR.V_NUMBER = G_VENDOR_SURVEY.SUPPLIER) \n");
        sql.append("   AND (G_VENDOR.BUSINESS_UNIT = G_VENDOR_SURVEY.BUSINESS_UNIT) \n");
        if (!StringUtils.isEmpty(queryRequest) && ( queryRequest != null ))
        {
            if ( queryRequest.contains("SR_P_CODES") ) {
                sql.append("LEFT OUTER JOIN SR_P_CODES ON \n");
                sql.append("   (SR_P_CODES.SUPPLIER_NUMBER = G_VENDOR.V_NUMBER) \n");
                sql.append("   AND (SR_P_CODES.BUSINESS_UNIT = G_VENDOR.BUSINESS_UNIT) \n");
            }
        }
        sql.append(" WHERE G_VENDOR_SITES.USE_FOR_REPORTS = 'T' \n");
        sql.append(" AND SR_STAT_CHANGE.NEW_STATUS = 'A' \n");
        sql.append("    AND G_VENDOR.BUSINESS_UNIT = :businessUnit \n");
        sql.append("    AND (G_VENDOR_SITES.SITE_CODE = G_VENDOR_REPORT_SETUP.SITE_CODE) \n");

        if(parentBU != null && parentBU.length() > 0){
            sql.append(" AND ((G_VENDOR_SITES.SITE_CODE = G_VENDOR_SURVEY.SITE_CODE) OR G_VENDOR.BUSINESS_UNIT = :parentBU)");
        } else {
            sql.append(" AND (G_VENDOR_SITES.SITE_CODE = G_VENDOR_SURVEY.SITE_CODE)");       
        }
        
        //Must Start with and 
        if (!StringUtils.isEmpty(queryRequest) && ( queryRequest != null ))
        {
           sql.append(queryRequest);         
        }
        logger.log(Level.DEBUG, "SupplierMasterDAO: " + sql.toString());
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        if(parentBU != null){
            query.setParameter("parentBU", parentBU);
        }
        List<String> queryResponse = query.list();
        List<String> response = new ArrayList<String>();
        for(String item : queryResponse){
            response.add(item);
        }
        
        return response;
    }
    
}