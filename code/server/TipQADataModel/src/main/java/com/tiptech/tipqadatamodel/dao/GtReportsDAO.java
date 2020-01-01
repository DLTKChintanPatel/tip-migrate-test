// LINT_TAG 140772ABE4518EF4190050E866D10890DB895D76A0977AAD7F51A6F9B9DF390A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.CalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleObjDTO;
import com.tiptech.tipqadatamodel.dto.CertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.GtCertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GtPmScheduleDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleObjDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import static java.util.Objects.isNull;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */
@Repository(value = "GtReportsDAO")
@Transactional
public class GtReportsDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<CalibrationScheduleDTO> calibrationScheduleGroup(GtCalibrationScheduleDTO req, List<String> businuessUnitList){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT DISTINCT \n");
        //Select proper group by fields
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            if("T".equals(req.getGroupBy())) {
                sql.append(" NVL(GT_MASTER.TECHNICIAN,'') as Group_By_Field, (select FIRSTNAME || '  ' || LASTNAME from AC_IDS where (GT_MASTER.TECHNICIAN = AC_IDS.LOGINID)) As Group_By_Field_Desc, \n");     
            } else {
                sql.append(" NVL(GT_MASTER.LOCATION,'') as Group_By_Field, GT_LOCATION.LOCATION_DESC As Group_By_Field_Desc, \n");
            }
        } else {
            if("T".equals(req.getGroupBy())) {
                sql.append(" ISNULL(GT_MASTER.TECHNICIAN,'') as Group_By_Field, (select FIRSTNAME+ '  ' +LASTNAME from AC_IDS where (GT_MASTER.TECHNICIAN = AC_IDS.LOGINID)) As Group_By_Field_Desc, \n");     
            } else {
                sql.append(" ISNULL(GT_MASTER.LOCATION,'') as Group_By_Field, GT_LOCATION.LOCATION_DESC As Group_By_Field_Desc, \n");
            }
        }
        //Keeping all joins in because it does they may be used by conditions and does not hurt if no conditions are present
        sql.append(" GT_MASTER.GTYPE,  GT_MASTER.STOCK_ROOM \n");
        sql.append(" FROM  GT_MASTER LEFT \n");
        sql.append(" JOIN GT_LOCATION ON  (GT_MASTER.LOCATION=GT_LOCATION.LOCATION)  AND \n");
        sql.append(" (GT_MASTER.BUSINESS_UNIT=GT_LOCATION.BUSINESS_UNIT)  AND \n");
        sql.append(" (GT_MASTER.GTYPE=GT_LOCATION.GTYPE)  AND \n");
        sql.append(" (GT_MASTER.STOCK_ROOM=GT_LOCATION.STOCK_ROOM)  LEFT JOIN GT_TOOL_USE ON \n");
        sql.append(" (GT_MASTER.TOOL_NUM=GT_TOOL_USE.TOOL_NUM)  AND \n");
        sql.append(" (GT_MASTER.BUSINESS_UNIT=GT_TOOL_USE.BUSINESS_UNIT)  AND \n");
        sql.append(" (GT_MASTER.GTYPE=GT_TOOL_USE.GTYPE)  LEFT JOIN GT_STATUS ON \n");
        sql.append(" (GT_MASTER.GT_STATUS_CODE=GT_STATUS.GT_STATUS_CODE)  AND \n");
        sql.append(" (GT_STATUS.BUSINESS_UNIT IN (:businessUnitList)) \n");
        //add in conditions
        sql.append("WHERE GT_MASTER.r_status = 'A' AND GT_MASTER.BUSINESS_UNIT IN (:businessUnitList) \n");
        sql.append(calibrationScheduleConditions(req));
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businuessUnitList);
        //create return object
        List<Object[]> queryResponse = query.list();
        List<CalibrationScheduleDTO> response = new ArrayList<>();
        for (Object item[] : queryResponse) {
            CalibrationScheduleDTO tmp = new CalibrationScheduleDTO(item);
            response.add(tmp);
        }
        return response;
    }
    
    public List<CalibrationScheduleObjDTO> calibrationScheduleObj(GtCalibrationScheduleDTO req, List<String> businuessUnitList, String groupBy, String groupByToolType, String groupByStockRoom){
        StringBuilder sql = new StringBuilder(2048);
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append(" SELECT count(*) AS COUNT, GT_MASTER.GTYPE,GT_MASTER.STOCK_ROOM, \n");
        } else {
            sql.append(" SELECT cast(count(*) as numeric(32,8)) AS COUNT, GT_MASTER.GTYPE,GT_MASTER.STOCK_ROOM, \n");
        }
        sql.append(" GT_MASTER.TOOL_NUM, GT_MASTER.CATEGORY,GT_MASTER.LOCATION, GT_MASTER.BUSINESS_UNIT, \n");
        sql.append(" GT_MASTER.LOCATION_CODE,GT_MASTER.TOOL_NUM_DESC, GT_MASTER.FREQUENCY, \n");
        sql.append(" GT_MASTER.COMM_REF_NUM, GT_MASTER.TECHNICIAN,GT_MASTER.CAL_DUE_DATE, \n");
        sql.append(" GT_MASTER.CAL_USES, \n");
        sql.append(" GT_MASTER.CAL_INT_OR_EXT,GT_MASTER.CAL_STANDARD,GT_MASTER.GT_STATUS_CODE, \n");
        sql.append(" GT_MASTER.STATUS_CODE_LOGIN,GT_MASTER.CAL_STATUS, \n");
        sql.append(" GT_LOCATION.LOCATION_DESC, GT_TOOL_USE.WORK_CENTER, \n");
        //Select proper group by fields
        if("T".equals(req.getGroupBy())) {
            if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
                sql.append(" GT_MASTER.TECHNICIAN as Group_By_Field, (select FIRSTNAME || '  ' || LASTNAME from AC_IDS where (GT_MASTER.TECHNICIAN = AC_IDS.LOGINID)) As Group_By_Field_Desc, \n");
            } else {
                sql.append(" GT_MASTER.TECHNICIAN as Group_By_Field, (select FIRSTNAME+ '  ' +LASTNAME from AC_IDS where (GT_MASTER.TECHNICIAN = AC_IDS.LOGINID)) As Group_By_Field_Desc, \n");
            }
        } else {
            sql.append(" GT_MASTER.LOCATION as Group_By_Field, GT_LOCATION.LOCATION_DESC As Group_By_Field_Desc,  \n");
        }
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append(" (select FIRSTNAME || '  ' || LASTNAME from AC_IDS where (GT_MASTER.STATUS_CODE_LOGIN = AC_IDS.LOGINID)) As \n");
        } else {
            sql.append(" (select FIRSTNAME+ '  ' +LASTNAME from AC_IDS where (GT_MASTER.STATUS_CODE_LOGIN = AC_IDS.LOGINID)) As \n");
        }
        sql.append(" STAT_CODE_LOGIN_FULLNAME , \n");
        sql.append(" GT_STATUS.PREVENT_TOOLS_FROM_REPORT FROM  GT_MASTER LEFT JOIN GT_LOCATION ON \n");
        sql.append(" (GT_MASTER.LOCATION=GT_LOCATION.LOCATION)  AND  \n");
        sql.append(" (GT_MASTER.BUSINESS_UNIT=GT_LOCATION.BUSINESS_UNIT)  AND \n");
        sql.append(" (GT_MASTER.GTYPE=GT_LOCATION.GTYPE)  AND \n");
        sql.append(" (GT_MASTER.STOCK_ROOM=GT_LOCATION.STOCK_ROOM)  LEFT JOIN GT_TOOL_USE ON \n");
        sql.append(" (GT_MASTER.TOOL_NUM=GT_TOOL_USE.TOOL_NUM)  AND \n");
        sql.append(" (GT_MASTER.BUSINESS_UNIT=GT_TOOL_USE.BUSINESS_UNIT)  AND \n");
        sql.append(" (GT_MASTER.GTYPE=GT_TOOL_USE.GTYPE)  LEFT JOIN GT_STATUS ON  \n");
        sql.append(" (GT_MASTER.GT_STATUS_CODE=GT_STATUS.GT_STATUS_CODE)  AND (GT_STATUS.BUSINESS_UNIT IN (:businessUnitList))\n");
        //add in conditions
        sql.append(" WHERE GT_MASTER.r_status = 'A' AND GT_MASTER.BUSINESS_UNIT IN (:businessUnitList) \n");
        sql.append(calibrationScheduleConditions(req));
        if("T".equals(req.getGroupBy())) {
            if(isNullorEmpty(groupBy)){
                sql.append(" AND (GT_MASTER.TECHNICIAN IS NULL OR GT_MASTER.TECHNICIAN = '') \n");
            } else {
                sql.append(" AND GT_MASTER.TECHNICIAN = :groupBy \n");
            }
        } else {
            if(isNullorEmpty(groupBy)){
                sql.append(" AND (GT_MASTER.LOCATION IS NULL OR GT_MASTER.LOCATION = '') \n");
            } else {
                sql.append(" AND GT_MASTER.LOCATION = :groupBy  \n");
            } 
        }
        sql.append(" AND GT_MASTER.GTYPE = :groupByToolType \n");
        sql.append(" AND GT_MASTER.STOCK_ROOM = :groupByStockRoom \n");
        //GroupBy
        sql.append(" Group By GT_MASTER.GTYPE, GT_MASTER.STOCK_ROOM, GT_MASTER.BUSINESS_UNIT, \n");
        sql.append(" GT_MASTER.TOOL_NUM, GT_MASTER.CATEGORY, GT_MASTER.LOCATION, \n");
        sql.append(" GT_MASTER.LOCATION_CODE, \n");
        sql.append(" GT_MASTER.TECHNICIAN,  \n");
        sql.append(" GT_MASTER.TOOL_NUM_DESC, GT_MASTER.FREQUENCY, GT_MASTER.COMM_REF_NUM, \n");
        sql.append(" GT_MASTER.CAL_DUE_DATE, GT_MASTER.CAL_USES, GT_MASTER.CAL_INT_OR_EXT, \n");
        sql.append(" GT_MASTER.CAL_STANDARD , \n");
        sql.append(" GT_MASTER.CAL_STATUS, GT_MASTER.STOCK_ROOM, GT_LOCATION.LOCATION_DESC, \n");
        sql.append(" GT_MASTER.GT_STATUS_CODE, GT_MASTER.STATUS_CODE_LOGIN, GT_TOOL_USE.WORK_CENTER, \n");
        sql.append(" GT_STATUS.GT_STATUS_CODE, GT_STATUS.PREVENT_TOOLS_FROM_REPORT \n");
        //Order
        sql.append(" Order By GT_MASTER.LOCATION, GT_MASTER.GTYPE, GT_MASTER.STOCK_ROOM, \n");
        if("D".equals(req.getOrderBy())){
           sql.append(" GT_MASTER.CAL_DUE_DATE, \n");  
        } else if ("A".equals(req.getOrderBy())){
            sql.append(" GT_MASTER.TOOL_NUM, \n");
        } else if ("G".equals(req.getOrderBy())){
            sql.append(" GT_MASTER.STATUS_CODE_LOGIN, \n");
        }
        sql.append(" GT_MASTER.STATUS_CODE_LOGIN, GT_MASTER.TOOL_NUM \n");  
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businuessUnitList);
        if(!isNullorEmpty(groupBy)){
            query.setParameter("groupBy", groupBy);
        }
        query.setParameter("groupByToolType", groupByToolType);
        query.setParameter("groupByStockRoom", groupByStockRoom);
        //create return object
        List<Object[]> queryResponse = query.list();
        List<CalibrationScheduleObjDTO> response = new ArrayList<>();
        for (Object item[] : queryResponse) {
            CalibrationScheduleObjDTO tmp = new CalibrationScheduleObjDTO(item);
            response.add(tmp);
        }
        return response;
    }
    
    public StringBuilder calibrationScheduleConditions(GtCalibrationScheduleDTO req) {
        StringBuilder sql = new StringBuilder(1024);
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            df = new SimpleDateFormat("dd/MMM/yyyy");
        }
        if(!isNull(req.getDateCreatedFrom())){
            sql.append(" AND (GT_MASTER.CAL_DUE_DATE >= '"+ df.format(req.getDateCreatedFrom()) +"') \n");
        }
        if(!isNull(req.getDateCreatedTo())){
            sql.append(" AND (GT_MASTER.CAL_DUE_DATE < '"+ df.format(req.getDateCreatedTo())+"') \n");
        }
        if(!isNullorEmpty(req.getStockRoom())) {
            if(req.getStockRoom().contains("%")){
                sql.append(" AND  (GT_MASTER.STOCK_ROOM LIKE '" + req.getStockRoom() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.STOCK_ROOM = '" + req.getStockRoom() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getToolNum())) {
            if(req.getToolNum().contains("%")){
                sql.append(" AND  (GT_MASTER.TOOL_NUM LIKE '" + req.getToolNum() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.TOOL_NUM = '" + req.getToolNum() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getCategory())) {
            if(req.getCategory().contains("%")){
                sql.append(" AND  (GT_MASTER.CATEGORY LIKE '" + req.getCategory() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.CATEGORY = '" + req.getCategory() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getLocation())) {
            if(req.getLocation().contains("%")){
                sql.append(" AND  (GT_MASTER.LOCATION LIKE '" + req.getLocation() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.LOCATION = '" + req.getLocation() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getLocationCode())) {
            if(req.getLocationCode().contains("%")){
                sql.append(" AND  (GT_MASTER.LOCATION_CODE LIKE '" + req.getLocationCode() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.LOCATION_CODE = '" + req.getLocationCode() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getGtStatusCode())) {
            if(req.getGtStatusCode().contains("%")){
                sql.append(" AND  (GT_MASTER.GT_STATUS_CODE LIKE '" + req.getGtStatusCode() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.GT_STATUS_CODE = '" + req.getGtStatusCode() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getCommRefNum())) {
            if(req.getCommRefNum().contains("%")){
                sql.append(" AND  (GT_MASTER.COMM_REF_NUM LIKE '" + req.getCommRefNum() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.COMM_REF_NUM = '" + req.getCommRefNum() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getGtype())) {
            if(req.getGtype().contains("%")){
                sql.append(" AND  (GT_MASTER.GTYPE LIKE '" + req.getGtype() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.GTYPE = '" + req.getGtype() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getWorkCenter())) {
            if(req.getWorkCenter().contains("%")){
                sql.append(" AND  (GT_MASTER.WORK_CENTER LIKE '" + req.getWorkCenter() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.WORK_CENTER = '" + req.getWorkCenter() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getTechnician())) {
            if(req.getTechnician().contains("%")){
                sql.append(" AND  (GT_MASTER.TECHNICIAN LIKE '" + req.getTechnician() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.TECHNICIAN = '" + req.getTechnician() + "') \n");
            }
            
        }
        if(req.isUseToolFilter()){
            sql.append(" AND PREVENT_TOOLS_FROM_REPORT = 'F' \n");
        }
        if("P".equals(req.getReportSelection())) {
            String date = new SimpleDateFormat("dd-MM-yyyy").format(new Date());
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
                date = new SimpleDateFormat("dd/MMM/yyyy").format(new Date());
            }
            sql.append(" AND GT_MASTER.CAL_DUE_DATE < " + date + " \n");
        }
        if(!isNullorEmpty(req.getSupplier())) {
            if(req.getSupplier().contains("%")){
                sql.append(" AND  (GT_MASTER.V_NUMBER LIKE '" + req.getSupplier() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.V_NUMBER = '" + req.getSupplier() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getSiteCode())) {
            if(req.getSiteCode().contains("%")){
                sql.append(" AND  (GT_MASTER.SITE_CODE LIKE '" + req.getSiteCode() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.SITE_CODE = '" + req.getSiteCode() + "') \n");
            }
            
        }
        if(("E").equals(req.getReportOption())) {
            sql.append(" AND GT_MASTER.CAL_INT_OR_EXT = 'E' \n");
        } else if("I".equals(req.getReportOption())) {
            sql.append(" AND GT_MASTER.CAL_INT_OR_EXT = 'I' \n");
        }
        return sql;
    }
    
    public CertificationLetterDTO certificationLetter(GtCertificationLetterDTO req, List<String> businuessUnitList){
        StringBuilder sql = new StringBuilder(1024);
        
        sql.append(" SELECT  GT_CAL_RECORD.GTSN, GT_CAL_RECORD.TOOL_NUM, GT_CAL_RECORD.END_LOGINID, \n");
        sql.append(" GT_CAL_RECORD.CAL_RECORD_MTSN, GT_CAL_RECORD.COMPLETE_DATE, \n");
        sql.append(" GT_CAL_RECORD.TEMPERATURE, GT_CAL_RECORD.HUMIDITY, GT_CAL_RECORD.CAL_PASS_FAIL, \n");
        sql.append(" GT_CAL_RECORD.CAL_ADJ_REQ, GT_MASTER.MODEL_NUM, GT_MASTER.MANUFACTURER_SN, \n");
        sql.append(" GT_MASTER.TOOL_NUM_DESC, GT_MASTER.INV_REF_DOC, GT_MASTER.PO_NUMBER, \n");
        sql.append(" GT_MASTER.CATEGORY, GT_MASTER.UNIT_OF_MEASURE, GT_CAL_RECORD.COMM_REF_NUM, \n");
        sql.append(" GT_MASTER.MANUFACTURER, GT_TYPE.CERT_REPORT_MTSN, GT_MASTER.GTYPE  FROM  GT_CAL_RECORD LEFT JOIN \n");
        sql.append(" GT_MASTER ON  (GT_CAL_RECORD.TOOL_NUM=GT_MASTER.TOOL_NUM)  AND   \n");
        sql.append(" (GT_CAL_RECORD.BUSINESS_UNIT=GT_MASTER.BUSINESS_UNIT)  LEFT JOIN GT_TYPE ON   \n");
        sql.append(" (GT_MASTER.GTYPE=GT_TYPE.GTYPE)  AND  (GT_MASTER.BUSINESS_UNIT=GT_TYPE.BUSINESS_UNIT)   \n");
        sql.append(" WHERE (GT_CAL_RECORD.GTSN IS NOT NULL) \n");
        sql.append(" AND  (GT_CAL_RECORD.GTSN = :gtsn) \n");
        sql.append(" AND  (GT_CAL_RECORD.BUSINESS_UNIT IN (:businessUnitList)) \n");        
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businuessUnitList);
        query.setParameter("gtsn", req.getGtsn());

        Object[] queryResponse = (Object[]) query.uniqueResult();
        CertificationLetterDTO response = new CertificationLetterDTO(queryResponse);
        return response;
    }
    
    public List<PmScheduleDTO> pmScheduleGroup(GtPmScheduleDTO req, List<String> businuessUnitList){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT DISTINCT \n");
        sql.append(" GT_MASTER.GTYPE, \n");
        sql.append(" GT_MASTER.STOCK_ROOM, \n");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append(" NVL(GT_MASTER.LOCATION,'') as location, GT_LOCATION.LOCATION_DESC \n");
        } else {
            sql.append(" ISNULL(GT_MASTER.LOCATION,'') as location, GT_LOCATION.LOCATION_DESC \n");
        }
        sql.append(" FROM  GT_MASTER LEFT \n");
        //Keeping all joins in because it does they may be used by conditions and does not hurt if no conditions are present
        sql.append(" JOIN GT_LOCATION ON  (GT_MASTER.LOCATION=GT_LOCATION.LOCATION)  AND  \n");
        sql.append(" (GT_MASTER.BUSINESS_UNIT=GT_LOCATION.BUSINESS_UNIT)  AND \n");
        sql.append(" (GT_MASTER.GTYPE=GT_LOCATION.GTYPE)  AND \n");
        sql.append(" (GT_MASTER.STOCK_ROOM=GT_LOCATION.STOCK_ROOM)  LEFT JOIN GT_PREVENT_MAINTENANCE ON \n");
        sql.append(" (GT_MASTER.TOOL_NUM=GT_PREVENT_MAINTENANCE.TOOL_NUM)  AND \n");
        sql.append(" (GT_MASTER.BUSINESS_UNIT=GT_PREVENT_MAINTENANCE.BUSINESS_UNIT)  LEFT JOIN GT_TOOL_USE \n");
        sql.append(" ON  (GT_MASTER.TOOL_NUM=GT_TOOL_USE.TOOL_NUM)  AND \n");
        sql.append(" (GT_MASTER.BUSINESS_UNIT=GT_TOOL_USE.BUSINESS_UNIT)  AND \n");
        sql.append(" (GT_MASTER.GTYPE=GT_TOOL_USE.GTYPE)  LEFT JOIN GT_STATUS ON \n");
        sql.append(" (GT_MASTER.GT_STATUS_CODE=GT_STATUS.GT_STATUS_CODE)  AND (GT_STATUS.BUSINESS_UNIT IN \n");
        sql.append(" (:businessUnitList))  \n");
        //add in conditions
        sql.append("WHERE GT_MASTER.r_status = 'A' \n");
        sql.append(" AND  (GT_MASTER.BUSINESS_UNIT = :businessUnit ) \n");
        sql.append(pmScheduleConditions(req));
        sql.append(" and GT_PREVENT_MAINTENANCE.PM_TYPE in (:typeList) \n");
        
        List<String> typeList = new ArrayList<>();
        if(req.getFilterArticle()) {
            typeList.add("New Article");
        }
        if(req.getFilterWeekly()) {
            typeList.add("Weekly");
        }
        if(req.getFilterMonthly()) {
            typeList.add("Monthly");
        }
        if(req.getFilterQuarterly()) {
            typeList.add("Quarterly");
        }
        if(req.getFilterSemiAnnual()) {
            typeList.add("Semi-Annual");
        }
        if(req.getFilterAnnual()) {
            typeList.add("Annual");
        }
        if(req.getFilterUses()) {
            typeList.add("Uses");
        }
        if(req.getFilterInterval()) {
            typeList.add("Interval");
        }
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameterList("businessUnitList", businuessUnitList);
        query.setParameterList("typeList", typeList);
        //create return object
        List<Object[]> queryResponse = query.list();
        List<PmScheduleDTO> response = new ArrayList<>();
        for (Object item[] : queryResponse) {
            PmScheduleDTO tmp = new PmScheduleDTO(item);
            response.add(tmp);
        }
        return response;
    }
    
    public List<PmScheduleObjDTO> pmScheduleObj(GtPmScheduleDTO req, List<String> businuessUnitList, String stockRoom, String groupByToolType, String groupByStockRoom){
        StringBuilder sql = new StringBuilder(2048);
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append(" SELECT count(*) AS COUNT, GT_MASTER.GTYPE, \n");
        } else {
            sql.append(" SELECT cast(count(*) as numeric(32,8)) AS COUNT, GT_MASTER.GTYPE, \n");
        }
        sql.append(" GT_PREVENT_MAINTENANCE.PM_TYPE, GT_MASTER.STOCK_ROOM, GT_MASTER.TOOL_NUM, \n");
        sql.append(" GT_MASTER.CATEGORY, GT_MASTER.LOCATION, GT_MASTER.BUSINESS_UNIT, \n");
        sql.append(" GT_MASTER.LOCATION_CODE, GT_MASTER.TOOL_NUM_DESC, \n");
        sql.append(" GT_PREVENT_MAINTENANCE.COMM_REF_NUM, GT_PREVENT_MAINTENANCE.PM_due_date, \n");
        sql.append(" GT_PREVENT_MAINTENANCE.MAINTAINED_INT_OR_EXT, GT_MASTER.GT_STATUS_CODE, \n");
        sql.append(" GT_MASTER.STATUS_CODE_LOGIN, GT_PREVENT_MAINTENANCE.INTERVAL_TYPE, \n");
        sql.append(" GT_PREVENT_MAINTENANCE.PM_FREQUENCY, \n");
        sql.append(" GT_PREVENT_MAINTENANCE.PM_INTERVAL_FREQUENCY, GT_MASTER.PM_STATUS as MasterStatus, \n");
        sql.append(" GT_PREVENT_MAINTENANCE.PM_STATUS as PMStatus, GT_LOCATION.LOCATION_DESC, \n");
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append(" GT_TOOL_USE.WORK_CENTER, (select FIRSTNAME || '  ' || LASTNAME from AC_IDS where \n");
        } else {
            sql.append(" GT_TOOL_USE.WORK_CENTER, (select FIRSTNAME+ '  ' +LASTNAME from AC_IDS where \n");
        }
        sql.append(" (GT_MASTER.STATUS_CODE_LOGIN = AC_IDS.LOGINID)) As STAT_CODE_LOGIN_FULLNAME , \n");
        sql.append(" GT_STATUS.PREVENT_TOOLS_FROM_REPORT FROM  GT_MASTER LEFT \n");
        sql.append(" JOIN GT_LOCATION ON  (GT_MASTER.LOCATION=GT_LOCATION.LOCATION)  AND   \n");
        sql.append(" (GT_MASTER.BUSINESS_UNIT=GT_LOCATION.BUSINESS_UNIT)  AND \n");
        sql.append(" (GT_MASTER.GTYPE=GT_LOCATION.GTYPE)  AND \n");
        sql.append(" (GT_MASTER.STOCK_ROOM=GT_LOCATION.STOCK_ROOM)  LEFT JOIN GT_PREVENT_MAINTENANCE ON \n");
        sql.append(" (GT_MASTER.TOOL_NUM=GT_PREVENT_MAINTENANCE.TOOL_NUM)  AND \n");
        sql.append(" (GT_MASTER.BUSINESS_UNIT=GT_PREVENT_MAINTENANCE.BUSINESS_UNIT)  LEFT JOIN GT_TOOL_USE \n");
        sql.append(" ON  (GT_MASTER.TOOL_NUM=GT_TOOL_USE.TOOL_NUM)  AND \n");
        sql.append(" (GT_MASTER.BUSINESS_UNIT=GT_TOOL_USE.BUSINESS_UNIT)  AND \n");
        sql.append(" (GT_MASTER.GTYPE=GT_TOOL_USE.GTYPE)  LEFT JOIN GT_STATUS ON  \n");
        sql.append(" (GT_MASTER.GT_STATUS_CODE=GT_STATUS.GT_STATUS_CODE)  AND (GT_STATUS.BUSINESS_UNIT IN \n");
        sql.append(" (:businessUnitList))  WHERE GT_MASTER.r_status = 'A'  \n");
        sql.append(" AND  (GT_MASTER.BUSINESS_UNIT = :businessUnit) \n");
        sql.append(" AND GT_MASTER.GTYPE = :groupByToolType \n");
        sql.append(" AND GT_MASTER.STOCK_ROOM = :groupByStockRoom \n");
        if(isNullorEmpty(stockRoom)){
            sql.append(" AND (GT_MASTER.LOCATION IS NULL OR GT_MASTER.LOCATION = '') \n");
        } else {
            sql.append(" AND GT_MASTER.LOCATION = :stockRoom  \n");
        } 
        //add in conditions
        sql.append(pmScheduleConditions(req));
        
        sql.append(" and GT_PREVENT_MAINTENANCE.PM_TYPE in (:typeList) \n");
        
        //Group By
        sql.append(" Group By GT_MASTER.GTYPE, GT_PREVENT_MAINTENANCE.PM_TYPE, GT_MASTER.STOCK_ROOM, \n");
        sql.append(" GT_MASTER.TOOL_NUM, GT_MASTER.CATEGORY, GT_MASTER.LOCATION, GT_MASTER.BUSINESS_UNIT, \n");
        sql.append(" GT_MASTER.LOCATION_CODE, GT_MASTER.TOOL_NUM_DESC, \n");
        sql.append(" GT_PREVENT_MAINTENANCE.COMM_REF_NUM, GT_PREVENT_MAINTENANCE.PM_due_date, \n");
        sql.append(" GT_PREVENT_MAINTENANCE.MAINTAINED_INT_OR_EXT, GT_MASTER.GT_STATUS_CODE, \n");
        sql.append(" GT_MASTER.STATUS_CODE_LOGIN, GT_MASTER.PM_STATUS, GT_PREVENT_MAINTENANCE.PM_STATUS, \n");
        sql.append(" GT_PREVENT_MAINTENANCE.INTERVAL_TYPE, GT_PREVENT_MAINTENANCE.PM_FREQUENCY, \n");
        sql.append(" GT_PREVENT_MAINTENANCE.PM_INTERVAL_FREQUENCY, GT_LOCATION.LOCATION_DESC, \n");
        sql.append(" GT_TOOL_USE.WORK_CENTER \n");
        sql.append(" , GT_STATUS.GT_STATUS_CODE, GT_STATUS.PREVENT_TOOLS_FROM_REPORT \n");
        
        //Order
        sql.append(" ORDER BY GT_MASTER.LOCATION, GT_MASTER.GTYPE, GT_MASTER.STOCK_ROOM, \n");
        if("D".equals(req.getOrderBy())){
           sql.append(" GT_PREVENT_MAINTENANCE.PM_due_date, \n");  
        } else if ("A".equals(req.getOrderBy())){
            sql.append(" GT_MASTER.TOOL_NUM, \n");
        } else if ("G".equals(req.getOrderBy())){
            sql.append(" GT_MASTER.STATUS_CODE_LOGIN, \n");
        }
        sql.append(" GT_PREVENT_MAINTENANCE.INTERVAL_TYPE \n");
        
        List<String> typeList = new ArrayList<>();
        if(req.getFilterArticle()) {
            typeList.add("New Article");
        }
        if(req.getFilterWeekly()) {
            typeList.add("Weekly");
        }
        if(req.getFilterMonthly()) {
            typeList.add("Monthly");
        }
        if(req.getFilterQuarterly()) {
            typeList.add("Quarterly");
        }
        if(req.getFilterSemiAnnual()) {
            typeList.add("Semi-Annual");
        }
        if(req.getFilterAnnual()) {
            typeList.add("Annual");
        }
        if(req.getFilterUses()) {
            typeList.add("Uses");
        }
        if(req.getFilterInterval()) {
            typeList.add("Interval");
        }

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", req.getBusinessUnit());
        if(!isNullorEmpty(stockRoom)){
            query.setParameter("stockRoom", stockRoom);
        }
        query.setParameter("groupByToolType", groupByToolType);
        query.setParameter("groupByStockRoom", groupByStockRoom);
        query.setParameterList("businessUnitList", businuessUnitList);
        query.setParameterList("typeList", typeList);
        //create return object
        List<Object[]> queryResponse = query.list();
        List<PmScheduleObjDTO> response = new ArrayList<>();
        for (Object item[] : queryResponse) {
            PmScheduleObjDTO tmp = new PmScheduleObjDTO(item);
            response.add(tmp);
        }
        return response;
    }
    
    public StringBuilder pmScheduleConditions(GtPmScheduleDTO req) {
        StringBuilder sql = new StringBuilder(1024);
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            df = new SimpleDateFormat("dd/MMM/yyyy");
        }
        if(!isNull(req.getDateCreatedFrom())){
            sql.append(" AND (GT_PREVENT_MAINTENANCE.PM_DUE_DATE >= '"+ df.format(req.getDateCreatedFrom()) +"') \n");
        }
        if(!isNull(req.getDateCreatedTo())){
            sql.append(" AND (GT_PREVENT_MAINTENANCE.PM_DUE_DATE < '"+ df.format(req.getDateCreatedTo())+"') \n");
        }
        if(!isNullorEmpty(req.getStockRoom())) {
            if(req.getStockRoom().contains("%")){
                sql.append(" AND  (GT_MASTER.STOCK_ROOM LIKE '" + req.getStockRoom() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.STOCK_ROOM = '" + req.getStockRoom() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getToolNum())) {
            if(req.getToolNum().contains("%")){
                sql.append(" AND  (GT_MASTER.TOOL_NUM LIKE '" + req.getToolNum() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.TOOL_NUM = '" + req.getToolNum() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getCategory())) {
            if(req.getCategory().contains("%")){
                sql.append(" AND  (GT_MASTER.CATEGORY LIKE '" + req.getCategory() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.CATEGORY = '" + req.getCategory() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getLocation())) {
            if(req.getLocation().contains("%")){
                sql.append(" AND  (GT_MASTER.LOCATION LIKE '" + req.getLocation() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.LOCATION = '" + req.getLocation() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getLocationCode())) {
            if(req.getLocationCode().contains("%")){
                sql.append(" AND  (GT_MASTER.LOCATION_CODE LIKE '" + req.getLocationCode() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.LOCATION_CODE = '" + req.getLocationCode() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getGtStatusCode())) {
            if(req.getGtStatusCode().contains("%")){
                sql.append(" AND  (GT_MASTER.GT_STATUS_CODE LIKE '" + req.getGtStatusCode() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.GT_STATUS_CODE = '" + req.getGtStatusCode() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getCommRefNum())) {
            if(req.getCommRefNum().contains("%")){
                sql.append(" AND  (GT_MASTER.COMM_REF_NUM LIKE '" + req.getCommRefNum() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.COMM_REF_NUM = '" + req.getCommRefNum() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getGtype())) {
            if(req.getGtype().contains("%")){
                sql.append(" AND  (GT_MASTER.GTYPE LIKE '" + req.getGtype() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.GTYPE = '" + req.getGtype() + "') \n");
            }
            
        }
        if(!isNullorEmpty(req.getWorkCenter())) {
            if(req.getWorkCenter().contains("%")){
                sql.append(" AND  (GT_MASTER.WORK_CENTER LIKE '" + req.getWorkCenter() + "') \n");
            } else {
                sql.append(" AND  (GT_MASTER.WORK_CENTER = '" + req.getWorkCenter() + "') \n");
            }
            
        }
        if(req.getUseToolFilter()){
            sql.append(" AND PREVENT_TOOLS_FROM_REPORT = 'F' \n");
        }
        if("P".equals(req.getReportSelection())) {
            String date = new SimpleDateFormat("dd-MM-yyyy").format(new Date());
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
                date = new SimpleDateFormat("dd/MMM/yyyy").format(new Date());
            }
            sql.append(" AND GT_MASTER.CAL_DUE_DATE < " + date + " \n");
        }
        if(("E").equals(req.getReportOption())) {
            sql.append(" AND GT_MASTER.CAL_INT_OR_EXT = 'E' \n");
        } else if("I".equals(req.getReportOption())) {
            sql.append(" AND GT_MASTER.CAL_INT_OR_EXT = 'I' \n");
        }
        return sql;
    }
    
    public static String getSQLQueryForGtRRAnalysis(long gtrrsn, String businessUnit) {
        return new StringBuilder().append("SELECT * FROM GT_RR_HEADER\n")
                .append("where GTRRSN ='").append(gtrrsn).append("'\n")
                .append("and business_unit = '").append(businessUnit).append("'\n")
                .append("order by GTRRSN").toString();
    }
    
    public static String getSQLQueryForGtMasterReport(String gType, String stockRoom, String businessUnit, List<String> buList) {
        StringBuilder builder = new StringBuilder();
        boolean addComma = false;
        for (String s : buList) {
            if (addComma) {
                builder.append(", ");
            }
            builder.append("'");
            builder.append(s);
            builder.append("'");
            addComma = true;
        }
        String businessUnitList = builder.toString();
        
        StringBuilder sql = new StringBuilder(4096);
        
        sql.append("SELECT GT_MASTER.*, \n");
        sql.append("       G_ITEM_MASTER.PROPRIETARY, \n");
        sql.append("       AC_IDS1.FIRSTNAME + ' ' + AC_IDS1.LASTNAME AS REVISED_BY_FULLNAME, \n");
        sql.append("       AC_IDS2.FIRSTNAME + ' ' + AC_IDS2.LASTNAME AS STATUS_REVISED_BY_FULLNAME, \n");
        sql.append("       AC_IDS3.FIRSTNAME + ' ' + AC_IDS3.LASTNAME AS TechnicianFullName, \n");
        sql.append("       G_LOCATION_CODES.PRIMARY_LOCATION_CONTACT, \n");
        sql.append("       G_LOCATION_CODES.SECONDARY_LOCATION_CONTACT, \n");
        sql.append("       G_LOCATION_CODES.ALTERNATE_LOCATION_CONTACT, \n");
        sql.append("       GT_LOCATION.PRIMARY_GT_LOCATION_CONTACT, \n");
        sql.append("       GT_LOCATION.SECONDARY_GT_LOCATION_CONTACT, \n");
        sql.append("       GT_LOCATION.ALTERNATE_GT_LOCATION_CONTACT, \n");
        sql.append("       G_ITEM_MASTER.PART_DESC \n");
        sql.append("FROM GT_MASTER GT_MASTER \n");
        sql.append("LEFT JOIN AC_IDS AC_IDS1 ON ( GT_MASTER.WHO_MODIFIED = AC_IDS1.LOGINID ) \n");
        sql.append("LEFT JOIN AC_IDS AC_IDS2 ON ( GT_MASTER.STATUS_CODE_LOGIN = AC_IDS2.LOGINID ) \n");
        sql.append("LEFT JOIN AC_IDS AC_IDS3 ON ( GT_MASTER.TECHNICIAN = AC_IDS3.LOGINID ) \n");
        sql.append("LEFT JOIN G_ITEM_MASTER G_ITEM_MASTER ON \n");
        sql.append("               ( GT_MASTER.PART_NUMBER = G_ITEM_MASTER.PART_NUMBER ) \n");
        sql.append("       AND ( G_ITEM_MASTER.BUSINESS_UNIT IN (").append(businessUnitList).append(")) \n");
        sql.append("LEFT JOIN G_LOCATION_CODES G_LOCATION_CODES ON \n");
        sql.append("               ( GT_MASTER.LOCATION_CODE = G_LOCATION_CODES.LOCATE_CODE )\n");
        sql.append("       AND ( G_LOCATION_CODES.BUSINESS_UNIT IN (").append(businessUnitList).append(")) \n");
        sql.append("LEFT JOIN GT_LOCATION GT_LOCATION ON \n");
        sql.append("               ( GT_MASTER.LOCATION = GT_LOCATION.LOCATION ) \n");
        sql.append("       AND ( GT_MASTER.STOCK_ROOM = GT_LOCATION.STOCK_ROOM ) \n");
        sql.append("       AND ( GT_MASTER.GTYPE = GT_LOCATION.GTYPE ) \n");
        sql.append("       AND ( GT_LOCATION.BUSINESS_UNIT IN (").append(businessUnitList).append(")) \n");
        sql.append("WHERE 1 = 1 \n");
        sql.append("       AND ( GT_MASTER.GTYPE = '").append(gType).append("' ) \n");
        sql.append("       AND ( GT_MASTER.STOCK_ROOM = '").append(stockRoom).append("' ) \n");
        sql.append("       AND ( GT_MASTER.BUSINESS_UNIT = '").append(businessUnit).append("' ) \n");
        sql.append("       AND GT_MASTER.R_STATUS = 'A' \n");
        sql.append("       AND EXISTS ( \n");
        sql.append("              SELECT AC.*\n");
        sql.append("              FROM AC_GT_ACCESS AC \n");
        sql.append("              WHERE AC.BUSINESS_UNIT = '").append(businessUnit).append("' \n");
        sql.append("                  AND AC.GTYPE = GT_MASTER.GTYPE \n");
        sql.append("                  AND AC.STOCK_ROOM = GT_MASTER.STOCK_ROOM \n");
        sql.append("                  AND AC.SECURITY_GROUP IN ( 'ADMIN', 'SUPERUSER' )) \n");
        sql.append("ORDER BY GT_MASTER.TOOL_NUM ASC \n");
        
        return sql.toString();
    }
    
    public static String getSqlQueryStringForAllGtProcessListReport(){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("Query\n");
        sql.append("SELECT gt_master.*, ");
        sql.append("gt_cal_record.gtsn, ");
        sql.append("gt_cal_record.start_date, ");
        sql.append("gt_cal_record.complete_date, \n");
        sql.append("gt_cal_record.cal_due_date as cr_cal_due_date, ");
        sql.append("gt_cal_record.next_cal_date, ");
        sql.append("gt_cal_record.V_NUMBER, \n");
        sql.append("gt_cal_record.end_loginid, ");
        sql.append("gt_cal_record.cal_complete, \n");
        sql.append("gt_cal_record.certificate_num as cr_certificate_num, ");
        sql.append("gt_cal_record.cal_adj_req, \n");
        sql.append("gt_cal_record.ncsn, ");
        sql.append("gt_cal_record.gtsn, ");
        sql.append("gt_cal_record.cal_pass_fail, \n");
        sql.append("gt_cal_record.cal_record_mtsn, ");
        sql.append("gt_cal_record.attachment_grp as remark_grp, \n");
        sql.append("gt_cal_record.started_by as Cal_Author, ");
        sql.append("gt_cal_record.who_modified as Cal_Who_Modified, ");
        sql.append("gt_cal_record.date_modified as Cal_Date_Modified \n");
        sql.append("FROM gt_master, gt_cal_record \n");
        sql.append("WHERE GTSN in (:gtsnList) \n");
        sql.append("AND gt_master.Business_Unit = :businessUnit \n");
        sql.append("AND gt_master.tool_num = gt_cal_record.tool_num \n");
        sql.append("ORDER BY GT_CAL_RECORD.GTSN \n");
        return sql.toString();
    }
}
