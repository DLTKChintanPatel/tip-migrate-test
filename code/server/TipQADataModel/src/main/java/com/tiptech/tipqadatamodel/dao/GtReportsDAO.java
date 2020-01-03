// LINT_TAG FF9044F9811BE76858F25A178C89DEC1EACA2C9EC5251D1187DA5C5319034CAD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.CalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleObjDTO;
import com.tiptech.tipqadatamodel.dto.CertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationHistorySubReportDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationHistorySubSubReportDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.GtCertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GtPmScheduleDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleObjDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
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
    
    @Autowired
    DateUtils dateUtils;
    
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
    
    public List<GtCalibrationHistorySubReportDTO> getCalibrationHistoryReportData(GtCalibrationHistoryRequestDTO req) {
        List<GtCalibrationHistorySubReportDTO> calibrationHistorySubReports = new ArrayList();
        Session session = sessionFactory.getCurrentSession();
        String sb = getCalibrationHistoryReportSql(req);
        
        NativeQuery query = session.createNativeQuery(sb);
        query.setParameter("businessUnit", req.getBusinessUnit());
        if(!isNull(req.getDateCreatedFrom())){
            query.setParameter("dateCompletedFrom", req.getDateCreatedFrom());
        }
        if(!isNull(req.getDateCreatedTo())){
            query.setParameter("dateCompletedTo", dateUtils.addDay(req.getDateCreatedTo(), 1));
        }
        if(!isNullorEmpty(req.getStockRoom())) {
            query.setParameter("stockRoom", req.getStockRoom());
        }
        if(!isNullorEmpty(req.getToolNum())) {
            query.setParameter("toolNum", req.getToolNum());
        }
        if(!isNullorEmpty(req.getCategory())) {
            query.setParameter("category", req.getCategory());
        }
        if(!isNullorEmpty(req.getLocation())) {
            query.setParameter("location", req.getLocation());
        }
        if(!isNullorEmpty(req.getLocationCode())) {
            query.setParameter("locationCode", req.getLocationCode());
        }
        if(!isNullorEmpty(req.getGtStatusCode())) {
            query.setParameter("statuCode", req.getLocationCode());
        }
        if(!isNullorEmpty(req.getGtype())) {
            query.setParameter("gtype", req.getGtype());
        }
        if(!isNullorEmpty(req.getWorkCenter())) {
            query.setParameter("workCenter", req.getWorkCenter());
        }
        
        List<Object[]> results = query.list();
                 
        Map<String, GtCalibrationHistorySubReportDTO> gtCalibrationHistoryMap = new HashMap<>();
        SimpleDateFormat formatter = new SimpleDateFormat("MM/dd/YYYY");
        if(results != null && !results.isEmpty()) {
            for(Object[] result : results) {
                GtCalibrationHistorySubSubReportDTO subgroupDTO = new GtCalibrationHistorySubSubReportDTO();
                subgroupDTO.setAssetNum((String) result[0]);
                subgroupDTO.setDateLastCal(result[10] != null ? 
                        formatter.format((Date) result[10])
                        : "");
                subgroupDTO.setDateNextCalDue(result[11] != null ? 
                        formatter.format((Date) result[11])
                        : "");
                subgroupDTO.setDateStarted(result[5] != null ? 
                        formatter.format((Date) result[5])
                        : "");
                subgroupDTO.setDateCompleted(result[8] != null ? 
                        formatter.format((Date) result[8])
                        : "");
                subgroupDTO.setStartEmp((String) result[6]);
                subgroupDTO.setFinishEmp((String) result[12]);
                subgroupDTO.setCertNum((String) result[13]);
                subgroupDTO.setStatus((String) result[16]);
                subgroupDTO.setNcNumber((String) result[18]);
                
                String groupValue = null;
                Date groupValueDate = null;
                String groupDesc = null;
                
                int groupValueIndex = findGroupByValueIndexForCalibrationHistory(req.getGroupBy()!= null ? req.getGroupBy() : "");
                if(groupValueIndex != -1) {
                    if("AN".equals(req.getGroupBy()) || "WC".equals(req.getGroupBy())) {
                        groupValue = (String) result[groupValueIndex];
                    } else {
                        if(result[groupValueIndex] != null) {
                            groupValueDate = (Date) result[groupValueIndex];
                            groupValue = formatter.format(groupValueDate);
                        }
                    }
                }
                if("AN".equals(req.getGroupBy())) {
                    groupDesc = (String)result[1];
                }
                
                GtCalibrationHistorySubReportDTO groupDTO = gtCalibrationHistoryMap.get(groupValue);
                if(groupDTO == null) {
                    groupDTO = new GtCalibrationHistorySubReportDTO();
                    groupDTO.setGroupBy(req.getGroupBy());
                    groupDTO.setAssetDesc(groupDesc);
                    groupDTO.setGroupByName(findGroupByNameForCalibrationHistory(
                            req.getGroupBy() != null ? req.getGroupBy() : ""));
                    groupDTO.setGroupByValue(groupValue);
                    groupDTO.setGroupByValueDate(groupValueDate);
                    groupDTO.setCalHistoryList(new ArrayList<GtCalibrationHistorySubSubReportDTO>());
                    gtCalibrationHistoryMap.put(groupValue, groupDTO);
                }
                groupDTO.getCalHistoryList().add(subgroupDTO);
            }
        }
        
        for(Map.Entry<String, GtCalibrationHistorySubReportDTO> entry : gtCalibrationHistoryMap.entrySet()) {
            GtCalibrationHistorySubReportDTO group = entry.getValue();
            group.setSubTotal(new Long(group.getCalHistoryList().size()));
        }
        
        calibrationHistorySubReports = new ArrayList<>(gtCalibrationHistoryMap.values());
        if(calibrationHistorySubReports.isEmpty()){
            GtCalibrationHistorySubReportDTO groupDTO = new GtCalibrationHistorySubReportDTO();
            groupDTO.setGroupBy(req.getGroupBy());
            groupDTO.setGroupByName(findGroupByNameForCalibrationHistory(
                    req.getGroupBy() != null ? req.getGroupBy() : ""));
            groupDTO.setSubTotal(0L);
            
            calibrationHistorySubReports.add(groupDTO);
        }
        return calibrationHistorySubReports;
    }
    
    public String getCalibrationHistoryReportSql(GtCalibrationHistoryRequestDTO req) {
        StringBuilder sb = new StringBuilder();
        sb.append(" SELECT GT_MASTER.TOOL_NUM, ");
        sb.append(" GT_MASTER.TOOL_NUM_DESC, ");
        sb.append(" GT_MASTER.STOCK_ROOM, ");
        sb.append(" GT_MASTER.LOCATION, ");
        sb.append(" GT_MASTER.GT_STATUS_CODE, \n");
        sb.append(" GT_CAL_RECORD.START_DATE, ");
        sb.append(" GT_CAL_RECORD.STARTED_BY, ");
        sb.append(" GT_MASTER.BUSINESS_UNIT, ");
        sb.append(" GT_CAL_RECORD.COMPLETE_DATE,\n");
        sb.append(" GT_CAL_RECORD.CAL_DUE_DATE, ");
        sb.append(" GT_MASTER.LAST_CAL_DATE, ");
        sb.append(" GT_CAL_RECORD.NEXT_CAL_DATE,");
        sb.append(" GT_CAL_RECORD.END_LOGINID, ");
        sb.append(" GT_CAL_RECORD.CERTIFICATE_NUM, \n");
        sb.append(" GT_MASTER.LOCATION_CODE, ");
        sb.append(" GT_CAL_RECORD.NCSN, ");
        sb.append(" GT_CAL_RECORD.CAL_PASS_FAIL,");
        sb.append(" GT_TOOL_USE.WORK_CENTER, ");
        sb.append(" NONCONFORM.NCNUMBER \n");
        sb.append(" FROM GT_MASTER ");
        sb.append(" LEFT JOIN GT_CAL_RECORD ON ");
        sb.append(" ( GT_MASTER.TOOL_NUM = GT_CAL_RECORD.TOOL_NUM ) ");
        sb.append(" AND ( GT_MASTER.BUSINESS_UNIT = GT_CAL_RECORD.BUSINESS_UNIT ) \n");
        sb.append(" LEFT JOIN NONCONFORM ON ");
        sb.append(" ( GT_CAL_RECORD.NCSN = NONCONFORM.NCSN ) ");
        sb.append(" AND ( NONCONFORM.BUSINESS_UNIT = GT_CAL_RECORD.BUSINESS_UNIT ) \n");
        sb.append(" LEFT JOIN GT_TOOL_USE ON ");
        sb.append(" ( GT_MASTER.TOOL_NUM = GT_TOOL_USE.TOOL_NUM ) ");
        sb.append(" AND ( GT_MASTER.BUSINESS_UNIT = GT_TOOL_USE.BUSINESS_UNIT ) ");
        sb.append(" AND ( GT_MASTER.GTYPE = GT_TOOL_USE.GTYPE ) \n");
        sb.append(" WHERE ");
        sb.append(" GT_MASTER.TOOL_NUM IS NOT NULL ");
        sb.append(" AND GT_MASTER.BUSINESS_UNIT = :businessUnit");
        if(!isNull(req.getDateCreatedFrom())){
            sb.append(" AND (GT_CAL_RECORD.COMPLETE_DATE >= :dateCompletedFrom) \n");
        }
        if(!isNull(req.getDateCreatedTo())){
            sb.append(" AND (GT_CAL_RECORD.COMPLETE_DATE < :dateCompletedTo) \n");
        }
        if(!isNullorEmpty(req.getStockRoom())) {
            if(req.getStockRoom().contains("%")){
                sb.append(" AND  (GT_MASTER.STOCK_ROOM LIKE (:stockRoom)) \n");
            } else {
                sb.append(" AND  (GT_MASTER.STOCK_ROOM = (:stockRoom)) \n");
            }
            
        }
        if(!isNullorEmpty(req.getToolNum())) {
            if(req.getToolNum().contains("%")){
                sb.append(" AND  (GT_MASTER.TOOL_NUM LIKE (:toolNum)) \n");
            } else {
                sb.append(" AND  (GT_MASTER.TOOL_NUM = (:toolNum)) \n");
            }
            
        }
        if(!isNullorEmpty(req.getCategory())) {
            if(req.getCategory().contains("%")){
                sb.append(" AND  (GT_MASTER.CATEGORY LIKE (:category)) \n");
            } else {
                sb.append(" AND  (GT_MASTER.CATEGORY = (:category)) \n");
            }
            
        }
        if(!isNullorEmpty(req.getLocation())) {
            if(req.getLocation().contains("%")){
                sb.append(" AND  (GT_MASTER.LOCATION LIKE (:location)) \n");
            } else {
                sb.append(" AND  (GT_MASTER.LOCATION = (:location)) \n");
            }
            
        }
        if(!isNullorEmpty(req.getLocationCode())) {
            if(req.getLocationCode().contains("%")){
                sb.append(" AND  (GT_MASTER.LOCATION_CODE LIKE (:locationCode)) \n");
            } else {
                sb.append(" AND  (GT_MASTER.LOCATION_CODE = (:locationCode)) \n");
            }
            
        }
        if(!isNullorEmpty(req.getGtStatusCode())) {
            if(req.getGtStatusCode().contains("%")){
                sb.append(" AND  (GT_MASTER.GT_STATUS_CODE LIKE (:statuCode)) \n");
            } else {
                sb.append(" AND  (GT_MASTER.GT_STATUS_CODE = (:statuCode)) \n");
            }
            
        }
        if(!isNullorEmpty(req.getGtype())) {
            if(req.getGtype().contains("%")){
                sb.append(" AND  (GT_MASTER.GTYPE LIKE (:gtype)) \n");
            } else {
                sb.append(" AND  (GT_MASTER.GTYPE = (:gtype)) \n");
            }
            
        }
        if(!isNullorEmpty(req.getWorkCenter())) {
            if(req.getWorkCenter().contains("%")){
                sb.append(" AND  (GT_TOOL_USE.WORK_CENTER LIKE (:workCenter)) \n");
            } else {
                sb.append(" AND  (GT_TOOL_USE.WORK_CENTER = (:workCenter)) \n");
            }
            
        }
        
        sb.append("Group By ");
        
        sb.append("GT_MASTER.TOOL_NUM,");
        sb.append("GT_MASTER.TOOL_NUM_DESC,");
        sb.append("GT_MASTER.GT_STATUS_CODE,");
        sb.append("GT_CAL_RECORD.START_DATE,\n");
        sb.append("GT_MASTER.BUSINESS_UNIT,");
        sb.append("GT_MASTER.STOCK_ROOM,");
        sb.append("GT_MASTER.LOCATION,");
        sb.append("GT_CAL_RECORD.COMPLETE_DATE,\n");
        sb.append("GT_CAL_RECORD.CAL_DUE_DATE,");
        sb.append("GT_CAL_RECORD.NEXT_CAL_DATE,");
        sb.append("GT_MASTER.LAST_CAL_DATE,");
        sb.append("GT_CAL_RECORD.END_LOGINID,\n");
        sb.append("GT_CAL_RECORD.CERTIFICATE_NUM,");
        sb.append("GT_MASTER.LOCATION_CODE,");
        sb.append("GT_CAL_RECORD.NCSN,");
        sb.append("GT_CAL_RECORD.CAL_PASS_FAIL,\n");
        sb.append("GT_CAL_RECORD.STARTED_BY,");
        sb.append("GT_TOOL_USE.WORK_CENTER,");
        sb.append("NONCONFORM.NCNUMBER\n");
        
        sb.append("ORDER BY \n");
        
        sb.append("GT_MASTER.TOOL_NUM,");
        sb.append("GT_MASTER.LAST_CAL_DATE ASC\n");
        
        
        return sb.toString();
    }
    
    public int findGroupByValueIndexForCalibrationHistory(String groupBy) {
        switch (groupBy) {
            case "AN":
                return 0;
            case "DLC":
                return 10;
            case "DC":
                return 8;
            case "WC":
                return 17;
            case "DS":
                return 5;
            case "DNC":
                return 11;
            default:
                return -1;
        }        
    }
    
    public String findGroupByNameForCalibrationHistory(String groupBy) {
        switch (groupBy) {
            case "AN":
                return "Asset Number";
            case "DLC":
                return "Date Last Calibrated";
            case "DC":
                return "Date Completed";
            case "WC":
                return "Work Center";
            case "DS":
                return "Date Started";
            case "DNC":
                return "Date Next Calibration";
            default:
                return "";
        } 
    }
}
