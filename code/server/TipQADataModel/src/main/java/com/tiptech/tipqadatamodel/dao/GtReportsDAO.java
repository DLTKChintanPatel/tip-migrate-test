// LINT_TAG 4DB3A85ACDC858380877E55A1A305F8351FB57F9E29B4670D29CD2C67E15A197
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtMaster;
import com.tiptech.tipqadatamodel.dto.AssetHistoryFactoryCodeDTO;
import com.tiptech.tipqadatamodel.dto.AssetHistoryGTypeDTO;
import com.tiptech.tipqadatamodel.dto.AssetHistoryGTypeGroupDTO;
import com.tiptech.tipqadatamodel.dto.AssetHistoryResponseDTO;
import com.tiptech.tipqadatamodel.dto.AssetHistoryResponseGroupDTO;
import com.tiptech.tipqadatamodel.dto.AssetHistoryResult;
import com.tiptech.tipqadatamodel.dto.AssetHistoryTransactionDTO;
import com.tiptech.tipqadatamodel.dto.AssetHistoryTransactionGroupDTO;
import com.tiptech.tipqadatamodel.dto.AssetHistoryWorkCenterDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.CalibrationScheduleObjDTO;
import com.tiptech.tipqadatamodel.dto.CertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GtAssetHistoryDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationHistoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationHistorySubReportDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationHistorySubSubReportDTO;
import com.tiptech.tipqadatamodel.dto.GtCalibrationScheduleDTO;
import com.tiptech.tipqadatamodel.dto.GtCertificationLetterDTO;
import com.tiptech.tipqadatamodel.dto.GtInactiveToolsRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtInactiveToolsResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtOverdueAssetsEmployeeTransactionReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.GtOverdueAssetsReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtOverdueAssetsSupplierTransactionReportPrintDTO;
import com.tiptech.tipqadatamodel.dto.GtPmHistoryGroupByDataForDateDTO;
import com.tiptech.tipqadatamodel.dto.GtPmHistoryGroupByDataNotForDateDTO;
import com.tiptech.tipqadatamodel.dto.GtPmHistoryGroupByDateListDTO;
import com.tiptech.tipqadatamodel.dto.GtPmHistoryGroupByDateResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtPmHistoryNotGroupByDateListDTO;
import com.tiptech.tipqadatamodel.dto.GtPmHistoryNotGroupByDateResponseDTO;
import com.tiptech.tipqadatamodel.dto.GtPmHistoryReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtPmScheduleDTO;
import com.tiptech.tipqadatamodel.dto.GtReorderPointReportDTO;
import com.tiptech.tipqadatamodel.dto.GtReprintReceiptsByEmployeeDTO;
import com.tiptech.tipqadatamodel.dto.GtReprintReceiptsByTransferDTO;
import com.tiptech.tipqadatamodel.dto.GtToolCurrentlyInUseReportRequestDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleDTO;
import com.tiptech.tipqadatamodel.dto.PmScheduleObjDTO;
import com.tiptech.tipqadatamodel.dto.ToolCurrentlyInUseFactoryCodeGroupByDTO;
import com.tiptech.tipqadatamodel.dto.ToolCurrentlyInUseGenericSubReportDTO;
import com.tiptech.tipqadatamodel.dto.ToolCurrentlyInUseSubReportDTO;
import com.tiptech.tipqadatamodel.dto.ToolCurrentlyInUseSubSubReportDTO;
import com.tiptech.tipqadatamodel.dto.ToolCurrentlyInUseWorkCenterGroupByDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.sql.SQLException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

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

    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    public List<CalibrationScheduleDTO> calibrationScheduleGroup(GtCalibrationScheduleDTO req, List<String> businuessUnitList){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT DISTINCT \n");
        //Select proper group by fields
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            if("T".equals(req.getGroupBy())) {
                sql.append(" NVL(GT_MASTER.TECHNICIAN,'') as Group_By_Field, (select FIRSTNAME || '  ' || LASTNAME from AC_IDS where (GT_MASTER.TECHNICIAN = AC_IDS.LOGINID)) As Group_By_Field_Desc, \n");     
            } else if("S".equals(req.getGroupBy())) {
                sql.append(" NVL(GT_MASTER.LOCATION,'') as Group_By_Field, GT_LOCATION.LOCATION_DESC As Group_By_Field_Desc, \n");
            } else if("L".equals(req.getGroupBy())) {
                sql.append(" NVL(GT_MASTER.LOCATION_CODE,'') as Group_By_Field, (select NVL(LOCATE_CODE_DESC,'') from G_LOCATION_CODES where (GT_MASTER.LOCATION_CODE = G_LOCATION_CODES.LOCATE_CODE AND GT_MASTER.BUSINESS_UNIT = G_LOCATION_CODES.BUSINESS_UNIT)) As Group_By_Field_Desc, \n");
            } else {
                sql.append(" NULL as Group_By_Field, NULL As Group_By_Field_Desc, \n");
            }
        } else {
            if("T".equals(req.getGroupBy())) {
                sql.append(" ISNULL(GT_MASTER.TECHNICIAN,'') as Group_By_Field, (select FIRSTNAME+ '  ' +LASTNAME from AC_IDS where (GT_MASTER.TECHNICIAN = AC_IDS.LOGINID)) As Group_By_Field_Desc, \n");     
            } else if("S".equals(req.getGroupBy())) {
                sql.append(" ISNULL(GT_MASTER.LOCATION,'') as Group_By_Field, GT_LOCATION.LOCATION_DESC As Group_By_Field_Desc, \n");
            } else if("L".equals(req.getGroupBy())) {
                sql.append(" ISNULL(GT_MASTER.LOCATION_CODE,'') as Group_By_Field, (select ISNULL(LOCATE_CODE_DESC,'') from G_LOCATION_CODES where (GT_MASTER.LOCATION_CODE = G_LOCATION_CODES.LOCATE_CODE AND GT_MASTER.BUSINESS_UNIT = G_LOCATION_CODES.BUSINESS_UNIT)) As Group_By_Field_Desc, \n");
            } else {
                sql.append(" NULL as Group_By_Field, NULL As Group_By_Field_Desc, \n");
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
    
    public StringBuilder assetHistoryTransactionByEmployeeSql(GtAssetHistoryDTO req){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT GT_TOOL_USE.TOOL_NUM, GT_TOOL_USE.GTYPE, \n");
        sql.append(" GT_TOOL_USE.OUT_EMPLOYEE,GT_TOOL_USE.ISSUED_TO_LOCATION,GT_TOOL_USE.IN_EMPLOYEE, \n");
        sql.append(" GT_TOOL_USE.BUSINESS_UNIT, \n");
        sql.append(" GT_MASTER.TOOL_NUM_DESC,GT_TOOL_USE.OUT_DATE, \n");
        sql.append(" GT_TOOL_USE.IN_DATE, GT_TOOL_USE.WORK_CENTER, \n");
        sql.append(" GT_TOOL_USE.DUE_DATE, GT_TOOL_USE.WORK_ORDER, \n");
        sql.append(" GT_TOOL_USE.FACTORY_CODE,GT_TOOL_USE.OUT_LOCATION, \n");
        sql.append(" GT_TOOL_USE.IN_LOCATION,GT_TOOL_USE.OUT_STOCK_ROOM,GT_TOOL_USE.IN_STOCK_ROOM, \n");
        sql.append(" AC_IDS.FIRSTNAME, AC_IDS.LASTNAME FROM GT_TOOL_USE LEFT JOIN AC_IDS ON \n");
        sql.append(" (GT_TOOL_USE.OUT_EMPLOYEE=AC_IDS.LOGINID) \n");
        sql.append("  LEFT JOIN GT_MASTER ON \n");
        sql.append(" (GT_TOOL_USE.TOOL_NUM=GT_MASTER.TOOL_NUM)  WHERE 1=1 \n");
        
        return sql;
    }
    
    public StringBuilder assetHistoryTransactionBySupplierSql(GtAssetHistoryDTO req){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT GT_VEND_USE.TOOL_NUM, GT_VEND_USE.GTYPE, \n");
        sql.append(" GT_VEND_USE.V_NUMBER, GT_VEND_USE.SITE_CODE, \n");
        sql.append(" GT_VEND_USE.OUT_EMPLOYEE, GT_VEND_USE.BUSINESS_UNIT, \n");
        sql.append(" GT_VEND_USE.OUT_DATE, GT_VEND_USE.OUT_LOCATION, \n");
        sql.append(" GT_VEND_USE.OUT_STOCK_ROOM, \n");
        sql.append(" GT_VEND_USE.IN_EMPLOYEE,GT_VEND_USE.IN_DATE, \n");
        sql.append(" GT_VEND_USE.IN_LOCATION, GT_MASTER.TOOL_NUM_DESC, \n");
        sql.append(" GT_VEND_USE.IN_STOCK_ROOM,GT_VEND_USE.DUE_DATE,G_VENDOR.V_NAME, \n");
        sql.append(" GT_VEND_USE.SHIPPER_NUMBER, GT_VEND_USE.SHIPPER_DATE FROM \n");
        sql.append(" GT_VEND_USE LEFT JOIN G_VENDOR ON \n");
        sql.append("(GT_VEND_USE.V_NUMBER=G_VENDOR.V_NUMBER) \n");
        sql.append(" LEFT JOIN GT_MASTER ON \n");
        sql.append("(GT_VEND_USE.TOOL_NUM=GT_MASTER.TOOL_NUM) \n");
        sql.append(" WHERE 1=1 \n");
        
        return sql;
    }
    
    public StringBuilder assetHistoryTransactionByTransferSql(GtAssetHistoryDTO req){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT GT_TRANS_USE.TOOL_NUM, GT_TRANS_USE.GTYPE, \n");
        sql.append(" GT_TRANS_USE.OUT_EMPLOYEE, GT_TRANS_USE.OUT_DATE, \n");
        sql.append(" GT_TRANS_USE.BUSINESS_UNIT, GT_TRANS_USE.OUT_LOCATION, \n");
        sql.append(" GT_TRANS_USE.OUT_STOCK_ROOM, GT_TRANS_USE.OUT_QTY, \n");
        sql.append(" GT_TRANS_USE.IN_EMPLOYEE, GT_TRANS_USE.IN_DATE, \n");
        sql.append(" GT_TRANS_USE.IN_LOCATION, GT_TRANS_USE.IN_STOCK_ROOM, \n");
        sql.append(" GT_TRANS_USE.IN_QTY, GT_MASTER.TOOL_NUM_DESC, \n");
        sql.append(" GT_TRANS_USE.OUT_TOOL_TYPE, GT_TRANS_USE.IN_TOOL_TYPE FROM GT_TRANS_USE \n");
        sql.append(" LEFT JOIN GT_MASTER ON \n");
        sql.append(" (GT_TRANS_USE.TOOL_NUM=GT_MASTER.TOOL_NUM) \n");
        sql.append(" AND (GT_TRANS_USE.GTYPE=GT_MASTER.GTYPE) \n");
        sql.append(" AND (GT_TRANS_USE.BUSINESS_UNIT=GT_MASTER.BUSINESS_UNIT) \n");
        sql.append(" AND (GT_TRANS_USE.TOOL_NUM=GT_MASTER.TOOL_NUM) \n");
        sql.append(" WHERE 1=1 \n");
        
        return sql;
    }
    
    public List<AssetHistoryResult> assetHistoryResultListByEmployee(GtAssetHistoryDTO req, List<String> businuessUnitList){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(assetHistoryTransactionByEmployeeSql(req));
        sql.append(assetHistoryTransactionByEmployeeConditions(req, businuessUnitList));
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        String buTimeZoneId = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());
        Date fromDate = dateUtils.convertToUTCTimezone(req.getDateCreatedFrom(), buTimeZoneId);
        Date toDate = dateUtils.addDay(dateUtils.convertToUTCTimezone(req.getDateCreatedTo(), buTimeZoneId), 1);
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            if(!isNull(req.getDateCreatedFrom())){
                query.setParameter("dateCreateFrom", fromDate);
            }
            if(!isNull(req.getDateCreatedTo())){
                query.setParameter("dateCreateTo", toDate);
            }
        } else {
            if(!isNull(req.getDateCreatedFrom())){
                query.setParameter("dateCreateFrom", df.format(fromDate));
            }
            if(!isNull(req.getDateCreatedTo())){
                query.setParameter("dateCreateTo", df.format(toDate));
            }
        }
                   
        if(!isNullorEmpty(req.getToolNum())) {  
             query.setParameter("toolNumber", req.getToolNum()); 
        }

        if(!isNullorEmpty(req.getWorkOrder())) {
            query.setParameter("workOrder", req.getWorkOrder());            
        }
                
        if(!isNullorEmpty(req.getCheckedInBy())) {
            query.setParameter("checkedInBy", req.getCheckedInBy());           
        }
        
        if(!isNullorEmpty(req.getCheckedOutBy())) {
            query.setParameter("checkedOutBy", req.getCheckedOutBy());            
        }
        
        if(!isNullorEmpty(req.getGtype())) {
            query.setParameter("gType", req.getGtype());           
        }
        
        query.setParameterList("businessUnitList", businuessUnitList);

        if(!isNullorEmpty(req.getDescription())) {
             query.setParameter("description", req.getDescription());
        }
        
        if(!isNullorEmpty(req.getLocationCode())) {
             query.setParameter("locationCode", req.getLocationCode());           
        }
        
        if(!isNullorEmpty(req.getStockRoom())) {
             query.setParameter("stockRoom", req.getStockRoom());            
        }
        
        if(!isNullorEmpty(req.getLocation())) {
             query.setParameter("location", req.getLocation());           
        }
                
        if(!isNullorEmpty(req.getFactoryCode())) {
             query.setParameter("factoryCode", req.getFactoryCode());           
        }
                
        if(!isNullorEmpty(req.getWorkCenter())) {
           query.setParameter("workCenter", req.getWorkCenter());           
        }

        if(!isNullorEmpty(req.getProject())) {
            query.setParameter("project", req.getProject());           
        }
        
        List<Object[]> queryResponse = query.list();
        List<AssetHistoryResult> assetHistoryResultList = new ArrayList<>();
        
        for (Object item[] : queryResponse) {
            AssetHistoryResult tmp = new AssetHistoryResult();
            tmp.setToolNum((String) item[0]);
            tmp.setgType((String) item[1]);
            tmp.setOutEmployee((String) item[2]);
            tmp.setIssuedToLocation((String) item[3]);
            tmp.setInEmployee((String) item[4]);
            tmp.setBusinessUnit((String) item[5]);
            tmp.setToolNumDesc((String) item[6]);
            tmp.setOutDate(item[7] != null? dateUtils.convertToBuTimeZone((Date)item[7], buTimeZoneId) : null);
            tmp.setInDate(item[8] != null? dateUtils.convertToBuTimeZone((Date)item[8], buTimeZoneId): null);
            tmp.setWorkCenter(item[9] == null? "" : (String) item[9]);
            tmp.setDueDate(item[10] != null? dateUtils.convertToBuTimeZone((Date)item[10], buTimeZoneId): null);
            tmp.setWorkOrder((String) item[11]);
            tmp.setFactoryCode(item[12] == null? "" : (String) item[12]);
            tmp.setOutLocation((String) item[13]);
            tmp.setInLocation((String) item[14]);
            tmp.setOutStockRoom((String) item[15]);
            tmp.setInStockRoom((String) item[16]);
            tmp.setFirstName((String) item[17]);
            tmp.setLastName((String) item[18]);
            assetHistoryResultList.add(tmp);
        }
        
        return assetHistoryResultList;
    }
    
    public AssetHistoryResponseDTO assetHistoryResultByEmployee(GtAssetHistoryDTO req, List<String> businuessUnitList){
        
        AssetHistoryResponseDTO response = new AssetHistoryResponseDTO();
        
        List<AssetHistoryResult> assetHistoryResultList = assetHistoryResultListByEmployee(req, businuessUnitList);
        
        if(assetHistoryResultList.size() > 0){

            Map<String, List<AssetHistoryResult>> map =
             assetHistoryResultList.stream().collect(Collectors.groupingBy(w -> w.getgType()));

             List<AssetHistoryGTypeDTO> assetHistoryGTypeDTOList = new ArrayList<>();
             for (Map.Entry<String, List<AssetHistoryResult>> entry : map.entrySet()) {

                 String gType = entry.getKey();
                 List<AssetHistoryResult> groupByGType = entry.getValue();

                 Map<String, List<AssetHistoryResult>> map2 = groupByGType.stream().collect(Collectors.groupingBy(w -> w.getFactoryCode())); 

                 List<AssetHistoryFactoryCodeDTO> assetHistoryFactoryCodeDTOList = new ArrayList<>();

                 for (Map.Entry<String, List<AssetHistoryResult>> entry2 : map2.entrySet()) {

                    String factoryCode = entry2.getKey();
                    List<AssetHistoryResult> groupByFactoryCode = entry2.getValue(); 

                    Map<String, List<AssetHistoryResult>> map3 =
                    groupByFactoryCode.stream().collect(Collectors.groupingBy(w -> w.getWorkCenter()));

                    List<AssetHistoryWorkCenterDTO> assetHistoryWorkCenterDTOList = new ArrayList<>();

                     for (Map.Entry<String, List<AssetHistoryResult>> entry3 : map3.entrySet()) {

                         String workCenter = entry3.getKey();
                         List<AssetHistoryResult> groupByWorkCenter = entry3.getValue();

                         Map<String, List<AssetHistoryResult>> map4 =
                         groupByWorkCenter.stream().collect(Collectors.groupingBy(w -> w.getOutEmployee()));

                         List<AssetHistoryTransactionDTO> assetHistoryTransactionDTOList = new ArrayList<>();

                         for (Map.Entry<String, List<AssetHistoryResult>> entry4 : map4.entrySet()) {

                             String logInId = entry4.getKey();                            
                             List<AssetHistoryResult> groupByLogInID = entry4.getValue();
                             String fname = groupByLogInID.get(0).getFirstName();
                             String lname = groupByLogInID.get(0).getLastName();

                             List<AssetHistoryResult> assetHistoryResultArrayList = new ArrayList<>();

                            for(AssetHistoryResult exp : groupByLogInID){
                                AssetHistoryResult assetHistoryResult = new AssetHistoryResult(exp.getgType(), exp.getToolNum(), exp.getToolNumDesc(), exp.getOutEmployee(), exp.getIssuedToLocation(), exp.getInEmployee(), exp.getBusinessUnit(), exp.getOutDate(), exp.getDueDate(), exp.getWorkCenter(), exp.getWorkOrder(), exp.getFactoryCode(), exp.getOutLocation(), exp.getInLocation(), exp.getInStockRoom(), exp.getOutStockRoom(), exp.getFirstName(), exp.getLastName(), exp.getInDate());
                                assetHistoryResultArrayList.add(assetHistoryResult);           
                            }

                             AssetHistoryTransactionDTO assetHistoryTransactionDTO = new AssetHistoryTransactionDTO(fname, lname, logInId, assetHistoryResultArrayList); 
                             assetHistoryTransactionDTOList.add(assetHistoryTransactionDTO);
                         }

                         AssetHistoryWorkCenterDTO assetHistoryWorkCenterDTO = new AssetHistoryWorkCenterDTO(workCenter, assetHistoryTransactionDTOList);
                         assetHistoryWorkCenterDTOList.add(assetHistoryWorkCenterDTO);
                     }          

                     AssetHistoryFactoryCodeDTO assetHistoryFactoryCodeDTO = new AssetHistoryFactoryCodeDTO(factoryCode, assetHistoryWorkCenterDTOList);
                     assetHistoryFactoryCodeDTOList.add(assetHistoryFactoryCodeDTO);
                 }

                 AssetHistoryGTypeDTO assetHistoryGTypeDTO = new AssetHistoryGTypeDTO(gType, assetHistoryFactoryCodeDTOList);
                 assetHistoryGTypeDTOList.add(assetHistoryGTypeDTO);
             }

            response.setgTypeListDto(assetHistoryGTypeDTOList);
        } else{
            List<AssetHistoryGTypeDTO> assetHistoryGTypeDTOList = new ArrayList<>();
            List<AssetHistoryFactoryCodeDTO> assetHistoryFactoryCodeDTOList = new ArrayList<>();
            List<AssetHistoryWorkCenterDTO> assetHistoryWorkCenterDTOList = new ArrayList<>();
            List<AssetHistoryTransactionDTO> assetHistoryTransactionDTOList = new ArrayList<>();
            List<AssetHistoryResult> assetHistoryResultArrayList = new ArrayList<>();
            AssetHistoryResult assetHistoryResult = new AssetHistoryResult();
            assetHistoryResultArrayList.add(assetHistoryResult);
            AssetHistoryTransactionDTO assetHistoryTransactionDTO = new AssetHistoryTransactionDTO("", "", "", assetHistoryResultArrayList); 
            assetHistoryTransactionDTOList.add(assetHistoryTransactionDTO);
            AssetHistoryWorkCenterDTO assetHistoryWorkCenterDTO = new AssetHistoryWorkCenterDTO("", assetHistoryTransactionDTOList);
            assetHistoryWorkCenterDTOList.add(assetHistoryWorkCenterDTO);
            AssetHistoryFactoryCodeDTO assetHistoryFactoryCodeDTO = new AssetHistoryFactoryCodeDTO("", assetHistoryWorkCenterDTOList);
            assetHistoryFactoryCodeDTOList.add(assetHistoryFactoryCodeDTO);
            AssetHistoryGTypeDTO assetHistoryGTypeDTO = new AssetHistoryGTypeDTO("", assetHistoryFactoryCodeDTOList);
            assetHistoryGTypeDTOList.add(assetHistoryGTypeDTO);
            response.setgTypeListDto(assetHistoryGTypeDTOList);
        }
       
        
        return response;
    }
    
    public AssetHistoryResponseGroupDTO assetHistoryResponseGroupByEmployee(GtAssetHistoryDTO req, List<String> businuessUnitList){

        AssetHistoryResponseGroupDTO response = new AssetHistoryResponseGroupDTO();
        
        List<AssetHistoryResult> assetHistoryResultList = assetHistoryResultListByEmployee(req, businuessUnitList);
        
        if(assetHistoryResultList.size() > 0){

            Map<String, List<AssetHistoryResult>> map =
            assetHistoryResultList.stream().collect(Collectors.groupingBy(w -> w.getgType()));

           List<AssetHistoryGTypeGroupDTO> assetHistoryGTypeGroupDTOList = new ArrayList<>();

            for (Map.Entry<String, List<AssetHistoryResult>> entry : map.entrySet()) {
                String gType = entry.getKey();
                List<AssetHistoryResult> groupByGType = entry.getValue();

                Map<String, List<AssetHistoryResult>> map2 =
                groupByGType.stream().collect(Collectors.groupingBy(w -> w.getOutEmployee()));

                List<AssetHistoryTransactionGroupDTO> assetHistoryTransactionGroupDTOList = new ArrayList<>();

                 for (Map.Entry<String, List<AssetHistoryResult>> entry2 : map2.entrySet()) {

                      String logInId = entry2.getKey();
                      List<AssetHistoryResult> groupByLogInId = entry2.getValue();
                      List<AssetHistoryResult> assetHistoryResultArrayList = new ArrayList<>();

                      String fname = groupByLogInId.get(0).getFirstName();
                      String lname = groupByLogInId.get(0).getLastName();

                      for(AssetHistoryResult exp : groupByLogInId){
                           AssetHistoryResult assetHistoryResult = new AssetHistoryResult(exp.getgType(), exp.getToolNum(), exp.getToolNumDesc(), exp.getOutEmployee(), exp.getIssuedToLocation(), exp.getInEmployee(), exp.getBusinessUnit(), exp.getOutDate(), exp.getDueDate(), exp.getWorkCenter(), exp.getWorkOrder(), exp.getFactoryCode(), exp.getOutLocation(), exp.getInLocation(), exp.getInStockRoom(), exp.getOutStockRoom(), exp.getFirstName(), exp.getLastName(), exp.getInDate());
                           assetHistoryResultArrayList.add(assetHistoryResult);           
                      }

                      AssetHistoryTransactionGroupDTO assetHistoryTransactionGroupDTO = new AssetHistoryTransactionGroupDTO(fname, lname, logInId ,assetHistoryResultArrayList);
                      assetHistoryTransactionGroupDTOList.add(assetHistoryTransactionGroupDTO);
                 }

                 AssetHistoryGTypeGroupDTO assetHistoryGTypeGroupDTO = new AssetHistoryGTypeGroupDTO(gType,assetHistoryTransactionGroupDTOList );
                 assetHistoryGTypeGroupDTOList.add(assetHistoryGTypeGroupDTO);
            }        

            response.setAssetHistoryGTypeList(assetHistoryGTypeGroupDTOList);
        } else{
            
             List<AssetHistoryGTypeGroupDTO> assetHistoryGTypeGroupDTOList = new ArrayList<>();
             List<AssetHistoryTransactionGroupDTO> assetHistoryTransactionGroupDTOList = new ArrayList<>();
             
             List<AssetHistoryResult> assetHistoryResultArrayList = new ArrayList<>();             
             AssetHistoryResult assetHistoryResult = new AssetHistoryResult();
             assetHistoryResultArrayList.add(assetHistoryResult);       
             
             AssetHistoryTransactionGroupDTO assetHistoryTransactionGroupDTO = new AssetHistoryTransactionGroupDTO("", "", "" ,assetHistoryResultArrayList);             
             assetHistoryTransactionGroupDTOList.add(assetHistoryTransactionGroupDTO);
             
             AssetHistoryGTypeGroupDTO assetHistoryGTypeGroupDTO = new AssetHistoryGTypeGroupDTO("",assetHistoryTransactionGroupDTOList );
             assetHistoryGTypeGroupDTO.setAssetHistoryTransactionResult(assetHistoryTransactionGroupDTOList);
             assetHistoryGTypeGroupDTOList.add(assetHistoryGTypeGroupDTO);
             response.setAssetHistoryGTypeList(assetHistoryGTypeGroupDTOList);
            
        }
         
        return response;
    }
    
    public AssetHistoryResponseGroupDTO assetHistoryResponseGroupBySupplier(GtAssetHistoryDTO req, List<String> businuessUnitList){
        StringBuilder sql = new StringBuilder(2048);
        sql.append(assetHistoryTransactionBySupplierSql(req));
        sql.append(assetHistoryTransactionBySupplierConditions(req, businuessUnitList));
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        String buTimeZoneId = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());
        Date fromDate = dateUtils.convertToUTCTimezone(req.getDateCreatedFrom(), buTimeZoneId);
        Date toDate = dateUtils.addDay(dateUtils.convertToUTCTimezone(req.getDateCreatedTo(), buTimeZoneId), 1);
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            if(!isNull(req.getDateCreatedFrom())){
                query.setParameter("dateCreatedFrom", fromDate);
            }
            if(!isNull(req.getDateCreatedTo())){
                query.setParameter("dateCreatedTo", toDate);
            }
            if(!isNull(req.getDateShipperFrom())){
                query.setParameter("shipperDateFrom", dateUtils.convertToUTCTimezone(req.getDateShipperFrom(), buTimeZoneId));
            }
            if(!isNull(req.getDateShipperTo())){
                query.setParameter("shipperDateTo", dateUtils.convertToUTCTimezone(req.getDateShipperTo(), buTimeZoneId));
            }
        } else {
            if(!isNull(req.getDateCreatedFrom())){
                query.setParameter("dateCreatedFrom", df.format(fromDate));
            }
            if(!isNull(req.getDateCreatedTo())){
                query.setParameter("dateCreatedTo", df.format(toDate));
            }
            if(!isNull(req.getDateShipperFrom())){
                query.setParameter("shipperDateFrom", df.format(dateUtils.convertToUTCTimezone(req.getDateShipperFrom(), buTimeZoneId)));
            }
            if(!isNull(req.getDateShipperTo())){
                query.setParameter("shipperDateTo", df.format(dateUtils.convertToUTCTimezone(req.getDateShipperTo(), buTimeZoneId)));
            }
        }
                   
        if(!isNullorEmpty(req.getToolNum())) {
          query.setParameter("toolNumber", req.getToolNum());             
        } 
     
        if(!isNullorEmpty(req.getCheckedInBy())) {
            query.setParameter("checkedInBy", req.getCheckedInBy());            
        }
        
        if(!isNullorEmpty(req.getCheckedOutBy())) {
           query.setParameter("checkedOutBy", req.getCheckedOutBy());            
        }
        
        if(!isNullorEmpty(req.getGtype())) {
            query.setParameter("gType", req.getGtype());            
        }
        
        if(!isNullorEmpty(req.getDescription())) {
          query.setParameter("description", req.getDescription());            
        }
        
         query.setParameterList("businuessUnitList", businuessUnitList); 
         
        if(!isNullorEmpty(req.getStockRoom())) {
           query.setParameter("stockRoom", req.getStockRoom());            
        }
        
        if(!isNullorEmpty(req.getLocation())) {
           query.setParameter("location", req.getLocation());            
        }

        if(!isNullorEmpty(req.getShipperNumber())) {
            query.setParameter("shipperNumber", req.getShipperNumber()); 
        }
                
        if(!isNullorEmpty(req.getSupplier())) {
            query.setParameter("supplier", req.getSupplier());            
        }

        if(!isNullorEmpty(req.getProject())) {
            query.setParameter("project", req.getProject());   
        }

        List<Object[]> queryResponse = query.list();
        List<AssetHistoryResult> assetHistoryResultList = new ArrayList<>();
        
        for (Object item[] : queryResponse) {
            AssetHistoryResult tmp = new AssetHistoryResult();
            tmp.setToolNum((String) item[0]);
            tmp.setgType((String) item[1]);
            tmp.setvNumber((String) item[2]);
            tmp.setSiteCode((String) item[3]);            
            tmp.setOutEmployee((String) item[4]);
            tmp.setBusinessUnit((String) item[5]);
            tmp.setOutDate(item[6] != null? dateUtils.convertToBuTimeZone((Date)item[6], buTimeZoneId): null);
            tmp.setOutLocation((String) item[7]);
            tmp.setOutStockRoom((String) item[8]);
            tmp.setInEmployee((String) item[9]);
            tmp.setInDate(item[10] != null? dateUtils.convertToBuTimeZone((Date)item[10], buTimeZoneId): null);
            tmp.setInLocation((String) item[11]);
            tmp.setToolNumDesc((String) item[12]);
            tmp.setInStockRoom((String) item[13]);
            tmp.setDueDate(item[14] != null? dateUtils.convertToBuTimeZone((Date)item[14], buTimeZoneId): null);
            tmp.setvName((String) item[15]);
            tmp.setShipperNumber((String) item[16]);
            tmp.setShipperDate(item[17] != null? dateUtils.convertToBuTimeZone((Date)item[17], buTimeZoneId): null);
            assetHistoryResultList.add(tmp);
        }
        
        AssetHistoryResponseGroupDTO response = new AssetHistoryResponseGroupDTO();
        response.setQuery(sql.toString());
        
        if(assetHistoryResultList.size() > 0){
            
            Map<String, List<AssetHistoryResult>> map =
            assetHistoryResultList.stream().collect(Collectors.groupingBy(w -> w.getgType()));

            List<AssetHistoryGTypeGroupDTO> assetHistoryGTypeGroupDTOList = new ArrayList<>();

             for (Map.Entry<String, List<AssetHistoryResult>> entry : map.entrySet()) {
                 String gType = entry.getKey();
                 List<AssetHistoryResult> groupByGType = entry.getValue();

                 Map<String, List<AssetHistoryResult>> map2 =
                 groupByGType.stream().collect(Collectors.groupingBy(w -> w.getvNumber()));

                 List<AssetHistoryTransactionGroupDTO> assetHistoryTransactionGroupDTOList = new ArrayList<>();

                  for (Map.Entry<String, List<AssetHistoryResult>> entry2 : map2.entrySet()) {

                       String vNumber = entry2.getKey();
                       List<AssetHistoryResult> groupByVNumber = entry2.getValue();
                       List<AssetHistoryResult> assetHistoryResultArrayList = new ArrayList<>();

                       String vName = groupByVNumber.get(0).getvName();

                       for(AssetHistoryResult exp : groupByVNumber){
                            AssetHistoryResult assetHistoryResult = new AssetHistoryResult(exp.getgType(), exp.getToolNum(), exp.getToolNumDesc(), exp.getOutEmployee(), exp.getInEmployee(), exp.getBusinessUnit(), exp.getOutDate(), exp.getInDate(), exp.getDueDate(), exp.getOutLocation(), exp.getInLocation(), exp.getInStockRoom(), exp.getOutStockRoom(), exp.getvNumber(), exp.getSiteCode(), exp.getvName(), exp.getShipperNumber(), exp.getShipperDate());
                            assetHistoryResultArrayList.add(assetHistoryResult);           
                       }

                       AssetHistoryTransactionGroupDTO assetHistoryTransactionGroupDTO = new AssetHistoryTransactionGroupDTO(vNumber, vName, assetHistoryResultArrayList);
                       assetHistoryTransactionGroupDTOList.add(assetHistoryTransactionGroupDTO);
                  }

                  AssetHistoryGTypeGroupDTO assetHistoryGTypeGroupDTO = new AssetHistoryGTypeGroupDTO(gType,assetHistoryTransactionGroupDTOList );
                  assetHistoryGTypeGroupDTOList.add(assetHistoryGTypeGroupDTO);
             }        

             response.setAssetHistoryGTypeList(assetHistoryGTypeGroupDTOList);
        } else{
            List<AssetHistoryGTypeGroupDTO> assetHistoryGTypeGroupDTOList = new ArrayList<>();
            List<AssetHistoryTransactionGroupDTO> assetHistoryTransactionGroupDTOList = new ArrayList<>();
            List<AssetHistoryResult> assetHistoryResultArrayList = new ArrayList<>();
            AssetHistoryResult assetHistoryResult = new AssetHistoryResult();
            assetHistoryResultArrayList.add(assetHistoryResult);  
            AssetHistoryTransactionGroupDTO assetHistoryTransactionGroupDTO = new AssetHistoryTransactionGroupDTO("", "", assetHistoryResultArrayList);
            assetHistoryTransactionGroupDTOList.add(assetHistoryTransactionGroupDTO);
            AssetHistoryGTypeGroupDTO assetHistoryGTypeGroupDTO = new AssetHistoryGTypeGroupDTO("",assetHistoryTransactionGroupDTOList );
            assetHistoryGTypeGroupDTOList.add(assetHistoryGTypeGroupDTO);
            response.setAssetHistoryGTypeList(assetHistoryGTypeGroupDTOList);
        }
         
        return response;
    }
    
    public AssetHistoryResponseGroupDTO assetHistoryResponseGroupByTransfer(GtAssetHistoryDTO req, List<String> businuessUnitList){

        StringBuilder sql = new StringBuilder(2048);
        sql.append(assetHistoryTransactionByTransferSql(req));
        sql.append(assetHistoryTransactionByTransactionConditions(req, businuessUnitList));
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());

        String buTimeZoneId = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());
        Date fromDate = dateUtils.convertToUTCTimezone(req.getDateCreatedFrom(), buTimeZoneId);
        Date toDate = dateUtils.addDay(dateUtils.convertToUTCTimezone(req.getDateCreatedTo(), buTimeZoneId), 1);
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy HH:mm:ss");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            if(!isNull(req.getDateCreatedFrom())){
                query.setParameter("dateCreatedFrom", fromDate);
            }
            if(!isNull(req.getDateCreatedTo())){
                query.setParameter("dateCreatedTo", toDate);
            }
        } else {
            if(!isNull(req.getDateCreatedFrom())){
                query.setParameter("dateCreatedFrom", df.format(fromDate));
            }
            if(!isNull(req.getDateCreatedTo())){
                query.setParameter("dateCreatedTo", df.format(toDate));
            }
        }
                   
        if(!isNullorEmpty(req.getToolNum())) {
            query.setParameter("toolNum", req.getToolNum());                     
        }
     
        if(!isNullorEmpty(req.getCheckedInBy())) {
           query.setParameter("checkedInBy", req.getCheckedInBy());                     
        }
        
        if(!isNullorEmpty(req.getCheckedOutBy())) {
            query.setParameter("checkedOutBy", req.getCheckedOutBy());                     
        }
        
        if(!isNullorEmpty(req.getGtype())) {
            query.setParameter("gType", req.getGtype());                     
        }
        
        if(!isNullorEmpty(req.getDescription())) {
            query.setParameter("description", req.getDescription());                     
        }

        query.setParameterList("businuessUnitList", businuessUnitList);         
         
        if(!isNullorEmpty(req.getStockRoom())) {
           query.setParameter("stockRoom", req.getStockRoom());                    
        }
        
        if(!isNullorEmpty(req.getLocation())) {
           query.setParameter("location", req.getLocation());                     
        }


        List<Object[]> queryResponse = query.list();
        List<AssetHistoryResult> assetHistoryResultList = new ArrayList<>();
        
        for (Object item[] : queryResponse) {
            AssetHistoryResult tmp = new AssetHistoryResult();
            tmp.setToolNum((String) item[0]);
            tmp.setgType((String) item[1]);
            tmp.setOutEmployee((String) item[2]);
            tmp.setOutDate(item[3] != null? dateUtils.convertToBuTimeZone((Date)item[3], buTimeZoneId): null);
            tmp.setBusinessUnit((String)item[4]);
            tmp.setOutLocation((String) item[5]);
            tmp.setOutStockRoom((String) item[6]);
            tmp.setOutQty((String)item[7]);
            tmp.setInEmployee((String) item[8]);
            tmp.setInDate(item[9] != null? dateUtils.convertToBuTimeZone((Date)item[9], buTimeZoneId): null);
            tmp.setInLocation((String) item[10]);
            tmp.setInStockRoom((String) item[11]);
            tmp.setInQty((String)item[12]);
            tmp.setToolNumDesc((String) item[13]);
            tmp.setOutToolType((String) item[14]);
            tmp.setInToolType((String) item[15]);
            assetHistoryResultList.add(tmp);
        }
        
        AssetHistoryResponseGroupDTO response = new AssetHistoryResponseGroupDTO();
        response.setQuery(sql.toString());
        
        if(assetHistoryResultList.size() > 0){
            Map<String, List<AssetHistoryResult>> map =
            assetHistoryResultList.stream().collect(Collectors.groupingBy(w -> w.getgType()));

            List<AssetHistoryGTypeGroupDTO> assetHistoryGTypeGroupDTOList = new ArrayList<>();

             for (Map.Entry<String, List<AssetHistoryResult>> entry : map.entrySet()) {
                 String gType = entry.getKey();
                 List<AssetHistoryResult> groupByGType = entry.getValue();

                 Map<String, List<AssetHistoryResult>> map2 =
                 groupByGType.stream().collect(Collectors.groupingBy(w -> w.getToolNum()));

                 List<AssetHistoryTransactionGroupDTO> assetHistoryTransactionGroupDTOList = new ArrayList<>();

                  for (Map.Entry<String, List<AssetHistoryResult>> entry2 : map2.entrySet()) {

                       String toolNumber = entry2.getKey();
                       List<AssetHistoryResult> groupByToolNumber = entry2.getValue();
                       List<AssetHistoryResult> assetHistoryResultArrayList = new ArrayList<>();

                       String toolDesc = groupByToolNumber.get(0).getToolNumDesc();

                       for(AssetHistoryResult exp : groupByToolNumber){
                            AssetHistoryResult assetHistoryResult = new AssetHistoryResult(exp.getgType(), exp.getToolNum(), exp.getToolNumDesc(), exp.getOutEmployee(), exp.getInEmployee(), exp.getBusinessUnit(), exp.getOutDate(), exp.getInDate(), exp.getOutLocation(), exp.getInLocation(), exp.getInStockRoom(), exp.getOutStockRoom(), exp.getOutQty(), exp.getInQty(), exp.getOutToolType(), exp.getInToolType());
                            assetHistoryResultArrayList.add(assetHistoryResult);           
                       }

                       AssetHistoryTransactionGroupDTO assetHistoryTransactionGroupDTO = new AssetHistoryTransactionGroupDTO();
                       assetHistoryTransactionGroupDTO.setToolNum(toolNumber);
                       assetHistoryTransactionGroupDTO.setToolNumDesc(toolDesc);
                       assetHistoryTransactionGroupDTO.setAssetHistoryResult(assetHistoryResultArrayList);
                       assetHistoryTransactionGroupDTOList.add(assetHistoryTransactionGroupDTO);
                  }

                  AssetHistoryGTypeGroupDTO assetHistoryGTypeGroupDTO = new AssetHistoryGTypeGroupDTO(gType,assetHistoryTransactionGroupDTOList );
                  assetHistoryGTypeGroupDTOList.add(assetHistoryGTypeGroupDTO);
             }        

             response.setAssetHistoryGTypeList(assetHistoryGTypeGroupDTOList);
        } else{
             List<AssetHistoryGTypeGroupDTO> assetHistoryGTypeGroupDTOList = new ArrayList<>();
             List<AssetHistoryTransactionGroupDTO> assetHistoryTransactionGroupDTOList = new ArrayList<>();
             List<AssetHistoryResult> assetHistoryResultArrayList = new ArrayList<>();
             AssetHistoryResult assetHistoryResult = new AssetHistoryResult();
             assetHistoryResultArrayList.add(assetHistoryResult); 
             AssetHistoryTransactionGroupDTO assetHistoryTransactionGroupDTO = new AssetHistoryTransactionGroupDTO();
             assetHistoryTransactionGroupDTO.setToolNum("");
             assetHistoryTransactionGroupDTO.setToolNumDesc("");
             assetHistoryTransactionGroupDTO.setAssetHistoryResult(assetHistoryResultArrayList);
             assetHistoryTransactionGroupDTOList.add(assetHistoryTransactionGroupDTO);
             AssetHistoryGTypeGroupDTO assetHistoryGTypeGroupDTO = new AssetHistoryGTypeGroupDTO("",assetHistoryTransactionGroupDTOList );
             assetHistoryGTypeGroupDTOList.add(assetHistoryGTypeGroupDTO);
             response.setAssetHistoryGTypeList(assetHistoryGTypeGroupDTOList);
        }
         
        return response;
    }
    
    public StringBuilder assetHistoryTransactionByEmployeeConditions(GtAssetHistoryDTO req, List<String> businuessUnitList) {
        StringBuilder sql = new StringBuilder(1024);
        if(!isNull(req.getDateCreatedFrom())){
            sql.append(" AND (GT_TOOL_USE.OUT_DATE >= :dateCreateFrom) \n");
        }
        if(!isNull(req.getDateCreatedTo())){
            sql.append(" AND (GT_TOOL_USE.OUT_DATE < :dateCreateTo) \n");
        }      
                   
        if(!isNullorEmpty(req.getToolNum())) {
            if(req.getToolNum().contains("%")){
                sql.append(" AND  (GT_TOOL_USE.TOOL_NUM LIKE :toolNumber) \n");
            } else {
                sql.append(" AND  (GT_TOOL_USE.TOOL_NUM = :toolNumber) \n");
            }
            
        }

        if(!isNullorEmpty(req.getWorkOrder())) {
            if(req.getWorkOrder().contains("%")){
                sql.append(" AND  (GT_TOOL_USE.WORK_ORDER LIKE :workOrder) \n");
            } else {
                sql.append(" AND  (GT_TOOL_USE.WORK_ORDER = :workOrder) \n");
            }
            
        }
                
        if(!isNullorEmpty(req.getCheckedInBy())) {
            if(req.getCheckedInBy().contains("%")){
                sql.append(" AND  (GT_TOOL_USE.IN_EMPLOYEE LIKE :checkedInBy) \n");
            } else {
                sql.append(" AND  (GT_TOOL_USE.IN_EMPLOYEE = :checkedInBy) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getCheckedOutBy())) {
            if(req.getCheckedOutBy().contains("%")){
                sql.append(" AND  (GT_TOOL_USE.OUT_EMPLOYEE LIKE :checkedOutBy) \n");
            } else {
                sql.append(" AND  (GT_TOOL_USE.OUT_EMPLOYEE = :checkedOutBy) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getGtype())) {
            if(req.getGtype().contains("%")){
                sql.append(" AND  (GT_TOOL_USE.GTYPE LIKE :gType) \n");
            } else {
                sql.append(" AND  (GT_TOOL_USE.GTYPE = :gType) \n");
            }
            
        }
        
        sql.append(" AND  (GT_TOOL_USE.BUSINESS_UNIT IN (:businessUnitList)) \n");
        
        if(!isNullorEmpty(req.getDescription())) {
            if(req.getDescription().contains("%")){
                sql.append(" AND  (GT_MASTER.TOOL_NUM_DESC LIKE :description) \n");
            } else {
                sql.append(" AND  (GT_MASTER.TOOL_NUM_DESC = :description) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getLocationCode())) {
            if(req.getLocationCode().contains("%")){
                sql.append(" AND  (GT_TOOL_USE.ISSUED_TO_LOCATION LIKE :locationCode) \n");
            } else {
                sql.append(" AND  (GT_TOOL_USE.ISSUED_TO_LOCATION = :locationCode) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getStockRoom())) {
            if(req.getStockRoom().contains("%")){
                sql.append(" AND  (GT_TOOL_USE.OUT_STOCK_ROOM LIKE :stockRoom) \n");
            } else {
                sql.append(" AND  (GT_TOOL_USE.OUT_STOCK_ROOM = :stockRoom) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getLocation())) {
            if(req.getLocation().contains("%")){
                sql.append(" AND  (GT_TOOL_USE.OUT_LOCATION LIKE :location) \n");
            } else {
                sql.append(" AND  (GT_TOOL_USE.OUT_LOCATION = :location) \n");
            }
            
        }
                
        if(!isNullorEmpty(req.getFactoryCode())) {
            if(req.getFactoryCode().contains("%")){
                sql.append(" AND  (GT_TOOL_USE.FACTORY_CODE LIKE :factoryCode) \n");
            } else {
                sql.append(" AND  (GT_TOOL_USE.FACTORY_CODE = :factoryCode) \n");
            }
            
        }
                
        if(!isNullorEmpty(req.getWorkCenter())) {
            if(req.getWorkCenter().contains("%")){
                sql.append(" AND  (GT_TOOL_USE.WORK_CENTER LIKE :workCenter) \n");
            } else {
                sql.append(" AND  (GT_TOOL_USE.WORK_CENTER = :workCenter) \n");
            }
            
        }

        if(!isNullorEmpty(req.getProject())) {
            if(req.getProject().contains("%")){
                sql.append(" AND  (GT_TOOL_USE.PROJECT LIKE :project) \n");
            } else {
                sql.append(" AND  (GT_TOOL_USE.PROJECT = :project) \n");
            }
            
        }
        
        if(req.getGroupBy()){
            sql.append(" ORDER BY GT_TOOL_USE.GTYPE ASC,GT_TOOL_USE.FACTORY_CODE ASC, \n ");
            sql.append(" GT_TOOL_USE.WORK_CENTER ASC, GT_TOOL_USE.OUT_EMPLOYEE ASC, GT_TOOL_USE.TOOL_NUM ASC \n");
        } else{
            sql.append(" ORDER BY GT_TOOL_USE.GTYPE ASC, GT_TOOL_USE.OUT_EMPLOYEE ASC, GT_TOOL_USE.TOOL_NUM ASC \n ");
        }
        
        
        return sql;
    }
    
    public StringBuilder assetHistoryTransactionBySupplierConditions(GtAssetHistoryDTO req, List<String> businuessUnitList) {
        StringBuilder sql = new StringBuilder(1024);
        if(!isNull(req.getDateCreatedFrom())){
            sql.append(" AND (GT_VEND_USE.OUT_DATE >= :dateCreatedFrom) \n");
        }
        if(!isNull(req.getDateCreatedTo())){
            sql.append(" AND (GT_VEND_USE.OUT_DATE < :dateCreatedTo) \n");
        }      
                   
        if(!isNullorEmpty(req.getToolNum())) {
            if(req.getToolNum().contains("%")){
                sql.append(" AND  (GT_VEND_USE.TOOL_NUM LIKE :toolNumber) \n");
            } else {
                sql.append(" AND  (GT_VEND_USE.TOOL_NUM = :toolNumber) \n");
            }
            
        }
     
        if(!isNullorEmpty(req.getCheckedInBy())) {
            if(req.getCheckedInBy().contains("%")){
                sql.append(" AND  (GT_VEND_USE.IN_EMPLOYEE LIKE :checkedInBy) \n");
            } else {
                sql.append(" AND  (GT_VEND_USE.IN_EMPLOYEE = :checkedInBy) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getCheckedOutBy())) {
            if(req.getCheckedOutBy().contains("%")){
                sql.append(" AND  (GT_VEND_USE.OUT_EMPLOYEE LIKE :checkedOutBy) \n");
            } else {
                sql.append(" AND  (GT_VEND_USE.OUT_EMPLOYEE = :checkedOutBy) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getGtype())) {
            if(req.getGtype().contains("%")){
                sql.append(" AND  (GT_VEND_USE.GTYPE LIKE :gType) \n");
            } else {
                sql.append(" AND  (GT_VEND_USE.GTYPE = :gType) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getDescription())) {
            if(req.getDescription().contains("%")){
                sql.append(" AND  (GT_MASTER.TOOL_NUM_DESC LIKE :description) \n");
            } else {
                sql.append(" AND  (GT_MASTER.TOOL_NUM_DESC = :description) \n");
            }
            
        }
        
        sql.append(" AND  (GT_VEND_USE.BUSINESS_UNIT IN (:businuessUnitList)) \n");
         
        if(!isNullorEmpty(req.getStockRoom())) {
            if(req.getStockRoom().contains("%")){
                sql.append(" AND  (GT_VEND_USE.OUT_STOCK_ROOM LIKE :stockRoom) \n");
            } else {
                sql.append(" AND  (GT_VEND_USE.OUT_STOCK_ROOM = :stockRoom) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getLocation())) {
            if(req.getLocation().contains("%")){
                sql.append(" AND  (GT_VEND_USE.OUT_LOCATION LIKE :location) \n");
            } else {
                sql.append(" AND  (GT_VEND_USE.OUT_LOCATION = :location) \n");
            }
            
        }

     if(!isNullorEmpty(req.getShipperNumber())) {
            if(req.getShipperNumber().contains("%")){
                sql.append(" AND  (GT_VEND_USE.SHIPPER_NUMBER LIKE :shipperNumber) \n");
            } else {
                sql.append(" AND  (GT_VEND_USE.SHIPPER_NUMBER = :shipperNumber) \n");
            }           
        }
        
        if(!isNull(req.getDateShipperFrom())){
            sql.append(" AND (GT_VEND_USE.SHIPPER_DATE >= :shipperDateFrom) \n");
        }
        if(!isNull(req.getDateShipperTo())){
            sql.append(" AND (GT_VEND_USE.SHIPPER_DATE < :shipperDateTo) \n");
        }   
                
        if(!isNullorEmpty(req.getSupplier())) {
            if(req.getSupplier().contains("%")){
                sql.append(" AND  (GT_VEND_USE.V_NUMBER LIKE :supplier) \n");
            } else {
                sql.append(" AND  (GT_VEND_USE.V_NUMBER = :supplier) \n");
            }
            
        }

        if(!isNullorEmpty(req.getProject())) {
            if(req.getProject().contains("%")){
                sql.append(" AND  (GT_VEND_USE.SITE_CODE LIKE :project) \n");
            } else {
                sql.append(" AND  (GT_VEND_USE.SITE_CODE = :project) \n");
            }            
        }

        sql.append(" ORDER BY GT_VEND_USE.GTYPE ASC, GT_VEND_USE.V_NUMBER ASC \n ");

        return sql;
    }
    
    public StringBuilder assetHistoryTransactionByTransactionConditions(GtAssetHistoryDTO req, List<String> businuessUnitList) {
        StringBuilder sql = new StringBuilder(1024);
        if(!isNull(req.getDateCreatedFrom())){
            sql.append(" AND (GT_TRANS_USE.OUT_DATE >= :dateCreatedFrom) \n");
        }
        if(!isNull(req.getDateCreatedTo())){
            sql.append(" AND (GT_TRANS_USE.OUT_DATE < :dateCreatedTo) \n");
        }      
                   
        if(!isNullorEmpty(req.getToolNum())) {
            if(req.getToolNum().contains("%")){
                sql.append(" AND  (GT_TRANS_USE.TOOL_NUM LIKE :toolNum) \n");
            } else {
                sql.append(" AND  (GT_TRANS_USE.TOOL_NUM = :toolNum) \n");
            }
            
        }
     
        if(!isNullorEmpty(req.getCheckedInBy())) {
            if(req.getCheckedInBy().contains("%")){
                sql.append(" AND  (GT_TRANS_USE.IN_EMPLOYEE LIKE :checkedInBy) \n");
            } else {
                sql.append(" AND  (GT_TRANS_USE.IN_EMPLOYEE = :checkedInBy) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getCheckedOutBy())) {
            if(req.getCheckedOutBy().contains("%")){
                sql.append(" AND  (GT_TRANS_USE.OUT_EMPLOYEE LIKE :checkedOutBy) \n");
            } else {
                sql.append(" AND  (GT_TRANS_USE.OUT_EMPLOYEE = :checkedOutBy) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getGtype())) {
            if(req.getGtype().contains("%")){
                sql.append(" AND  (GT_TRANS_USE.GTYPE LIKE :gType) \n");
            } else {
                sql.append(" AND  (GT_TRANS_USE.GTYPE = :gType) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getDescription())) {
            if(req.getDescription().contains("%")){
                sql.append(" AND  (GT_MASTER.TOOL_NUM_DESC LIKE :description) \n");
            } else {
                sql.append(" AND  (GT_MASTER.TOOL_NUM_DESC = :description) \n");
            }
            
        }
        
        sql.append(" AND  (GT_TRANS_USE.BUSINESS_UNIT IN (:businuessUnitList)) \n");
         
        if(!isNullorEmpty(req.getStockRoom())) {
            if(req.getStockRoom().contains("%")){
                sql.append(" AND  (GT_TRANS_USE.OUT_STOCK_ROOM LIKE :stockRoom) \n");
            } else {
                sql.append(" AND  (GT_TRANS_USE.OUT_STOCK_ROOM = :stockRoom) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getLocation())) {
            if(req.getLocation().contains("%")){
                sql.append(" AND  (GT_TRANS_USE.OUT_LOCATION LIKE :location) \n");
            } else {
                sql.append(" AND  (GT_TRANS_USE.OUT_LOCATION = :location) \n");
            }
            
        }

        sql.append(" ORDER BY GT_TRANS_USE.GTYPE ASC, GT_TRANS_USE.TOOL_NUM ASC \n ");

        return sql;
    }


    public List<CalibrationScheduleObjDTO> calibrationScheduleObj(GtCalibrationScheduleDTO req, List<String> businuessUnitList, String groupBy, String groupByToolType, String groupByStockRoom,
                                                                List<String> childrenParentBuList){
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
        } else if("S".equals(req.getGroupBy())) {
            sql.append(" GT_MASTER.LOCATION as Group_By_Field, GT_LOCATION.LOCATION_DESC As Group_By_Field_Desc,  \n");
        } else if("L".equals(req.getGroupBy())) {
            sql.append(" GT_MASTER.LOCATION_CODE as Group_By_Field, (select LOCATE_CODE_DESC from G_LOCATION_CODES where (GT_MASTER.LOCATION_CODE = G_LOCATION_CODES.LOCATE_CODE AND GT_MASTER.BUSINESS_UNIT = G_LOCATION_CODES.BUSINESS_UNIT)) As Group_By_Field_Desc, \n");
        } else {
            sql.append(" NULL as Group_By_Field, NULL As Group_By_Field_Desc,  \n");
        }
        if (ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)) {
            sql.append(" (select FIRSTNAME || '  ' || LASTNAME from AC_IDS where (GT_MASTER.STATUS_CODE_LOGIN = AC_IDS.LOGINID)) As \n");
        } else {
            sql.append(" (select FIRSTNAME+ '  ' +LASTNAME from AC_IDS where (GT_MASTER.STATUS_CODE_LOGIN = AC_IDS.LOGINID)) As \n");
        }
        sql.append(" STAT_CODE_LOGIN_FULLNAME , \n");
        sql.append(" GT_STATUS.PREVENT_TOOLS_FROM_REPORT, GT_MASTER.LOCATION_CMNTS FROM  GT_MASTER LEFT JOIN GT_LOCATION ON \n");
        sql.append(" (GT_MASTER.LOCATION=GT_LOCATION.LOCATION)  AND  \n");
        sql.append(" (GT_MASTER.BUSINESS_UNIT=GT_LOCATION.BUSINESS_UNIT)  AND \n");
        sql.append(" (GT_MASTER.GTYPE=GT_LOCATION.GTYPE)  AND \n");
        sql.append(" (GT_MASTER.STOCK_ROOM=GT_LOCATION.STOCK_ROOM)  LEFT JOIN GT_TOOL_USE ON \n");
        sql.append(" (GT_MASTER.TOOL_NUM=GT_TOOL_USE.TOOL_NUM)  AND \n");
        sql.append(" (GT_MASTER.BUSINESS_UNIT=GT_TOOL_USE.BUSINESS_UNIT)  AND \n");
        sql.append(" (GT_MASTER.GTYPE=GT_TOOL_USE.GTYPE)  LEFT JOIN GT_STATUS ON  \n");
        sql.append(" (GT_MASTER.GT_STATUS_CODE=GT_STATUS.GT_STATUS_CODE)  AND (GT_STATUS.BUSINESS_UNIT IN (:childrenParentBuList))\n");
        //add in conditions
        sql.append(" WHERE GT_MASTER.r_status = 'A' AND GT_MASTER.BUSINESS_UNIT IN (:businessUnitList) \n");
        sql.append(calibrationScheduleConditions(req));
        if("T".equals(req.getGroupBy())) {
            if(isNullorEmpty(groupBy)){
                sql.append(" AND (GT_MASTER.TECHNICIAN IS NULL OR GT_MASTER.TECHNICIAN = '') \n");
            } else {
                sql.append(" AND GT_MASTER.TECHNICIAN = :groupBy \n");
            }
        } else if("S".equals(req.getGroupBy())) {
            if(isNullorEmpty(groupBy)){
                sql.append(" AND (GT_MASTER.LOCATION IS NULL OR GT_MASTER.LOCATION = '') \n");
            } else {
                sql.append(" AND GT_MASTER.LOCATION = :groupBy  \n");
            } 
        } else if("L".equals(req.getGroupBy())) {
            if(isNullorEmpty(groupBy)){
                sql.append(" AND (GT_MASTER.LOCATION_CODE IS NULL OR GT_MASTER.LOCATION_CODE = '') \n");
            } else {
                sql.append(" AND GT_MASTER.LOCATION_CODE = :groupBy  \n");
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
        sql.append(" GT_STATUS.GT_STATUS_CODE, GT_STATUS.PREVENT_TOOLS_FROM_REPORT, \n");
        sql.append(" GT_MASTER.LOCATION_CMNTS \n");
        //Order
        sql.append(" Order By \n");
        if("D".equals(req.getOrderBy())){
           sql.append(" GT_MASTER.CAL_DUE_DATE, GT_MASTER.TOOL_NUM, GT_MASTER.STATUS_CODE_LOGIN, \n");
        } else if ("A".equals(req.getOrderBy())){
            sql.append(" GT_MASTER.TOOL_NUM, GT_MASTER.STATUS_CODE_LOGIN, \n");
        } else if ("G".equals(req.getOrderBy())){
            sql.append(" GT_MASTER.STATUS_CODE_LOGIN, GT_MASTER.TOOL_NUM, \n");
        }
        sql.append(" GT_MASTER.LOCATION, GT_MASTER.GTYPE, GT_MASTER.STOCK_ROOM \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businuessUnitList);
        query.setParameterList("childrenParentBuList", childrenParentBuList);
        if(!isNullorEmpty(groupBy) && !"N".equals(groupBy)){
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
        Date currentDbDate = dateUtils.getCurrentUTCDate();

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
                sql.append(" AND  (GT_TOOL_USE.WORK_CENTER LIKE '" + req.getWorkCenter() + "') \n");
            } else {
                sql.append(" AND  (GT_TOOL_USE.WORK_CENTER = '" + req.getWorkCenter() + "') \n");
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
            sql.append(" AND (PREVENT_TOOLS_FROM_REPORT IS NULL OR  PREVENT_TOOLS_FROM_REPORT = '' OR PREVENT_TOOLS_FROM_REPORT = 'F') \n");
        }
        if("P".equals(req.getReportSelection())) {
            sql.append(" AND (GT_MASTER.CAL_DUE_DATE < '" + df.format(currentDbDate) + "') \n");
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
    
    public CertificationLetterDTO certificationLetter(GtCertificationLetterDTO req, List<String> businuessUnitList) throws SQLException, IOException {
        StringBuilder sql = new StringBuilder(1024);
        
        sql.append(" SELECT  GT_CAL_RECORD.GTSN, GT_CAL_RECORD.TOOL_NUM, GT_CAL_RECORD.END_LOGINID, \n");
        sql.append(" GT_CAL_RECORD.CAL_RECORD_MTSN, GT_CAL_RECORD.COMPLETE_DATE, \n");
        sql.append(" GT_CAL_RECORD.TEMPERATURE, GT_CAL_RECORD.HUMIDITY, GT_CAL_RECORD.CAL_PASS_FAIL, \n");
        sql.append(" GT_CAL_RECORD.CAL_ADJ_REQ, GT_MASTER.MODEL_NUM, GT_MASTER.MANUFACTURER_SN, \n");
        sql.append(" GT_MASTER.TOOL_NUM_DESC, GT_MASTER.INV_REF_DOC, GT_MASTER.PO_NUMBER, \n");
        sql.append(" GT_MASTER.CATEGORY, GT_MASTER.UNIT_OF_MEASURE, GT_CAL_RECORD.COMM_REF_NUM, \n");
        sql.append(" GT_MASTER.MANUFACTURER, GT_MEMO_TEXT.MEMO_TEXT, GT_TYPE.CERT_REPORT_MTSN, GT_MASTER.GTYPE, GT_CAL_RECORD.CERTIFICATE_NUM, \n");
        sql.append(" GT_MASTER.FREQUENCY, GT_CAL_RECORD.NEXT_CAL_DATE, GT_MASTER.FREQUENCY_TYPE \n");
        sql.append(" FROM  GT_CAL_RECORD LEFT JOIN \n");
        sql.append(" GT_MASTER ON  (GT_CAL_RECORD.TOOL_NUM=GT_MASTER.TOOL_NUM)  AND   \n");
        sql.append(" (GT_CAL_RECORD.BUSINESS_UNIT=GT_MASTER.BUSINESS_UNIT)  LEFT JOIN GT_TYPE ON   \n");
        sql.append(" (GT_MASTER.GTYPE=GT_TYPE.GTYPE)  AND  (GT_MASTER.BUSINESS_UNIT=GT_TYPE.BUSINESS_UNIT) \n");
        sql.append(" LEFT JOIN GT_MEMO_TEXT \n");
        sql.append(" ON (GT_CAL_RECORD.CAL_RECORD_MTSN = GT_MEMO_TEXT.MTSN \n");
        sql.append(" AND GT_CAL_RECORD.BUSINESS_UNIT = GT_MEMO_TEXT.BUSINESS_UNIT) \n");
        sql.append(" WHERE (GT_CAL_RECORD.GTSN IS NOT NULL) \n");
        sql.append(" AND  (GT_CAL_RECORD.GTSN = :gtsn) \n");
        sql.append(" AND  (GT_CAL_RECORD.BUSINESS_UNIT IN (:businessUnitList)) \n");        
        
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("businessUnitList", businuessUnitList);
        query.setParameter("gtsn", req.getGtsn());

        Object[] queryResponse = (Object[]) query.uniqueResult();
        CertificationLetterDTO response = null;
        if (!isNull(queryResponse)) {
            response = new CertificationLetterDTO(queryResponse);
        }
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

    public List<PmScheduleObjDTO> pmScheduleObj(GtPmScheduleDTO req, List<String> businuessUnitList, String stockRoom, String groupByToolType, String groupByStockRoom,
                                                List<String> childParentBuList){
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
        sql.append(" GT_STATUS.PREVENT_TOOLS_FROM_REPORT, GT_MASTER.LOCATION_CMNTS FROM  GT_MASTER LEFT \n");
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
        sql.append(" (:childParentBuList))  WHERE GT_MASTER.r_status = 'A'  \n");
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
        sql.append(" , GT_STATUS.GT_STATUS_CODE, GT_STATUS.PREVENT_TOOLS_FROM_REPORT, \n");
        sql.append(" GT_MASTER.LOCATION_CMNTS \n");
        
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
        query.setParameterList("childParentBuList", childParentBuList);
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
        Date currentDbDate = dateUtils.getCurrentUTCDate();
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
                sql.append(" AND  (GT_TOOL_USE.WORK_CENTER LIKE '" + req.getWorkCenter() + "') \n");
            } else {
                sql.append(" AND  (GT_TOOL_USE.WORK_CENTER = '" + req.getWorkCenter() + "') \n");
            }
            
        }
        if(req.getUseToolFilter()){
            sql.append(" AND (PREVENT_TOOLS_FROM_REPORT IS NULL OR  PREVENT_TOOLS_FROM_REPORT = '' OR PREVENT_TOOLS_FROM_REPORT = 'F') \n");
        }
        if("P".equals(req.getReportSelection())) {
            String date = new SimpleDateFormat("MM/dd/yyyy").format(currentDbDate);
            if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
                date = new SimpleDateFormat("dd/MMM/yyyy").format(currentDbDate);
            }
            sql.append(" AND GT_MASTER.CAL_DUE_DATE < '" + date + "' \n");
        }
        if(("E").equals(req.getReportOption())) {
            sql.append(" AND GT_MASTER.CAL_INT_OR_EXT = 'E' \n");
        } else if("I".equals(req.getReportOption())) {
            sql.append(" AND GT_MASTER.CAL_INT_OR_EXT = 'I' \n");
        }
        return sql;
    }
    
    public static String getSQLQueryForGtRRAnalysis() {
        // This is only used for demonstration purposes
        return new StringBuilder().append("SELECT * FROM GT_RR_HEADER\n")
                .append("where GTRRSN = :gtrrsn \n")
                .append("and business_unit = :businessUnit\n")
                .append("order by GTRRSN").toString();
    }
    
    public static String getSQLQueryForGtMasterReport() {
        
        StringBuilder sql = new StringBuilder(4096);
        
        sql.append("SELECT GT_MASTER.*, \n");   // We shouldn't be doing this, but this does not appear to be used anywhere except to provide visible SQL to the user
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
        sql.append("       AND ( G_ITEM_MASTER.BUSINESS_UNIT IN (:buList )) \n");
        sql.append("LEFT JOIN G_LOCATION_CODES G_LOCATION_CODES ON \n");
        sql.append("               ( GT_MASTER.LOCATION_CODE = G_LOCATION_CODES.LOCATE_CODE )\n");
        sql.append("       AND ( G_LOCATION_CODES.BUSINESS_UNIT IN (:buList )) \n");
        sql.append("LEFT JOIN GT_LOCATION GT_LOCATION ON \n");
        sql.append("               ( GT_MASTER.LOCATION = GT_LOCATION.LOCATION ) \n");
        sql.append("       AND ( GT_MASTER.STOCK_ROOM = GT_LOCATION.STOCK_ROOM ) \n");
        sql.append("       AND ( GT_MASTER.GTYPE = GT_LOCATION.GTYPE ) \n");
        sql.append("       AND ( GT_LOCATION.BUSINESS_UNIT IN (:buList )) \n");
        sql.append("WHERE 1 = 1 \n");
        sql.append("       AND ( GT_MASTER.GTYPE = :gType ) \n");
        sql.append("       AND ( GT_MASTER.STOCK_ROOM = :stockRoom ) \n");
        sql.append("       AND ( GT_MASTER.BUSINESS_UNIT = :businessUnit ) \n");
        sql.append("       AND GT_MASTER.R_STATUS = 'A' \n");
        sql.append("       AND EXISTS ( \n");
        sql.append("              SELECT AC.*\n");
        sql.append("              FROM AC_GT_ACCESS AC \n");
        sql.append("              WHERE AC.BUSINESS_UNIT = :businessUnit \n");
        sql.append("                  AND AC.GTYPE = GT_MASTER.GTYPE \n");
        sql.append("                  AND AC.STOCK_ROOM = GT_MASTER.STOCK_ROOM \n");
        sql.append("                  AND AC.SECURITY_GROUP IN ( :securityGroupList )) \n");
        sql.append("ORDER BY GT_MASTER.TOOL_NUM ASC \n");
        
        return sql.toString(); //QARBON -->GT_MASTER
    }
    
    public static String getSqlQueryStringForAllGtProcessListReport(){
        StringBuilder sql = new StringBuilder(2048);
        sql.append("Query\n");
        sql.append("SELECT gt_master.*, "); // We shouldn't be doing this, but this does not appear to be used anywhere except to provide visible SQL to the user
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
        return sql.toString(); //QARBON -->gt_master
    }

    public List<GtInactiveToolsResponseDTO> getGtInactiveToolsList(GtInactiveToolsRequestDTO req) {
        String buTimeZoneInfo = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());
        String sql = getGtInactiveToolsQueryString(req);
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", req.getBusinessUnit());
        
        if(!isNullorEmpty(req.getStockRoom())){
            query.setParameter("stockRoom", req.getStockRoom());
        }
        
        if(!isNullorEmpty(req.getGtype())){
            query.setParameter("gType", req.getGtype());
        }
        
        if(!isNullorEmpty(req.getActiveStatus())){
            query.setParameter("rStatus", req.getActiveStatus());
        }
        
        if(req.getDateCreatedFrom() != null){
            query.setParameter("fromDate", req.getDateCreatedFrom());
        }
        
        if (req.getDateCreatedTo() != null) {
            query.setParameter("toDate", dateUtils.addDay(req.getDateCreatedTo(), 1));
        }
        
        List<Object[]> queryResponse = query.list();
        
        List<GtMaster> masterList = new ArrayList<>();
        for (Object item[] : queryResponse) {
            GtMaster gtMaster = new GtMaster();
            gtMaster.setToolNum((String) item[0]);
            gtMaster.setStockRoom((String) item[1]);
            gtMaster.setGtype((String) item[2]);
            gtMaster.setLastActivityDate(dateUtils.convertToBuTimeZone((Date) item[3], buTimeZoneInfo));
            gtMaster.setRStatus((String) item[4]);
            gtMaster.setBusinessUnit((String) item[5]);
            gtMaster.setLocation((String) item[6]);
            gtMaster.setToolNumDesc((String) item[7]);
            gtMaster.setPartNumber((String) item[8]);
            gtMaster.setGtStatusCode((String) item[9]);
            masterList.add(gtMaster);
        }
        
        List<GtInactiveToolsResponseDTO> response = new ArrayList<>();
        
        if(masterList.size() > 0){
            response = masterList.stream()
                    .collect(Collectors.groupingBy(GtMaster::getGtype,
                             Collectors.groupingBy(GtMaster::getStockRoom, 
                             Collectors.groupingBy(GtMaster::getGtStatusCode))))
                    .entrySet().stream().flatMap(e1 -> e1.getValue()
                        .entrySet()
                        .stream()
                        .flatMap(e2 -> e2.getValue()
                            .entrySet()
                            .stream()
                            .map(e3 -> new GtInactiveToolsResponseDTO(e1.getKey(),e2.getKey(), e3.getKey(), e3.getValue()))))
                    .collect(Collectors.toList());
        } else{
            GtInactiveToolsResponseDTO gtInactiveToolsResponseDTO = new GtInactiveToolsResponseDTO("", "", "", masterList);
            response.add(gtInactiveToolsResponseDTO);
        }
                
        return response;
    }
    
    public String getGtInactiveToolsQueryString(GtInactiveToolsRequestDTO req) {
        StringBuilder sql = new StringBuilder();
        
        sql.append(" SELECT TOOL_NUM, STOCK_ROOM, GTYPE, LAST_ACTIVITY_DATE, R_STATUS, BUSINESS_UNIT, ");
        sql.append(" LOCATION, TOOL_NUM_DESC, PART_NUMBER, GT_STATUS_CODE  FROM GT_MASTER ");
        sql.append(" WHERE GT_STATUS_CODE = 'I' ");
        sql.append(" AND BUSINESS_UNIT = :businessUnit ");
        if (req.getDateCreatedFrom() != null) {
            sql.append(" AND STATUS_CODE_DATE >= :fromDate ");
        }
        
        if (req.getDateCreatedTo() != null) {
                sql.append(" AND STATUS_CODE_DATE < :toDate ");
            }
        
        if (!isNullorEmpty(req.getGtype())) {
            if(req.getStockRoom().contains("%")){
                sql.append(" AND GTYPE LIKE :gType \n");
            } else {
                sql.append(" AND GTYPE = :gType \n");
            }
        }
        
        if (!isNullorEmpty(req.getStockRoom())) {
            if(req.getStockRoom().contains("%")){
                sql.append(" AND STOCK_ROOM LIKE :stockRoom \n");
            } else {
                sql.append(" AND STOCK_ROOM = :stockRoom \n");
            }
        }
        
        if (!isNullorEmpty(req.getActiveStatus())) {
            sql.append(" AND R_STATUS = :rStatus ");
        }
        
        sql.append("  ORDER BY GTYPE, STOCK_ROOM, GT_STATUS_CODE, TOOL_NUM ");
        
        return sql.toString();
    }
    
    public List<GtOverdueAssetsEmployeeTransactionReportPrintDTO> getOverDueAssetsForEmployeeTransaction(GtOverdueAssetsReportRequestDTO request, Map parameters, List<String> businessUnitList) throws SQLException{
        List<GtOverdueAssetsEmployeeTransactionReportPrintDTO> gtOverdueAssetList = new ArrayList<>();
        String gtOverdueAssetsSQL = getGtOverdueAssetsEmployeeTransactionSQL(request);
        NativeQuery gtOverdueAssetsQuery = getGtOverDueAssetEmployeeTransactionQuery(request, gtOverdueAssetsSQL, businessUnitList, parameters);
        gtOverdueAssetList = getGtOverdueAssetCollectionForEmployeeTransaction(gtOverdueAssetsQuery);
        return gtOverdueAssetList;
    }
    
    String getGtOverdueAssetsEmployeeTransactionSQL(GtOverdueAssetsReportRequestDTO request){
        StringBuilder query = new StringBuilder(1024);
        
        query.append("SELECT GT_TOOL_USE.TOOL_NUM, GT_TOOL_USE.GTYPE, GT_TOOL_USE.OUT_EMPLOYEE,\n");
        query.append(" GT_TOOL_USE.ISSUED_TO_LOCATION, GT_TOOL_USE.BUSINESS_UNIT, GT_TOOL_USE.OUT_DATE, GT_TOOL_USE.DUE_DATE, \n");
        query.append(" GT_TOOL_USE.WORK_ORDER, GT_TOOL_USE.OUT_LOCATION, GT_TOOL_USE.OUT_STOCK_ROOM,\n");
        query.append(" GT_MASTER.TOOL_NUM_DESC, AC_IDS.FIRSTNAME, AC_IDS.LASTNAME");
        
        query.append(" FROM GT_TOOL_USE LEFT JOIN GT_MASTER ON\n");
        query.append(" (GT_TOOL_USE.TOOL_NUM = GT_MASTER.TOOL_NUM)\n");
        query.append(" AND (GT_TOOL_USE.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT) \n");
        query.append(", AC_IDS");
        
        query.append(" WHERE (GT_TOOL_USE.GTYPE = GT_MASTER.GTYPE)\n");
        query.append(" AND (GT_TOOL_USE.OUT_EMPLOYEE = AC_IDS.LOGINID)\n");
        query.append(" AND (GT_MASTER.R_STATUS = 'A')");
        
        if(!isNullorEmpty(request.getStockRoom())){
            query.append(" AND (GT_TOOL_USE.OUT_STOCK_ROOM = :stockRoom)");
        }
        
        if(!isNullorEmpty(request.getEmployee())){
            query.append(" AND (GT_TOOL_USE.OUT_EMPLOYEE = :employee)");
        }
        
        if(!isNullorEmpty(request.getAssetType())){
            query.append(" AND (GT_TOOL_USE.GTYPE = :assetType)");
        }
        
        query.append(" AND (GT_TOOL_USE.BUSINESS_UNIT = :businessUnit )");
        
        if(!isNullorEmpty(request.getStockRoomLocation())){
            query.append(" AND (GT_TOOL_USE.OUT_LOCATION = :stockRoomLocation)");
        }
        
        if(!isNullorEmpty(request.getLocationCode())){
            query.append(" AND (GT_TOOL_USE.ISSUED_TO_LOCATION = :locCode)");
        }
        
        if(request.getDateCreatedFrom() != null){
            query.append(" AND ((GT_TOOL_USE.DUE_DATE >= :creationDateFrom) AND ");
            if(request.getDateCreatedTo() != null){
                query.append("(GT_TOOL_USE.DUE_DATE <= :creationDateTo)) ");
            }
            else{
                query.append("(GT_TOOL_USE.DUE_DATE <= :currentDate)) ");
            }
        }
         
        query.append(" AND GT_TOOL_USE.DUE_DATE < :currentDate");
        query.append(" AND  (GT_TOOL_USE.TOOL_NUM_STATUS = 'O')");
        query.append(" ORDER BY GT_TOOL_USE.GTYPE, GT_TOOL_USE.OUT_STOCK_ROOM, ");
        query.append(" GT_TOOL_USE.OUT_EMPLOYEE, GT_TOOL_USE.TOOL_NUM");
        
        return query.toString();
    }
    
    public NativeQuery getGtOverDueAssetEmployeeTransactionQuery(GtOverdueAssetsReportRequestDTO request, String sql, List<String> businessUnitList, Map parameters) throws SQLException{
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        
        if(!isNullorEmpty(request.getStockRoom())){
            query.setParameter("stockRoom", request.getStockRoom());
        }
        
        if(!isNullorEmpty(request.getEmployee())){
            query.setParameter("employee", request.getEmployee());
        }
        
        if(!isNullorEmpty(request.getAssetType())){
            query.setParameter("assetType", request.getAssetType());
        }
        
        query.setParameter("businessUnit", request.getBusinessUnit());
        
        
        if(!isNullorEmpty(request.getStockRoomLocation())){
            query.setParameter("stockRoomLocation", request.getStockRoomLocation());
        }
        
        if(!isNullorEmpty(request.getLocationCode())){
            query.setParameter("locCode", request.getLocationCode());
        }
        
        Date currentDate = dateUtils.getCurrentUTCDate();
        if(request.getDateCreatedFrom() != null){
            query.setParameter("creationDateFrom", request.getDateCreatedFrom());
            if(request.getDateCreatedTo() != null){
                query.setParameter("creationDateTo", request.getDateCreatedTo());
            }
        }
        query.setParameter("currentDate", currentDate);
        if(request.isShowSqlQuery()){
            parameters.put("sqlString", sql);
        }
        
        return query;
    }
    
    public List<GtOverdueAssetsEmployeeTransactionReportPrintDTO> getGtOverdueAssetCollectionForEmployeeTransaction(NativeQuery query){
        List<GtOverdueAssetsEmployeeTransactionReportPrintDTO> gtOverdueAssetList = new ArrayList<>();
        List<Object[]> queryResult = query.list();
        String currentEmployeeLoginId = "", 
               currentEmployeefName = "", 
               currentEmployeelName = "", 
               currentStockRoom = "", 
               currentAssetType = "";
        
        for(Object[] result: queryResult){
            GtOverdueAssetsEmployeeTransactionReportPrintDTO newRecord = new GtOverdueAssetsEmployeeTransactionReportPrintDTO();
            newRecord.setToolNum((String) result[0]);
            newRecord.setAssetType((String) result[1]);
            newRecord.setLoginId((String) result[2]);
            newRecord.setLocCode((String) result[3]);
            newRecord.setDateTaken((Date) result[5]);
            newRecord.setDateDue((Date) result[6]);
            newRecord.setWorkOrder((String) result[7]);
            newRecord.setStockRoom((String) result[9]);
            newRecord.setToolDesc((String) result[10]);
            newRecord.setFirstName((String) result[11]);
            newRecord.setLastName((String) result[12]);
            
            if(isNullorEmpty(currentStockRoom) || isNullorEmpty(currentAssetType)){
                currentAssetType = (String) result[1];
                currentStockRoom = (String) result[9];
                newRecord.setIsNewAssetOrStock(Boolean.TRUE);
            }else{
                if(!currentAssetType.equals((String) result[1]) || !currentStockRoom.equals((String) result[9])){
                    currentAssetType = (String) result[1];
                    currentStockRoom = (String) result[9];
                    newRecord.setIsNewAssetOrStock(Boolean.TRUE);
                }
                else{
                    newRecord.setIsNewAssetOrStock(Boolean.FALSE);
                }
            }
            
            if(isNullorEmpty(currentEmployeeLoginId)){
                currentEmployeeLoginId = (String) result[2];
                currentEmployeefName = (String) result[11];
                currentEmployeelName = (String) result[12];
                newRecord.setIsNewEmployee(Boolean.TRUE);
            }
            else {
                if (!currentEmployeeLoginId.equals((String) result[2])
                        || currentEmployeefName.equals((String) result[11])
                        || currentEmployeelName.equals((String) result[12])
                        || newRecord.isIsNewAssetOrStock()) {
                    currentEmployeeLoginId = (String) result[2];
                    currentEmployeefName = (String) result[11];
                    currentEmployeelName = (String) result[12];
                    newRecord.setIsNewEmployee(Boolean.TRUE);
                } else {
                    newRecord.setIsNewEmployee(Boolean.FALSE);
                }
            }
            gtOverdueAssetList.add(newRecord);
        }
        if(gtOverdueAssetList.size() <= 0){
            GtOverdueAssetsEmployeeTransactionReportPrintDTO newRecord = new GtOverdueAssetsEmployeeTransactionReportPrintDTO();
            newRecord.setIsNewAssetOrStock(true);
            newRecord.setIsNewEmployee(true);
            gtOverdueAssetList.add(newRecord);
        }
        
        return gtOverdueAssetList;
    }
    
    public List<GtOverdueAssetsSupplierTransactionReportPrintDTO> getOverDueAssetsForSupplierTransaction(GtOverdueAssetsReportRequestDTO request, Map parameters, List<String> businessUnitList) throws SQLException{
        List<GtOverdueAssetsSupplierTransactionReportPrintDTO> gtOverdueAssetList = new ArrayList<>();
        String gtOverdueAssetsSQL = getGtOverdueAssetsSupplierTransactionSQL(request);
        NativeQuery gtOverdueAssetsQuery = getGtOverDueAssetSupplierTransactionQuery(request, gtOverdueAssetsSQL, businessUnitList, parameters);
        gtOverdueAssetList = getGtOverdueAssetCollectionForSupplierTransaction(gtOverdueAssetsQuery);
        return gtOverdueAssetList;
    }
    
    public String getGtOverdueAssetsSupplierTransactionSQL(GtOverdueAssetsReportRequestDTO request){
        StringBuilder query = new StringBuilder(1024);
        
        query.append("SELECT GT_VEND_USE.TOOL_NUM, GT_VEND_USE.GTYPE, GT_VEND_USE.V_NUMBER, GT_VEND_USE.BUSINESS_UNIT, \n");
        query.append(" GT_VEND_USE.OUT_EMPLOYEE, GT_VEND_USE.OUT_DATE, GT_VEND_USE.OUT_LOCATION, GT_VEND_USE.OUT_STOCK_ROOM, \n");
        query.append(" GT_VEND_USE.DUE_DATE, GT_MASTER.TOOL_NUM_DESC, G_VENDOR.V_NAME");
        
        query.append(" FROM GT_VEND_USE LEFT JOIN GT_MASTER ON\n");
        query.append(" (GT_VEND_USE.TOOL_NUM = GT_MASTER.TOOL_NUM)\n");
        query.append(" AND (GT_VEND_USE.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT)\n");
        query.append(" LEFT JOIN G_VENDOR ON\n");
        query.append(" (GT_VEND_USE.V_NUMBER = G_VENDOR.V_NUMBER)\n");
        query.append(" AND (G_VENDOR.BUSINESS_UNIT IN (:businessUnits))");
        
        query.append(" WHERE (GT_VEND_USE.GTYPE = GT_MASTER.GTYPE)\n");
        query.append(" AND (GT_VEND_USE.V_NUMBER = G_VENDOR.V_NUMBER)\n");
        query.append(" AND (GT_MASTER.R_STATUS = 'A')\n" );
        query.append(" AND (GT_VEND_USE.GTYPE = GT_MASTER.GTYPE)");
        
        if(!isNullorEmpty(request.getStockRoom())){
            query.append(" AND (GT_VEND_USE.OUT_STOCK_ROOM = :stockRoom)");
        }
        
        if(!isNullorEmpty(request.getSupplier())){
            query.append(" AND (GT_VEND_USE.V_NUMBER = :supplier)");
        }
        
        if(!isNullorEmpty(request.getAssetType())){
            query.append(" AND (GT_VEND_USE.GTYPE = :assetType)");
        }
        
        query.append(" AND (GT_VEND_USE.BUSINESS_UNIT = :businessUnit )");
        
        if(!isNullorEmpty(request.getStockRoomLocation())){
            query.append(" AND (GT_VEND_USE.OUT_LOCATION = :stockRoomLocation)");
        }
        
        if(request.getDateCreatedFrom() != null){
            query.append(" AND ((GT_VEND_USE.DUE_DATE >= :creationDateFrom) AND ");
            if(request.getDateCreatedTo() != null){
                query.append("(GT_VEND_USE.DUE_DATE <= :creationDateTo)) ");
            }
            else{
                query.append("(GT_VEND_USE.DUE_DATE <= :currentDate)) ");
            }
        }
         
        query.append(" AND GT_VEND_USE.DUE_DATE < :currentDate");
        query.append(" AND  (GT_VEND_USE.TOOL_NUM_STATUS = 'O')");
        query.append(" ORDER BY GT_VEND_USE.GTYPE, GT_VEND_USE.OUT_STOCK_ROOM, ");
        query.append(" GT_VEND_USE.V_NUMBER");
        
        return query.toString();
    }
    
    public NativeQuery getGtOverDueAssetSupplierTransactionQuery(GtOverdueAssetsReportRequestDTO request, String sql, List<String> businessUnitList, Map parameters) throws SQLException{
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        
        if(!isNullorEmpty(request.getStockRoom())){
            query.setParameter("stockRoom", request.getStockRoom());
        }
        
        if(!isNullorEmpty(request.getSupplier())){
            query.setParameter("supplier", request.getSupplier());
        }
        
        if(!isNullorEmpty(request.getAssetType())){
            query.setParameter("assetType", request.getAssetType());
        }
        
        query.setParameterList("businessUnits", businessUnitList);
        query.setParameter("businessUnit", request.getBusinessUnit());
        
        if(!isNullorEmpty(request.getStockRoomLocation())){
            query.setParameter("stockRoomLocation", request.getStockRoomLocation());
        }
        
        Date currentDate = dateUtils.getCurrentUTCDate();
        if(request.getDateCreatedFrom() != null){
            query.setParameter("creationDateFrom", request.getDateCreatedFrom());
            sql = sql.replace(":creationDateFrom", "'" + request.getDateCreatedFrom() + "'");
            if(request.getDateCreatedTo() != null){
                query.setParameter("creationDateTo", request.getDateCreatedTo());
                sql = sql.replace(":creationDateTo", "'" + request.getDateCreatedTo() + "'");
            }
        }
        query.setParameter("currentDate", currentDate);
        if(request.isShowSqlQuery()){
            parameters.put("sqlString", sql);
        }
        
        return query;
    }
    
    public List<GtOverdueAssetsSupplierTransactionReportPrintDTO> getGtOverdueAssetCollectionForSupplierTransaction(NativeQuery query){
        List<GtOverdueAssetsSupplierTransactionReportPrintDTO> gtOverdueAssetList = new ArrayList<>();
        List<Object[]> queryResult = query.list();
        String currentVNumber = "", 
               currentVName = "", 
               currentStockRoom = "", 
               currentAssetType = "";
        
        for(Object[] result: queryResult){
            GtOverdueAssetsSupplierTransactionReportPrintDTO newRecord = new GtOverdueAssetsSupplierTransactionReportPrintDTO();
            newRecord.setToolNum((String) result[0]);
            newRecord.setAssetType((String) result[1]);
            newRecord.setvNumber((String) result[2]);
            newRecord.setEmployee((String) result[4]);
            newRecord.setDateTaken((Date) result[5]);
            newRecord.setStockRoomLoc((String) result[6]);
            newRecord.setStockRoom((String) result[7]);
            newRecord.setDateDue((Date) result[8]);
            newRecord.setToolDesc((String) result[9]);
            newRecord.setvName((String) result[10]);
            
            if(isNullorEmpty(currentStockRoom) || isNullorEmpty(currentAssetType)){
                currentAssetType = (String) result[1];
                currentStockRoom = (String) result[7];
                newRecord.setIsNewAssetOrStock(Boolean.TRUE);
            }else{
                if(!currentAssetType.equals((String) result[1]) || !currentStockRoom.equals((String) result[9])){
                    currentAssetType = (String) result[1];
                    currentStockRoom = (String) result[7];
                    newRecord.setIsNewAssetOrStock(Boolean.TRUE);
                }
                else{
                    newRecord.setIsNewAssetOrStock(Boolean.FALSE);
                }
            }
            
            if(isNullorEmpty(currentVNumber)){
                currentVNumber = (String) result[2];
                currentVName = (String) result[10];
                newRecord.setIsNewSupplier(Boolean.TRUE);
            }
            else {
                if (!currentVNumber.equals((String) result[2])
                        || currentVName.equals((String) result[10])
                        || newRecord.isIsNewAssetOrStock()) {
                    currentVNumber = (String) result[2];
                    currentVName = (String) result[10];
                    newRecord.setIsNewSupplier(Boolean.TRUE);
                } else {
                    newRecord.setIsNewSupplier(Boolean.FALSE);
                }
            }
            gtOverdueAssetList.add(newRecord);
        }
        if(gtOverdueAssetList.size() <= 0){
            GtOverdueAssetsSupplierTransactionReportPrintDTO newRecord = new GtOverdueAssetsSupplierTransactionReportPrintDTO();
            newRecord.setIsNewAssetOrStock(true);
            newRecord.setIsNewSupplier(true);
            gtOverdueAssetList.add(newRecord);
        }
        
        return gtOverdueAssetList;
    }

 public List<GtCalibrationHistorySubReportDTO> getCalibrationHistoryReportData(GtCalibrationHistoryRequestDTO req) {
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());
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
                        formatter.format(dateUtils.convertToBuTimeZone((Date) result[5], buTimeZoneId))
                        : "");
                subgroupDTO.setDateCompleted(result[8] != null ? 
                        formatter.format(dateUtils.convertToBuTimeZone((Date) result[8], buTimeZoneId))
                        : "");
                subgroupDTO.setStartEmp((String) result[6]);
                subgroupDTO.setFinishEmp((String) result[12]);
                subgroupDTO.setCertNum((String) result[13]);
                String status = (String) result[16];
                if("P".equals(status)) {
                    subgroupDTO.setStatus("PASS");
                } else if("F".equals(status)) {
                    subgroupDTO.setStatus("FAIL");
                }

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
        sb.append(" (SELECT MAX(cal.COMPLETE_DATE) FROM GT_CAL_RECORD cal \n" +
                "    WHERE cal.TOOL_NUM = GT_MASTER.TOOL_NUM AND cal.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT AND cal.COMPLETE_DATE < GT_CAL_RECORD.START_DATE) AS lastCalibrated ,");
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
    
    public StringBuilder getReprintReceiptsByTransferSql(String toolNum, String loginId, String gType, String toolNumStatus, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT GT_TRANS_USE.TOOL_NUM, GT_TRANS_USE.OUT_EMPLOYEE, GT_TRANS_USE.OUT_DATE, GT_TRANS_USE.OUT_LOCATION, \n");
        sql.append(" GT_TRANS_USE.BUSINESS_UNIT, GT_TRANS_USE.OUT_STOCK_ROOM, GT_TRANS_USE.IN_STOCK_ROOM, GT_TRANS_USE.TRANS_USE_OUT_MTSN, \n");
        sql.append(" AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, GT_MASTER.TOOL_NUM_DESC, AC_IDS_BUM.WORK_SHIFT, GT_TRANS_USE.TOOL_USE_GROUP, \n");
        sql.append(" GT_MASTER.CAL_DUE_DATE, GT_MASTER.PART_NUMBER, GT_MASTER.PART_REVISION, GT_MASTER.TRANS_OUT_DISPLAY_MESSAGE \n");
        sql.append(" FROM GT_TRANS_USE LEFT JOIN AC_IDS ON ( GT_TRANS_USE.OUT_EMPLOYEE = AC_IDS.LOGINID ) \n");
        sql.append(" LEFT JOIN AC_IDS_BUM ON ( GT_TRANS_USE.OUT_EMPLOYEE = AC_IDS_BUM.LOGINID ) \n");
        sql.append(" AND ( GT_TRANS_USE.BUSINESS_UNIT = AC_IDS_BUM.BUSINESS_UNIT ), GT_MASTER \n");
        sql.append(" WHERE GT_TRANS_USE.TOOL_NUM_STATUS <> 'I' \n");
        if (!isNullorEmpty(toolNum)) {
            sql.append(" AND ( GT_TRANS_USE.TOOL_USE_GROUP IN ( \n");
            sql.append(" SELECT TOOL_USE_GROUP FROM GT_TRANS_USE \n"); 
            sql.append(" WHERE TOOL_NUM = :toolNum AND TOOL_NUM_STATUS = :toolNumStatus )) \n");
        } else {
            sql.append(" AND ( GT_TRANS_USE.TOOL_USE_GROUP > 0 ) \n");
        }
        sql.append(" AND ( GT_TRANS_USE.TOOL_NUM = GT_MASTER.TOOL_NUM ) \n");
        sql.append(" AND ( GT_TRANS_USE.GTYPE = GT_MASTER.GTYPE ) \n");
        if (!isNullorEmpty(loginId)) {
            sql.append(" AND ( GT_TRANS_USE.OUT_EMPLOYEE = :loginId ) \n");
        }   
        if (!isNullorEmpty(gType)) {
            sql.append(" AND ( GT_TRANS_USE.GTYPE = :gtype ) \n");
        }
        if (!isNullorEmpty(businessUnit)) {
            sql.append(" AND ( GT_TRANS_USE.BUSINESS_UNIT = :businessUnit ) \n");
        }
        sql.append(" AND ( GT_TRANS_USE.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT ) \n");
        sql.append(" ORDER BY GT_TRANS_USE.TOOL_USE_GROUP ASC,  GT_TRANS_USE.GTYPE ASC, GT_TRANS_USE.OUT_EMPLOYEE ASC \n");
        return sql;
    }
    
    public List<GtReprintReceiptsByTransferDTO> getReprintReceiptsByTransfer(String toolNum, String loginId, String gType, String toolNumStatus, String businessUnit) {
        StringBuilder sql = getReprintReceiptsByTransferSql(toolNum, loginId, gType, toolNumStatus, businessUnit);
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if (!isNullorEmpty(businessUnit)) {
            query.setParameter("businessUnit", businessUnit);
        }
        if (!isNullorEmpty(toolNum)) {
            query.setParameter("toolNum", toolNum);
            query.setParameter("toolNumStatus", toolNumStatus);
        }
        if (!isNullorEmpty(loginId)) {
            query.setParameter("loginId", loginId);
        }
        if (!isNullorEmpty(gType)) {
            query.setParameter("gtype", gType);
        }
        List<Object[]> queryResponse = query.list();
        List<GtReprintReceiptsByTransferDTO> response = new ArrayList<>();
        for (Object item[] : queryResponse) {
            GtReprintReceiptsByTransferDTO tmp = new GtReprintReceiptsByTransferDTO(item);
            response.add(tmp);
        }
        return response;
    }
    
    public StringBuilder getReprintReceiptsByEmployeeSql(String toolNum, String loginId, String gType, String toolNumStatus, String businessUnit) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT GT_TOOL_USE.TOOL_NUM, GT_TOOL_USE.OUT_EMPLOYEE, GT_TOOL_USE.BUSINESS_UNIT, GT_TOOL_USE.OUT_DATE, \n");
        sql.append(" GT_TOOL_USE.DUE_DATE, GT_TOOL_USE.TOOL_USE_OUT_MTSN, GT_TOOL_USE.PARENT_TOOL_NUM, GT_TOOL_USE.WORK_ORDER, \n");
        sql.append(" GT_TOOL_USE.OUT_LOCATION, GT_TOOL_USE.PROJECT, GT_TOOL_USE.DEPT_NUM, GT_TOOL_USE.ISSUED_TO_LOCATION, GT_TOOL_USE.TOOL_USE_GROUP, \n");
        sql.append(" AC_IDS.FIRSTNAME, AC_IDS.LASTNAME, AC_IDS_BUM.WORK_SHIFT, GT_MASTER.TOOL_NUM_DESC, GT_MASTER.CAL_DUE_DATE, GT_MASTER.PART_NUMBER, \n");
        sql.append(" GT_MASTER.PART_REVISION, GT_MASTER.USE_AS_TST_STATION, GT_MASTER.TRANS_OUT_DISPLAY_MESSAGE \n");
        sql.append(" FROM GT_TOOL_USE LEFT JOIN AC_IDS ON ( GT_TOOL_USE.OUT_EMPLOYEE = AC_IDS.LOGINID ) \n");
        sql.append(" LEFT JOIN AC_IDS_BUM ON ( GT_TOOL_USE.OUT_EMPLOYEE = AC_IDS_BUM.LOGINID ) AND ( GT_TOOL_USE.BUSINESS_UNIT = AC_IDS_BUM.BUSINESS_UNIT ), \n");
        sql.append(" GT_MASTER WHERE GT_TOOL_USE.TOOL_NUM_STATUS <> 'I' \n");
        if (!isNullorEmpty(toolNum)) {
            sql.append(" AND ( GT_TOOL_USE.TOOL_USE_GROUP IN ( \n");
            sql.append(" SELECT TOOL_USE_GROUP FROM GT_TOOL_USE \n");
            sql.append(" WHERE TOOL_NUM = :toolNum AND TOOL_NUM_STATUS = :toolNumStatus )) \n");
        } else {
            sql.append(" AND ( GT_TOOL_USE.TOOL_USE_GROUP > 0 ) \n");
        }
        sql.append(" AND ( GT_TOOL_USE.TOOL_NUM = GT_MASTER.TOOL_NUM ) \n");
        sql.append(" AND ( GT_TOOL_USE.GTYPE = GT_MASTER.GTYPE ) \n");
        if (!isNullorEmpty(loginId)) {
            sql.append(" AND ( GT_TOOL_USE.OUT_EMPLOYEE = :loginId ) \n");
        }
        if (!isNullorEmpty(gType)) {
            sql.append(" AND ( GT_TOOL_USE.GTYPE = :gtype) \n");
        }
        if (!isNullorEmpty(businessUnit)) {
            sql.append(" AND ( GT_TOOL_USE.BUSINESS_UNIT = :businessUnit ) \n");
        }
        sql.append(" AND ( GT_TOOL_USE.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT ) \n");
        sql.append(" ORDER BY GT_TOOL_USE.TOOL_USE_GROUP ASC, GT_TOOL_USE.GTYPE ASC, \n");
        sql.append(" GT_TOOL_USE.OUT_EMPLOYEE, GT_TOOL_USE.PARENT_TOOL_NUM, GT_TOOL_USE.TOOL_NUM ASC \n");
        return sql;
    }
    
    public List<GtReprintReceiptsByEmployeeDTO> getReprintReceiptsByEmployee(String toolNum, String loginId, String gType, String toolNumStatus, String businessUnit) {
        StringBuilder sql = getReprintReceiptsByEmployeeSql(toolNum, loginId, gType, toolNumStatus, businessUnit);
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if (!isNullorEmpty(businessUnit)) {
            query.setParameter("businessUnit", businessUnit);
        }
        if (!isNullorEmpty(toolNum)) {
            query.setParameter("toolNum", toolNum);
            query.setParameter("toolNumStatus", toolNumStatus);
        }
        if (!isNullorEmpty(loginId)) {
            query.setParameter("loginId", loginId);
        }
        if (!isNullorEmpty(gType)) {
            query.setParameter("gtype", gType);
        }
        List<Object[]> queryResponse = query.list();
        List<GtReprintReceiptsByEmployeeDTO> response = new ArrayList<>();
        for (Object item[] : queryResponse) {
            GtReprintReceiptsByEmployeeDTO tmp = new GtReprintReceiptsByEmployeeDTO(item);
            response.add(tmp);
        }
        return response;
    }
    
    public GtPmHistoryGroupByDateResponseDTO getGtPmHistoryWithDateGroupByList(GtPmHistoryReportRequestDTO request, Map parameters) throws SQLException{
        GtPmHistoryGroupByDateResponseDTO response = null;
        String querySQL = getGtPmHistorySQL(request, getPmHistoryGroupBy(request.getGroupBy()));
        if(request.isShowSqlQuery()){
            parameters.put("sqlString", "Query:\n" + querySQL);
        }
        NativeQuery query = getGtPmHistoryQuery(request, querySQL);
        response = getGtPmHistoryWithDateGroupByList(query, request.getGroupBy());
        return response;
    }
    
    public GtPmHistoryNotGroupByDateResponseDTO getGtPmHistoryWithoutDateGroupByList(GtPmHistoryReportRequestDTO request, Map parameters) throws SQLException{
        GtPmHistoryNotGroupByDateResponseDTO response = null;
        String querySQL = getGtPmHistorySQL(request, getPmHistoryGroupBy(request.getGroupBy()));
        if(request.isShowSqlQuery()){
            parameters.put("sqlString", "Query:\n" + querySQL);
        }
        NativeQuery query = getGtPmHistoryQuery(request, querySQL);
        response = getGtPmHistoryNotWithDateGroupByList(query, request.getGroupBy());
        return response;
    }
    
    private String getGtPmHistorySQL(GtPmHistoryReportRequestDTO request, Map<String, String> groupMap){
        StringBuilder sql = new StringBuilder(2048);
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append(" SELECT count(*) COUNT, \n");
        } else {
            sql.append(" SELECT cast(count(*) as numeric(32,8)) COUNT, \n");
        }
        if(!ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
             sql.append("CONVERT(datetime,CONVERT(varchar,");
             sql.append(groupMap.get("groupField1"));
             sql.append(",101)) Group_Field, \n");
        } else{
             sql.append("TO_DATE(");
             sql.append(groupMap.get("groupField1"));
             sql.append(") Group_Field, \n");
        }
       
        sql.append(groupMap.get("groupField2"));
        sql.append(" Group_Field2, GT_MASTER.TOOL_NUM, GT_MASTER.TOOL_NUM_DESC, GT_MASTER.STOCK_ROOM, \n");
        sql.append(" GT_MASTER.LOCATION_CODE, GT_MASTER.LOCATION, GT_MASTER.GT_STATUS_CODE, GT_PREVENT_MAINTENANCE_HIST.PM_TYPE, \n");
        sql.append(" GT_CAL_RECORD.START_DATE, GT_CAL_RECORD.STARTED_BY, GT_MASTER.BUSINESS_UNIT, \n");
        sql.append(" GT_PREVENT_MAINTENANCE_HIST.COMPLETE_DATE , GT_PREVENT_MAINTENANCE_HIST.PM_DUE_DATE, \n");
        sql.append(" GT_PREVENT_MAINTENANCE_HIST.NEXT_PM_DATE, GT_PREVENT_MAINTENANCE_HIST.LAST_PM_DATE, \n");
        sql.append(" GT_CAL_RECORD.END_LOGINID, GT_CAL_RECORD.CERTIFICATE_NUM, GT_PREVENT_MAINTENANCE_HIST.INTERVAL_TYPE, \n");
        sql.append(" GT_PREVENT_MAINTENANCE_HIST.PM_FREQUENCY, GT_PREVENT_MAINTENANCE_HIST.PM_INTERVAL_FREQUENCY, \n");
        sql.append(" GT_CAL_RECORD.NCSN, GT_CAL_RECORD.CAL_PASS_FAIL, GT_TOOL_USE.WORK_CENTER, NONCONFORM.NCNUMBER \n");
        
        sql.append(" FROM GT_MASTER LEFT JOIN GT_CAL_RECORD ON \n");
        sql.append(" (GT_MASTER.TOOL_NUM = GT_CAL_RECORD.TOOL_NUM)  \n");
        sql.append(" AND (GT_MASTER.BUSINESS_UNIT = GT_CAL_RECORD.BUSINESS_UNIT) \n");
        
        sql.append(" LEFT JOIN GT_PREVENT_MAINTENANCE_HIST ON \n");
        sql.append(" (GT_CAL_RECORD.TOOL_NUM = GT_PREVENT_MAINTENANCE_HIST.TOOL_NUM) \n");
        sql.append(" AND (GT_CAL_RECORD.GTSN = GT_PREVENT_MAINTENANCE_HIST.GTSN) \n");
        
        sql.append(" LEFT JOIN GT_TOOL_USE ON \n");
        sql.append(" (GT_MASTER.TOOL_NUM = GT_TOOL_USE.TOOL_NUM)  \n");
        sql.append(" AND (GT_MASTER.BUSINESS_UNIT = GT_TOOL_USE.BUSINESS_UNIT)\n");
        sql.append(" AND (GT_MASTER.GTYPE = GT_TOOL_USE.GTYPE) \n");
        
        sql.append(" LEFT JOIN NONCONFORM ON ");
        sql.append(" ( GT_CAL_RECORD.NCSN = NONCONFORM.NCSN ) ");
        sql.append(" AND ( NONCONFORM.BUSINESS_UNIT = GT_CAL_RECORD.BUSINESS_UNIT ) \n");
        //add in conditions
        sql.append(" WHERE GT_MASTER.TOOL_NUM IS NOT NULL \n");
        sql.append(" AND GT_CAL_RECORD.CAL_TYPE = 'P' \n");
        sql.append(" AND (GT_MASTER.BUSINESS_UNIT = :businessUnit) \n");
        if(request.getMaintenanceDateFrom()!= null){
            sql.append(" AND ((GT_PREVENT_MAINTENANCE_HIST.COMPLETE_DATE >= :maintenanceDateFrom) \n");
            if(request.getMaintenanceDateTo()!= null){
                sql.append(" AND (GT_PREVENT_MAINTENANCE_HIST.COMPLETE_DATE < :maintenanceDateTo)) \n");
            }
            else{
                sql.append(" AND (GT_PREVENT_MAINTENANCE_HIST.COMPLETE_DATE < :currentDate)) \n");
            }
        }
        if(!isNullorEmpty(request.getAssetNumber())){
            sql.append(" AND  (GT_MASTER.TOOL_NUM = :assetNumber)");
        }
        if(!isNullorEmpty(request.getDescription())){
            sql.append(" AND  (GT_MASTER.TOOL_NUM_DESC = :description)");
        }
        if(!isNullorEmpty(request.getCategoryCode())){
            sql.append(" AND  (GT_MASTER.CATEGORY = :categoryCode)");
        }
        if(!isNullorEmpty(request.getAssetType())){
            sql.append(" AND (GT_MASTER.GTYPE = :gType) \n");
        }
        if(!isNullorEmpty(request.getStockRoom())){
            sql.append(" AND (GT_MASTER.STOCK_ROOM = :stockRoom) \n");
        }
        if(!isNullorEmpty(request.getStockRoomLocation())){
            sql.append(" AND  (GT_MASTER.LOCATION = :stockRoomLocation) ");
        }
        if(!isNullorEmpty(request.getLocationCode())){
            sql.append(" AND (GT_MASTER.LOCATION_CODE = :locationCode) ");
        }
        if(!isNullorEmpty(request.getAssetStatusCode())){
            sql.append(" AND (GT_MASTER.GT_STATUS_CODE = :assetStatusCode) ");
        }
        if(!isNullorEmpty(request.getWorkCenter())){
            sql.append(" AND (GT_TOOL_USE.WORK_CENTER = :workCenter) ");
        }
        if(request.getPmTypes().size() > 0){
            sql.append(" AND GT_PREVENT_MAINTENANCE_HIST.PM_TYPE in :pmTypes \n");
        }
        
        //GroupBy
        sql.append(" Group by GT_MASTER.TOOL_NUM, GT_MASTER.TOOL_NUM_DESC, GT_MASTER.STOCK_ROOM, GT_MASTER.LOCATION, \n");
        sql.append(" GT_MASTER.GT_STATUS_CODE, GT_PREVENT_MAINTENANCE_HIST.PM_TYPE, GT_CAL_RECORD.START_DATE, \n");
        sql.append(" GT_CAL_RECORD.STARTED_BY, GT_MASTER.LOCATION_CODE, GT_PREVENT_MAINTENANCE_HIST.INTERVAL_TYPE, \n");
        sql.append(" GT_PREVENT_MAINTENANCE_HIST.PM_FREQUENCY, GT_PREVENT_MAINTENANCE_HIST.PM_INTERVAL_FREQUENCY,  \n");
        sql.append(" GT_MASTER.BUSINESS_UNIT, GT_PREVENT_MAINTENANCE_HIST.COMPLETE_DATE, \n");
        sql.append(" GT_PREVENT_MAINTENANCE_HIST.PM_DUE_DATE, GT_PREVENT_MAINTENANCE_HIST.NEXT_PM_DATE, \n");
        sql.append(" GT_PREVENT_MAINTENANCE_HIST.LAST_PM_DATE, GT_CAL_RECORD.END_LOGINID, \n");
        sql.append(" GT_CAL_RECORD.CERTIFICATE_NUM, GT_CAL_RECORD.NCSN,GT_CAL_RECORD.CAL_PASS_FAIL, GT_TOOL_USE.WORK_CENTER, NONCONFORM.NCNUMBER \n");
        //Order
        sql.append(" ORDER BY GT_MASTER.TOOL_NUM, \n");
        sql.append(" GT_PREVENT_MAINTENANCE_HIST.LAST_PM_DATE, GT_PREVENT_MAINTENANCE_HIST.INTERVAL_TYPE ASC \n");  
        
        return sql.toString();
    }
    
    private Map<String,String> getPmHistoryGroupBy(String groupBy){
        Map<String,String> map = new HashMap<>();
        switch(groupBy){
            case "Asset Number":
                map.put("groupField1", "GT_PREVENT_MAINTENANCE_HIST.LAST_PM_DATE");
                map.put("groupField2", "GT_MASTER.TOOL_NUM");
                break;
            case "Date Started":
                map.put("groupField1", "GT_CAL_RECORD.START_DATE");
                map.put("groupField2", "GT_MASTER.TOOL_NUM");
                break;
            case "Work Center":
                map.put("groupField1", "GT_PREVENT_MAINTENANCE_HIST.LAST_PM_DATE");
                map.put("groupField2", "GT_TOOL_USE.WORK_CENTER");
                break;
            case "Date Completed":
                map.put("groupField1", "GT_PREVENT_MAINTENANCE_HIST.COMPLETE_DATE");
                map.put("groupField2", "GT_MASTER.TOOL_NUM");
                break;
            case "Date Last PM":
                map.put("groupField1", "GT_PREVENT_MAINTENANCE_HIST.LAST_PM_DATE");
                map.put("groupField2", "GT_MASTER.TOOL_NUM");
                break;
            case "Date Next PM Due":
                map.put("groupField1", "GT_PREVENT_MAINTENANCE_HIST.NEXT_PM_DATE");
                map.put("groupField2", "GT_MASTER.TOOL_NUM");
                break;
            default:
                break;
        }
        
        return map;
    }
    
    private NativeQuery getGtPmHistoryQuery(GtPmHistoryReportRequestDTO request, String sql) throws SQLException{
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameter("businessUnit", request.getBusinessUnit());
        
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            df = new SimpleDateFormat("dd/MMM/yyyy");
        }
        if(request.getMaintenanceDateFrom()!= null){
            query.setParameter("maintenanceDateFrom", df.format(request.getMaintenanceDateFrom()));
            if(request.getMaintenanceDateTo()!= null){
                query.setParameter("maintenanceDateTo", df.format(request.getMaintenanceDateTo()));
            }
            else{
                Date currentDate = dateUtils.getCurrentUTCDate();
                query.setParameter("currentDate", df.format(currentDate));
            }
        }
        if(!isNullorEmpty(request.getAssetNumber())){
            query.setParameter("assetNumber", request.getAssetNumber());
        }
        if(!isNullorEmpty(request.getDescription())){
            query.setParameter("description", request.getDescription());
        }
        if(!isNullorEmpty(request.getCategoryCode())){
            query.setParameter("categoryCode", request.getCategoryCode());
        }
        if(!isNullorEmpty(request.getAssetType())){
            query.setParameter("gType", request.getAssetType());
        }
        if(!isNullorEmpty(request.getStockRoom())){
            query.setParameter("stockRoom", request.getStockRoom());
        }
        if(!isNullorEmpty(request.getStockRoomLocation())){
            query.setParameter("stockRoomLocation", request.getStockRoomLocation());
        }
        if(!isNullorEmpty(request.getLocationCode())){
            query.setParameter("locationCode", request.getLocationCode());
        }
        if(!isNullorEmpty(request.getAssetStatusCode())){
            query.setParameter("assetStatusCode", request.getAssetStatusCode());
        }
        if(!isNullorEmpty(request.getWorkCenter())){
            query.setParameter("workCenter", request.getWorkCenter());
        }
        if(request.getPmTypes().size() > 0){
            query.setParameterList("pmTypes", request.getPmTypes());
        }
        
        return query;
    }
    
    private GtPmHistoryGroupByDateResponseDTO getGtPmHistoryWithDateGroupByList(NativeQuery query, String groupBy){
        GtPmHistoryGroupByDateResponseDTO gtPmHistorySource = new GtPmHistoryGroupByDateResponseDTO();
        List<GtPmHistoryGroupByDateListDTO> gtPmHistoryList = new ArrayList<>();
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        List<Object[]> queryResponse = query.list();
        
        for(Object[] result: queryResponse){
            GtPmHistoryGroupByDateListDTO pmHistory = new GtPmHistoryGroupByDateListDTO();
            Date queriedDate = (Date) result[1];
            String groupValue = queriedDate == null ? "" : df.format(queriedDate);
            
            pmHistory.setGroupByValue1((String) groupValue);
            pmHistory.setGroupByValue2((String) result[2]);
            pmHistory.setAssetNum((String) result[3]);
            pmHistory.setStatus((String) result[8]);
            pmHistory.setPmType((String) result[9]);
            pmHistory.setDateStarted((Date) result[10]);
            pmHistory.setStartEmployee((String) result[11]);
            pmHistory.setDateCompleted((Date) result[13]);
            pmHistory.setDateNextMaintenanceDue(((Date) result[14]));
            pmHistory.setDateLastMaintained((Date) result[16]);
            pmHistory.setFinishEmployee((String) result[17]);
            pmHistory.setNcNumber((String) result[25]);
            gtPmHistoryList.add(pmHistory);
        }
        
        List<GtPmHistoryGroupByDataForDateDTO> groupedList = gtPmHistoryList.stream()
                .collect(Collectors.groupingBy(GtPmHistoryGroupByDateListDTO::getGroupByValue1))
                .entrySet().stream()
                    .map(e2 -> new GtPmHistoryGroupByDataForDateDTO(groupBy, e2.getKey(),"",e2.getValue()))
                .collect(Collectors.toList());
        
        if(groupedList.size() <= 0){
            GtPmHistoryGroupByDataForDateDTO emptyRecord = new GtPmHistoryGroupByDataForDateDTO();
            emptyRecord.setSubTotal(Long.valueOf(0));
            emptyRecord.setGroupBy(groupBy);
            groupedList.add(emptyRecord);
        }
        
        gtPmHistorySource.setGtPmHistoryDataSource(groupedList);
        Long totalRecords = Objects.equals(gtPmHistoryList.size(), Long.valueOf(0)) ? Long.valueOf(0) : Long.valueOf(gtPmHistoryList.size());
        gtPmHistorySource.setTotalRecords(totalRecords);
        
        return gtPmHistorySource;
    }
    
    private GtPmHistoryNotGroupByDateResponseDTO getGtPmHistoryNotWithDateGroupByList(NativeQuery query, String groupBy){
        GtPmHistoryNotGroupByDateResponseDTO gtPmHistorySource = new GtPmHistoryNotGroupByDateResponseDTO();
        List<GtPmHistoryNotGroupByDateListDTO> gtPmHistoryList = new ArrayList<>();
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        List<Object[]> queryResponse = query.list();
        
        for(Object[] result: queryResponse){
            GtPmHistoryNotGroupByDateListDTO pmHistory = new GtPmHistoryNotGroupByDateListDTO();
            Date queriedDate = (Date) result[1];
            String groupValue = queriedDate == null ? "" : df.format(queriedDate);
            
            pmHistory.setGroupByValue1(groupValue);
            pmHistory.setGroupByValue2( result[2] == null ? "" : (String) result[2]);
            pmHistory.setStatus((String) result[8]);
            pmHistory.setPmType((String) result[9]);
            pmHistory.setDateStarted((Date) result[10]);
            pmHistory.setStartEmployee((String) result[11]);
            pmHistory.setDateCompleted((Date) result[13]);
            pmHistory.setDateNextMaintenanceDue(((Date) result[14]));
            pmHistory.setDateLastMaintained((Date) result[16]);
            pmHistory.setFinishEmployee((String) result[17]);
            pmHistory.setInterval((String) result[19]);
            pmHistory.setFrequency((String) result[20]);
            pmHistory.setNcNumber((String) result[25]);
            gtPmHistoryList.add(pmHistory);
        }
        
        List<GtPmHistoryGroupByDataNotForDateDTO> groupedList = gtPmHistoryList.stream()
                .collect(Collectors.groupingBy(GtPmHistoryNotGroupByDateListDTO::getGroupByValue2))
                .entrySet().stream()
                .map(e2 -> new GtPmHistoryGroupByDataNotForDateDTO(groupBy, "", e2.getKey(), e2.getValue()))
                .collect(Collectors.toList());
        
        if(groupedList.size() <= 0){
            GtPmHistoryGroupByDataNotForDateDTO emptyRecord = new GtPmHistoryGroupByDataNotForDateDTO();
            emptyRecord.setSubTotal(Long.valueOf(0));
            emptyRecord.setGroupBy(groupBy);
            groupedList.add(emptyRecord);
        }
        
        gtPmHistorySource.setGtPmHistoryDataSource(groupedList);
        Long totalRecords = Objects.equals(gtPmHistoryList.size(), Long.valueOf(0)) ? Long.valueOf(0) : Long.valueOf(gtPmHistoryList.size());
        gtPmHistorySource.setTotalRecords(totalRecords);
        
        return gtPmHistorySource;
    }
    
    public List<ToolCurrentlyInUseSubReportDTO> getToolCurrentlyInUseReportData(GtToolCurrentlyInUseReportRequestDTO req, List<String> businessUnits) {
        List<ToolCurrentlyInUseSubReportDTO> response;
        if("E".equals(req.getTransaction())) {
            if ("T".equals(req.getGroupByFactoryCode())) {
                response = getToolCurrentlyInUseEmployeeGroupped(req);
            } else {
                response = getToolCurrentlyInUseEmployee(req);
            }
        } else if("S".equals(req.getTransaction())) {
            response = getToolCurrentlyInUseSupplier(req, businessUnits);
        } else if("T".equals(req.getTransaction())) {
            response = getToolCurrentlyInUseTransfer(req);
        } else {
            response = new ArrayList<>();
        }
        
        return response;
    }
    
    public List<ToolCurrentlyInUseSubReportDTO> getToolCurrentlyInUseEmployeeGroupped(GtToolCurrentlyInUseReportRequestDTO req) {
        String sql = getToolCurrentlyInUseEmployeeSqlString(req);
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());

        query.setParameter("businessUnit", req.getBusinessUnit());
        if (req.getDateTakenFrom() != null) {
            query.setParameter("takenFromDate", req.getDateTakenFrom());
        }

        if (req.getDateTakenTo() != null) {
            query.setParameter("takenToDate", dateUtils.addDay(req.getDateTakenTo(), 1));
        }

        if (!isNullorEmpty(req.getGtype())) {
            query.setParameter("gType", req.getGtype());
        }

        if (!isNullorEmpty(req.getStockRoom())) {
            query.setParameter("stockRoom", req.getStockRoom());
        }

        if (!isNullorEmpty(req.getStockRoomLocation())) {
            query.setParameter("stockRoomLocation", req.getStockRoomLocation());
        }

        if (!isNullorEmpty(req.getToolNum())) {
            query.setParameter("toolNum", req.getToolNum());
        }

        if (req.getDateDueFrom() != null) {
            query.setParameter("dateDueFrom", req.getDateDueFrom());
        }

        if (req.getDateDueTo() != null) {
            query.setParameter("dateDueTo", dateUtils.addDay(req.getDateDueTo(), 1));
        }

        if (!isNullorEmpty(req.getEmployee())) {
            query.setParameter("employee", req.getEmployee());
        }

        if (!isNullorEmpty(req.getFactoryCode())) {
            query.setParameter("factoryCode", req.getFactoryCode());
        }

        if (!isNullorEmpty(req.getWorkCenter())) {
            query.setParameter("workCenter", req.getWorkCenter());
        }

        if (!isNullorEmpty(req.getLocationCode())) {
            query.setParameter("issedToLocation", req.getLocationCode());
        }
        
        List<Object[]> list = query.list();
        List<ToolCurrentlyInUseSubReportDTO> response = 
                list.stream()
                    .collect(Collectors.groupingBy(x1 -> x1[1] != null ? (String)x1[1] : "",     // GTYPE
                             Collectors.groupingBy(x2 -> x2[12] != null ?(String)x2[12] : "",    // FACTORY_CODE
                             Collectors.groupingBy(x3 -> x3[13] != null ?(String)x3[13] : "",    // WORK_CENTER
                             Collectors.groupingBy(x4 -> x4[2] != null ?(String)x4[2] : "",     // OUT_EMPLOYEE
                             Collectors.groupingBy(x5 -> x5[14] != null ?(String)x5[14] : "",    // FIRSTNAME
                             Collectors.groupingBy(x6 -> x6[15] != null ?(String)x6[15] : ""))))))) // LASTNAME
                    .entrySet()
                    .stream()
                    .map(e1 -> new ToolCurrentlyInUseSubReportDTO(e1.getKey(), "T", "E", 
                         e1.getValue()
                            .entrySet()
                            .stream()
                            .map(e2 -> new ToolCurrentlyInUseFactoryCodeGroupByDTO(e2.getKey(),
                                e2.getValue()
                                  .entrySet()
                                  .stream()
                                  .map(e3 -> new ToolCurrentlyInUseWorkCenterGroupByDTO(e3.getKey(), 
                                    e3.getValue()
                                      .entrySet()
                                      .stream()
                                      .flatMap(e4 -> 
                                        e4.getValue()
                                          .entrySet()
                                          .stream()
                                          .flatMap(e5 -> 
                                            e5.getValue()
                                              .entrySet()
                                              .stream()
                                              .map(e6 -> new ToolCurrentlyInUseGenericSubReportDTO("Employee", 
                                                      e4.getKey(), 
                                                      e5.getKey(), 
                                                      e6.getKey(), 
                                                      e6.getValue()
                                                        .stream()
                                                        .map(x -> new ToolCurrentlyInUseSubSubReportDTO(
                                                            (String)x[0],   // TOOL_NUM
                                                            (String)x[9],   // TOOL_NUM_DESC
                                                            (String)x[8],   // OUT_STOCK_ROOM
                                                            (String)x[7],   // OUT_LOCATION
                                                            (String)x[6],   // ISSUED_TO_LOCATION
                                                            (String)x[5],   // WORK_ORDER
                                                            dateUtils.convertToBuTimeZone((Date)x[3], buTimeZoneId)))   // OUT_DATE
                                                        .collect(Collectors.toList())))))
                                  .collect(Collectors.toList())))
                            .collect(Collectors.toList())))
                        .collect(Collectors.toList())))
                    .collect(Collectors.toList());
        
        if(response.isEmpty()) {
            ToolCurrentlyInUseGenericSubReportDTO genDto = new ToolCurrentlyInUseGenericSubReportDTO();
            genDto.setGroupByName("Employee");
            genDto.setSubGroupList(new ArrayList<>());
            List<ToolCurrentlyInUseGenericSubReportDTO> genDtoList = new ArrayList<>();
            genDtoList.add(genDto);
            ToolCurrentlyInUseWorkCenterGroupByDTO wcDto = new ToolCurrentlyInUseWorkCenterGroupByDTO();
            wcDto.setSubGroups(genDtoList);
            List<ToolCurrentlyInUseWorkCenterGroupByDTO> wcDtoList = new ArrayList<>();
            wcDtoList.add(wcDto);
            ToolCurrentlyInUseFactoryCodeGroupByDTO fcDto = new ToolCurrentlyInUseFactoryCodeGroupByDTO();
            fcDto.setWorkCenterSubGroups(wcDtoList);
            List<ToolCurrentlyInUseFactoryCodeGroupByDTO> fcDtoList = new ArrayList<>();
            fcDtoList.add(fcDto);
            ToolCurrentlyInUseSubReportDTO mainDto = new ToolCurrentlyInUseSubReportDTO();
            mainDto.setTransaction("E");
            mainDto.setGroupBy("T");
            mainDto.setSubReportsWithGroupBy(fcDtoList);
            response.add(mainDto);
        }
        
        return response;
    }
    
    public List<ToolCurrentlyInUseSubReportDTO> getToolCurrentlyInUseEmployee(GtToolCurrentlyInUseReportRequestDTO req) {
        String sql = getToolCurrentlyInUseEmployeeSqlString(req);
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());
        query.setParameter("businessUnit", req.getBusinessUnit());
        if (req.getDateTakenFrom() != null) {
            query.setParameter("takenFromDate", req.getDateTakenFrom());
        }

        if (req.getDateTakenTo() != null) {
            query.setParameter("takenToDate", dateUtils.addDay(req.getDateTakenTo(), 1));
        }

        if (!isNullorEmpty(req.getGtype())) {
            query.setParameter("gType", req.getGtype());
        }

        if (!isNullorEmpty(req.getStockRoom())) {
            query.setParameter("stockRoom", req.getStockRoom());
        }

        if (!isNullorEmpty(req.getStockRoomLocation())) {
            query.setParameter("stockRoomLocation", req.getStockRoomLocation());
        }

        if (!isNullorEmpty(req.getToolNum())) {
            query.setParameter("toolNum", req.getToolNum());
        }

        if (req.getDateDueFrom() != null) {
            query.setParameter("dateDueFrom", req.getDateDueFrom());
        }

        if (req.getDateDueTo() != null) {
            query.setParameter("dateDueTo",dateUtils.addDay(req.getDateDueTo(), 1));
        }

        if (!isNullorEmpty(req.getEmployee())) {
            query.setParameter("employee", req.getEmployee());
        }

        if (!isNullorEmpty(req.getFactoryCode())) {
            query.setParameter("factoryCode", req.getFactoryCode());
        }

        if (!isNullorEmpty(req.getWorkCenter())) {
            query.setParameter("workCenter", req.getWorkCenter());
        }

        if (!isNullorEmpty(req.getLocationCode())) {
            query.setParameter("issedToLocation", req.getLocationCode());
        }
        
        List<Object[]> list = query.list();
        List<ToolCurrentlyInUseSubReportDTO> response = 
                list.stream()
                    .collect(Collectors.groupingBy(x1 -> x1[1] != null ? (String)x1[1] : "",     // GTYPE
                             Collectors.groupingBy(x4 -> x4[2] != null ?(String)x4[2] : "",     // OUT_EMPLOYEE
                             Collectors.groupingBy(x5 -> x5[14] != null ?(String)x5[14] : "",    // FIRSTNAME
                             Collectors.groupingBy(x6 -> x6[15] != null ?(String)x6[15] : "")))))// LASTNAME
                    .entrySet()
                    .stream()
                    .map(e1 -> new ToolCurrentlyInUseSubReportDTO(e1.getKey(), "E",
                      e1.getValue()
                        .entrySet()
                        .stream()
                        .flatMap(e4 -> 
                            e4.getValue()
                              .entrySet()
                              .stream()
                              .flatMap(e5 -> 
                                e5.getValue()
                                  .entrySet()
                                  .stream()
                                  .map(e6 -> new ToolCurrentlyInUseGenericSubReportDTO("Employee", 
                                        e4.getKey(), 
                                        e5.getKey(), 
                                        e6.getKey(), 
                                        e6.getValue()
                                          .stream()
                                          .map(x -> new ToolCurrentlyInUseSubSubReportDTO(
                                              (String)x[0],   // TOOL_NUM
                                              (String)x[9],   // TOOL_NUM_DESC
                                              (String)x[8],   // OUT_STOCK_ROOM
                                              (String)x[7],   // OUT_LOCATION
                                              (String)x[6],   // ISSUED_TO_LOCATION
                                              (String)x[5],   // WORK_ORDER
                                              dateUtils.convertToBuTimeZone((Date)x[3], buTimeZoneId)))    // OUT_DATE
                                          .collect(Collectors.toList())))))
                      .collect(Collectors.toList())))
                .collect(Collectors.toList());
        
        if(response.isEmpty()) {
            ToolCurrentlyInUseGenericSubReportDTO genDto = new ToolCurrentlyInUseGenericSubReportDTO();
            genDto.setGroupByName("Employee");
            genDto.setSubGroupList(new ArrayList<>());
            List<ToolCurrentlyInUseGenericSubReportDTO> genDtoList = new ArrayList<>();
            genDtoList.add(genDto);
            ToolCurrentlyInUseSubReportDTO mainDto = new ToolCurrentlyInUseSubReportDTO();
            mainDto.setTransaction("E");
            mainDto.setSubReportsWithOutGroupBy(genDtoList);
            response.add(mainDto);
        }
                
        return response;
    }
    
    public List<ToolCurrentlyInUseSubReportDTO> getToolCurrentlyInUseSupplier(GtToolCurrentlyInUseReportRequestDTO req, List <String> businessUnits) {
        List<ToolCurrentlyInUseSubReportDTO> response = new ArrayList();
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());
        Session session = sessionFactory.getCurrentSession();
        String sb = getToolCurrentlyInUseSupplierSql(req);
        
        NativeQuery query = session.createNativeQuery(sb);
        query.setParameter("businessUnit", req.getBusinessUnit());
        query.setParameterList("businessUnitList", businessUnits);
        if(!isNull(req.getDateTakenFrom())){
            query.setParameter("dateFrom", req.getDateTakenFrom());
        }
        if(!isNull(req.getDateTakenTo())){
            query.setParameter("dateTo", dateUtils.addDay(req.getDateTakenTo(), 1));
        }
        if(!isNullorEmpty(req.getToolNum())) {
            query.setParameter("toolNum", req.getToolNum());
        }
        if(!isNullorEmpty(req.getStockRoom())) {
            query.setParameter("stockRoom", req.getStockRoom());
        }
        if(!isNullorEmpty(req.getStockRoomLocation())) {
            query.setParameter("stockRoomLocation", req.getStockRoomLocation());
        }
        if(!isNull(req.getDateDueFrom())) {
            query.setParameter("dateDueFrom", req.getDateDueFrom());
        }
        if(!isNull(req.getDateDueTo())) {
            query.setParameter("dateDueTo", dateUtils.addDay(req.getDateDueTo(), 1));
        }
        if(!isNull(req.getShipperDocFrom())) {
            query.setParameter("shipperDocFrom", req.getShipperDocFrom());
        }
        if(!isNull(req.getShipperDocTo())) {
            query.setParameter("shipperDocTo", dateUtils.addDay(req.getShipperDocTo(), 1));
        }
        if(!isNullorEmpty(req.getShipperNumber())) {
            query.setParameter("shipperNumber", req.getShipperNumber());
        }
        if(!isNullorEmpty(req.getSiteCode())) {
            query.setParameter("siteCode", req.getSiteCode());
        }
        if(!isNullorEmpty(req.getEmployee())) {
            query.setParameter("employee", req.getEmployee());
        }
        if(!isNullorEmpty(req.getSupplier())) {
            query.setParameter("supplier", req.getSupplier());
        }
        if(!isNullorEmpty(req.getGtype())) {
            query.setParameter("gtype", req.getGtype());
        }
        
        
        List<Object[]> results = query.list();
                 
        Map<String, ToolCurrentlyInUseSubReportDTO> toolCurrentlyInUseMap = new HashMap<>();
        Map<String, ToolCurrentlyInUseGenericSubReportDTO> toolCurrentlyInUseSubMap = new HashMap();
        if(results != null && !results.isEmpty()) {
            for(Object[] result : results) {
                ToolCurrentlyInUseSubSubReportDTO subSubGroupDTO = new ToolCurrentlyInUseSubSubReportDTO();
                subSubGroupDTO.setAssetNumber((String) result[0]);
                subSubGroupDTO.setAssetDesc((String) result[11]);
                subSubGroupDTO.setStockRoom((String) result[9]);
                subSubGroupDTO.setStockRoomLocation((String) result[8]);
                subSubGroupDTO.setEmployee((String) result[3]);
                subSubGroupDTO.setShipperNumber((String) result[5]);
                subSubGroupDTO.setDateShipperDoc((Date) result[6]);
                subSubGroupDTO.setDateTaken(dateUtils.convertToBuTimeZone((Date)result[7], buTimeZoneId));
                
                String subReportGroupValue = (String) result[2];
                String subReportGroupDesc = (String) result[13];
                
                String groupValue = (String) result[1];
                
                ToolCurrentlyInUseGenericSubReportDTO subGroupDTO = toolCurrentlyInUseSubMap.get(subReportGroupValue);
                if(subGroupDTO == null) {
                    subGroupDTO = new ToolCurrentlyInUseGenericSubReportDTO();
                    subGroupDTO.setGroupByName("Supplier");
                    subGroupDTO.setGroupByValue(subReportGroupValue);
                    subGroupDTO.setSupplierDesc(subReportGroupDesc);
                    subGroupDTO.setSubGroupList(new ArrayList<ToolCurrentlyInUseSubSubReportDTO>());
                    toolCurrentlyInUseSubMap.put(subReportGroupValue, subGroupDTO);
                }
                subGroupDTO.getSubGroupList().add(subSubGroupDTO);
                
                ToolCurrentlyInUseSubReportDTO groupDTO = toolCurrentlyInUseMap.get(groupValue);
                if(groupDTO == null) {
                    groupDTO = new ToolCurrentlyInUseSubReportDTO();
                    groupDTO.setAssetType(groupValue);
                    groupDTO.setGroupBy(null);
                    groupDTO.setTransaction(req.getTransaction());
                    groupDTO.setTransferredGroupByList(new ArrayList<ToolCurrentlyInUseGenericSubReportDTO>());
                    groupDTO.setSubReportsWithOutGroupBy(new ArrayList<ToolCurrentlyInUseGenericSubReportDTO>());
                    groupDTO.setSubReportsWithGroupBy(new ArrayList<ToolCurrentlyInUseFactoryCodeGroupByDTO> ());
                    toolCurrentlyInUseMap.put(groupValue, groupDTO);
                }
                groupDTO.getSubReportsWithOutGroupBy().add(subGroupDTO);
            }
        }
        response = new ArrayList<>(toolCurrentlyInUseMap.values());
        if(response.isEmpty()){
            ToolCurrentlyInUseSubReportDTO groupDTO = new ToolCurrentlyInUseSubReportDTO();
            ToolCurrentlyInUseGenericSubReportDTO subGroupDTO = new ToolCurrentlyInUseGenericSubReportDTO();
            subGroupDTO.setGroupByName("Supplier");
            groupDTO.setSubReportsWithGroupBy(new ArrayList<ToolCurrentlyInUseFactoryCodeGroupByDTO>());
            groupDTO.setSubReportsWithOutGroupBy(new ArrayList<ToolCurrentlyInUseGenericSubReportDTO>());
            groupDTO.setTransferredGroupByList(new ArrayList<ToolCurrentlyInUseGenericSubReportDTO>());
            groupDTO.getSubReportsWithOutGroupBy().add(subGroupDTO);
            groupDTO.setGroupBy(null);
            groupDTO.setTransaction(req.getTransaction());
            response.add(groupDTO);
        }
        return response;
    }
    
    public List<ToolCurrentlyInUseSubReportDTO> getToolCurrentlyInUseTransfer(GtToolCurrentlyInUseReportRequestDTO req) {
        List<ToolCurrentlyInUseSubReportDTO> response = new ArrayList();
        Session session = sessionFactory.getCurrentSession();
        String sb = getToolCurrentlyInUseTransferSql(req);
        String buTimeZoneId = businessUnitDAO.getBuTimeZone(req.getBusinessUnit());
        
        NativeQuery query = session.createNativeQuery(sb);
        query.setParameter("businessUnit", req.getBusinessUnit());
        if(!isNull(req.getDateTakenFrom())){
            query.setParameter("dateFrom", req.getDateTakenFrom());
        }
        if(!isNull(req.getDateTakenTo())){
            query.setParameter("dateTo", dateUtils.addDay(req.getDateTakenTo(), 1));
        }
        if(!isNullorEmpty(req.getToolNum())) {
            query.setParameter("toolNum", req.getToolNum());
        }
        if(!isNullorEmpty(req.getStockRoom())) {
            query.setParameter("stockRoom", req.getStockRoom());
        }
        if(!isNullorEmpty(req.getStockRoomLocation())) {
            query.setParameter("stockRoomLocation", req.getStockRoomLocation());
        }
        if(!isNullorEmpty(req.getEmployee())) {
            query.setParameter("employee", req.getEmployee());
        }
        if(!isNullorEmpty(req.getGtype())) {
            query.setParameter("gtype", req.getGtype());
        }
        
        
        List<Object[]> results = query.list();
                 
        Map<String, ToolCurrentlyInUseSubReportDTO> toolCurrentlyInUseMap = new HashMap<>();
        Map<String, ToolCurrentlyInUseGenericSubReportDTO> toolCurrentlyInUseSubMap = new HashMap();
        if(results != null && !results.isEmpty()) {
            for(Object[] result : results) {
                ToolCurrentlyInUseSubSubReportDTO subSubGroupDTO = new ToolCurrentlyInUseSubSubReportDTO();
                subSubGroupDTO.setOutDateTaken(dateUtils.convertToBuTimeZone((Date) result[3], buTimeZoneId));
                subSubGroupDTO.setOutStockRoomLocation((String) result[5]);
                subSubGroupDTO.setOutStockRoom((String) result[6]);
                subSubGroupDTO.setOutEmployee((String) result[2]);
                subSubGroupDTO.setOutQty((result[9] != null) ? ((Number)result[9]).longValue() : null);
                subSubGroupDTO.setOutAssetType((String) result[14]);
                subSubGroupDTO.setInDateTaken(dateUtils.convertToBuTimeZone((Date) result[12], buTimeZoneId));
                subSubGroupDTO.setInStockRoom((String) result[7]);
                subSubGroupDTO.setInStockRoomLocation((String) result[13]);
                subSubGroupDTO.setInEmployee((String) result[11]);
                subSubGroupDTO.setInQty((result[10] != null) ? ((Number)result[10]).longValue() : null);
                subSubGroupDTO.setInAssetType((String) result[15]);
                
                String subReportGroupValue = (String) result[0];
                String subReportGroupDesc = (String) result[8];
                
                String groupValue = (String) result[1];
                
                ToolCurrentlyInUseGenericSubReportDTO subGroupDTO = toolCurrentlyInUseSubMap.get(subReportGroupValue);
                if(subGroupDTO == null) {
                    subGroupDTO = new ToolCurrentlyInUseGenericSubReportDTO();
                    subGroupDTO.setGroupByName("Asset Number");
                    subGroupDTO.setGroupByValue(subReportGroupValue);
                    subGroupDTO.setAssetDesc(subReportGroupDesc);
                    subGroupDTO.setSubGroupList(new ArrayList<ToolCurrentlyInUseSubSubReportDTO>());
                    toolCurrentlyInUseSubMap.put(subReportGroupValue, subGroupDTO);
                }
                subGroupDTO.getSubGroupList().add(subSubGroupDTO);
                
                ToolCurrentlyInUseSubReportDTO groupDTO = toolCurrentlyInUseMap.get(groupValue);
                if(groupDTO == null) {
                    groupDTO = new ToolCurrentlyInUseSubReportDTO();
                    groupDTO.setAssetType(groupValue);
                    groupDTO.setGroupBy(null);
                    groupDTO.setTransaction(req.getTransaction());
                    groupDTO.setTransferredGroupByList(new ArrayList<ToolCurrentlyInUseGenericSubReportDTO>());
                    groupDTO.setSubReportsWithOutGroupBy(new ArrayList<ToolCurrentlyInUseGenericSubReportDTO>());
                    groupDTO.setSubReportsWithGroupBy(new ArrayList<ToolCurrentlyInUseFactoryCodeGroupByDTO> ());
                    toolCurrentlyInUseMap.put(groupValue, groupDTO);
                }
                groupDTO.getTransferredGroupByList().add(subGroupDTO);
            }
        }
        response = new ArrayList<>(toolCurrentlyInUseMap.values());
        if(response.isEmpty()){
            ToolCurrentlyInUseSubReportDTO groupDTO = new ToolCurrentlyInUseSubReportDTO();
            ToolCurrentlyInUseGenericSubReportDTO subGroupDTO = new ToolCurrentlyInUseGenericSubReportDTO();
            subGroupDTO.setGroupByName("Asset Number");
            groupDTO.setSubReportsWithGroupBy(new ArrayList<ToolCurrentlyInUseFactoryCodeGroupByDTO>());
            groupDTO.setSubReportsWithOutGroupBy(new ArrayList<ToolCurrentlyInUseGenericSubReportDTO>());
            groupDTO.setTransferredGroupByList(new ArrayList<ToolCurrentlyInUseGenericSubReportDTO>());
            groupDTO.getTransferredGroupByList().add(subGroupDTO);
            groupDTO.setGroupBy(null);
            groupDTO.setTransaction(req.getTransaction());
            response.add(groupDTO);
        }
        return response;
    }
    
    public String getToolCurrentlyInUseSupplierSql(GtToolCurrentlyInUseReportRequestDTO req) {
        StringBuilder sb = new StringBuilder();
        sb.append("SELECT GT_VEND_USE.TOOL_NUM, GT_VEND_USE.GTYPE,\n");
        sb.append("GT_VEND_USE.V_NUMBER, GT_VEND_USE.OUT_EMPLOYEE,\n");
        sb.append("GT_VEND_USE.BUSINESS_UNIT,GT_VEND_USE.SHIPPER_NUMBER,\n");
        sb.append("GT_VEND_USE.SHIPPER_DATE,GT_VEND_USE.OUT_DATE,\n");
        sb.append("GT_VEND_USE.OUT_LOCATION, GT_VEND_USE.OUT_STOCK_ROOM,\n");
        sb.append("GT_VEND_USE.DUE_DATE,\n");
        sb.append("GT_MASTER.TOOL_NUM_DESC,GT_MASTER.LOCATION, G_VENDOR.V_NAME\n");
        sb.append("FROM\n");
        sb.append("GT_VEND_USE LEFT JOIN GT_MASTER ON\n");
        sb.append("(GT_VEND_USE.TOOL_NUM=GT_MASTER.TOOL_NUM)\n");
        sb.append("AND (GT_VEND_USE.GTYPE=GT_MASTER.GTYPE)\n");
        sb.append("AND (GT_VEND_USE.BUSINESS_UNIT=GT_MASTER.BUSINESS_UNIT)\n");
        sb.append("LEFT JOIN G_VENDOR ON (GT_VEND_USE.V_NUMBER=G_VENDOR.V_NUMBER)\n");
        sb.append("AND (G_VENDOR.BUSINESS_UNIT IN :businessUnitList)\n");
        sb.append("WHERE GT_VEND_USE.TOOL_NUM_STATUS = 'O' AND GT_MASTER.R_STATUS = 'A'\n");
        if(!isNull(req.getDateTakenFrom())){
            sb.append(" AND (GT_VEND_USE.OUT_DATE >= :dateFrom) \n");
        }
        if(!isNull(req.getDateTakenTo())){
            sb.append(" AND (GT_VEND_USE.OUT_DATE < :dateTo) \n");
        }
        
        if(!isNull(req.getDateDueFrom())){
            sb.append(" AND (GT_VEND_USE.DUE_DATE >= :dateDueFrom) \n");
        }
        if(!isNull(req.getDateDueTo())){
            sb.append(" AND (GT_VEND_USE.DUE_DATE < :dateDueTo) \n");
        }
        
        if(!isNull(req.getShipperDocFrom())){
            sb.append(" AND (GT_VEND_USE.SHIPPER_DATE >= :shipperDocFrom) \n");
        }
        if(!isNull(req.getShipperDocTo())){
            sb.append(" AND (GT_VEND_USE.SHIPPER_DATE < :shipperDocTo) \n");
        }
        
        if(!isNullorEmpty(req.getStockRoomLocation())) {
            if(req.getStockRoomLocation().contains("%")){
                sb.append(" AND  (GT_VEND_USE.OUT_LOCATION LIKE (:stockRoomLocation)) \n");
            } else {
                sb.append(" AND  (GT_VEND_USE.OUT_LOCATION = (:stockRoomLocation)) \n");
            }
            
        }
        if(!isNullorEmpty(req.getStockRoom())) {
            if(req.getStockRoom().contains("%")){
                sb.append(" AND  (GT_VEND_USE.OUT_STOCK_ROOM LIKE (:stockRoom)) \n");
            } else {
                sb.append(" AND  (GT_VEND_USE.OUT_STOCK_ROOM = (:stockRoom)) \n");
            }
            
        }
        if(!isNullorEmpty(req.getToolNum())) {
            if(req.getToolNum().contains("%")){
                sb.append(" AND  (GT_VEND_USE.TOOL_NUM LIKE (:toolNum)) \n");
            } else {
                sb.append(" AND  (GT_VEND_USE.TOOL_NUM = (:toolNum)) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getShipperNumber())) {
            if(req.getShipperNumber().contains("%")){
                sb.append(" AND  (GT_VEND_USE.SHIPPER_NUMBER LIKE (:shipperNumber)) \n");
            } else {
                sb.append(" AND  (GT_VEND_USE.SHIPPER_NUMBER = (:shipperNumber)) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getSiteCode())) {
            if(req.getSiteCode().contains("%")){
                sb.append(" AND  (GT_VEND_USE.SITE_CODE LIKE (:siteCode)) \n");
            } else {
                sb.append(" AND  (GT_VEND_USE.SITE_CODE = (:siteCode)) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getEmployee())) {
            if(req.getEmployee().contains("%")){
                sb.append(" AND  (GT_VEND_USE.OUT_EMPLOYEE LIKE (:employee)) \n");
            } else {
                sb.append(" AND  (GT_VEND_USE.OUT_EMPLOYEE = (:employee)) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getSupplier())) {
            if(req.getSupplier().contains("%")){
                sb.append(" AND  (GT_VEND_USE.V_NUMBER LIKE (:supplier)) \n");
            } else {
                sb.append(" AND  (GT_VEND_USE.V_NUMBER = (:supplier)) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getGtype())) {
            if(req.getGtype().contains("%")){
                sb.append(" AND  (GT_VEND_USE.GTYPE LIKE (:gtype)) \n");
            } else {
                sb.append(" AND  (GT_VEND_USE.GTYPE = (:gtype)) \n");
            }
            
        }
        
        sb.append("AND (GT_VEND_USE.BUSINESS_UNIT = :businessUnit)\n");
        sb.append("ORDER BY GT_VEND_USE.GTYPE ASC, GT_VEND_USE.V_NUMBER ASC\n");
        
        return sb.toString();
        
    }
    
    
    public String getToolCurrentlyInUseTransferSql(GtToolCurrentlyInUseReportRequestDTO req) {
        StringBuilder sb = new StringBuilder();
        sb.append(" SELECT GT_TRANS_USE.TOOL_NUM, GT_TRANS_USE.GTYPE,\n");
        sb.append(" GT_TRANS_USE.OUT_EMPLOYEE, GT_TRANS_USE.OUT_DATE,\n");
        sb.append(" GT_TRANS_USE.BUSINESS_UNIT, GT_TRANS_USE.OUT_LOCATION,\n");
        sb.append(" GT_TRANS_USE.OUT_STOCK_ROOM, GT_TRANS_USE.IN_STOCK_ROOM,\n");
        sb.append(" GT_MASTER.TOOL_NUM_DESC, GT_TRANS_USE.OUT_QTY,\n");
        sb.append(" GT_TRANS_USE.IN_QTY, GT_TRANS_USE.IN_EMPLOYEE,\n");
        sb.append(" GT_TRANS_USE.IN_DATE, GT_TRANS_USE.IN_LOCATION,\n");
        sb.append(" GT_TRANS_USE.OUT_TOOL_TYPE,\n");
        sb.append(" GT_TRANS_USE.IN_TOOL_TYPE,GT_MASTER.LOCATION\n");
        sb.append(" FROM GT_TRANS_USE, GT_MASTER\n");
        sb.append(" WHERE GT_TRANS_USE.TOOL_NUM = GT_MASTER.TOOL_NUM\n");
        sb.append(" AND GT_TRANS_USE.GTYPE = GT_MASTER.GTYPE\n");
        sb.append(" AND GT_TRANS_USE.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT\n");
        sb.append(" AND GT_TRANS_USE.TOOL_NUM_STATUS = 'O'\n");
        sb.append(" AND GT_MASTER.R_STATUS = 'A'\n");
        
        if(!isNull(req.getDateTakenFrom())){
            sb.append(" AND (GT_TRANS_USE.OUT_DATE >= :dateFrom) \n");
        }
        if(!isNull(req.getDateTakenTo())){
            sb.append(" AND (GT_TRANS_USE.OUT_DATE < :dateTo) \n");
        }
        
        if(!isNullorEmpty(req.getStockRoomLocation())) {
            if(req.getStockRoomLocation().contains("%")){
                sb.append(" AND  (GT_TRANS_USE.OUT_LOCATION LIKE (:stockRoomLocation)) \n");
            } else {
                sb.append(" AND  (GT_TRANS_USE.OUT_LOCATION = (:stockRoomLocation)) \n");
            }
            
        }
        if(!isNullorEmpty(req.getStockRoom())) {
            if(req.getStockRoom().contains("%")){
                sb.append(" AND  (GT_TRANS_USE.OUT_STOCK_ROOM LIKE (:stockRoom)) \n");
            } else {
                sb.append(" AND  (GT_TRANS_USE.OUT_STOCK_ROOM = (:stockRoom)) \n");
            }
            
        }
        if(!isNullorEmpty(req.getToolNum())) {
            if(req.getToolNum().contains("%")){
                sb.append(" AND  (GT_TRANS_USE.TOOL_NUM LIKE (:toolNum)) \n");
            } else {
                sb.append(" AND  (GT_TRANS_USE.TOOL_NUM = (:toolNum)) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getEmployee())) {
            if(req.getEmployee().contains("%")){
                sb.append(" AND  (GT_TRANS_USE.OUT_EMPLOYEE LIKE (:employee)) \n");
            } else {
                sb.append(" AND  (GT_TRANS_USE.OUT_EMPLOYEE = (:employee)) \n");
            }
            
        }
        
        if(!isNullorEmpty(req.getGtype())) {
            if(req.getGtype().contains("%")){
                sb.append(" AND  (GT_TRANS_USE.GTYPE LIKE (:gtype)) \n");
            } else {
                sb.append(" AND  (GT_TRANS_USE.GTYPE = (:gtype)) \n");
            }
            
        }
        
        sb.append("AND (GT_TRANS_USE.BUSINESS_UNIT = :businessUnit)\n");
        sb.append("ORDER BY GT_TRANS_USE.GTYPE ASC\n");
        
        return sb.toString();
    }

    public String getToolCurrentlyInUseEmployeeSqlString(GtToolCurrentlyInUseReportRequestDTO req) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT GT_TOOL_USE.TOOL_NUM, GT_TOOL_USE.GTYPE, \n");
        sql.append(" GT_TOOL_USE.OUT_EMPLOYEE, GT_TOOL_USE.OUT_DATE, \n");
        sql.append(" GT_TOOL_USE.BUSINESS_UNIT, GT_TOOL_USE.WORK_ORDER, \n");
        sql.append(" GT_TOOL_USE.ISSUED_TO_LOCATION, GT_TOOL_USE.OUT_LOCATION, \n");
        sql.append(" GT_TOOL_USE.OUT_STOCK_ROOM, GT_MASTER.TOOL_NUM_DESC, GT_MASTER.LOCATION, \n");
        sql.append(" GT_MASTER.R_STATUS, GT_TOOL_USE.FACTORY_CODE, \n");
        sql.append(" GT_TOOL_USE.WORK_CENTER, AC_IDS.FIRSTNAME, AC_IDS.LASTNAME FROM GT_TOOL_USE  \n");
        sql.append(" LEFT JOIN GT_MASTER  \n");
        sql.append(" ON GT_TOOL_USE.TOOL_NUM = GT_MASTER.TOOL_NUM \n");
        sql.append(" AND GT_TOOL_USE.GTYPE = GT_MASTER.GTYPE \n");
        sql.append(" AND GT_TOOL_USE.BUSINESS_UNIT = GT_MASTER.BUSINESS_UNIT \n");
        sql.append(" LEFT JOIN AC_IDS  \n");
        sql.append(" ON GT_TOOL_USE.OUT_EMPLOYEE = AC_IDS.LOGINID \n");
        sql.append(" WHERE GT_TOOL_USE.TOOL_NUM_STATUS = 'O' \n");
        sql.append(" AND GT_MASTER.R_STATUS = 'A'\n");
        sql.append(" AND GT_TOOL_USE.BUSINESS_UNIT = :businessUnit \n");
        
        if (req.getDateTakenFrom() != null) {
            sql.append(" AND GT_TOOL_USE.OUT_DATE >= :takenFromDate \n");
        }
        
        if (req.getDateTakenTo() != null) {
            sql.append(" AND GT_TOOL_USE.OUT_DATE < :takenToDate \n");
        }
        
        if (!isNullorEmpty(req.getGtype())) {
            if(req.getGtype().contains("%")){
                sql.append(" AND GT_TOOL_USE.GTYPE LIKE :gType \n");
            } else {
                sql.append(" AND GT_TOOL_USE.GTYPE = :gType \n");
            }
        }
        
        if (!isNullorEmpty(req.getStockRoom())) {
            if(req.getStockRoom().contains("%")){
                sql.append(" AND GT_TOOL_USE.OUT_STOCK_ROOM LIKE :stockRoom \n");
            } else {
                sql.append(" AND GT_TOOL_USE.OUT_STOCK_ROOM = :stockRoom \n");
            }
        }
        
        if (!isNullorEmpty(req.getStockRoomLocation())) {
            if(req.getStockRoomLocation().contains("%")){
                sql.append(" AND GT_TOOL_USE.OUT_LOCATION LIKE :stockRoomLocation \n");
            } else {
                sql.append(" AND GT_TOOL_USE.OUT_LOCATION = :stockRoomLocation \n");
            }
        }
        
        if (!isNullorEmpty(req.getToolNum())) {
            if(req.getToolNum().contains("%")){
                sql.append(" AND GT_TOOL_USE.TOOL_NUM LIKE :toolNum \n");
            } else {
                sql.append(" AND GT_TOOL_USE.TOOL_NUM = :toolNum \n");
            }
        }
        
         if (req.getDateDueFrom() != null) {
            sql.append(" AND GT_TOOL_USE.DUE_DATE >= :dateDueFrom \n");
        }
        
        if (req.getDateDueTo() != null) {
            sql.append(" AND GT_TOOL_USE.DUE_DATE < :dateDueTo \n");
        }
        
        if (!isNullorEmpty(req.getEmployee())) {
            if(req.getEmployee().contains("%")){
                sql.append(" AND GT_TOOL_USE.OUT_EMPLOYEE LIKE :employee \n");
            } else {
                sql.append(" AND GT_TOOL_USE.OUT_EMPLOYEE = :employee \n");
            }
        }
        
        if (!isNullorEmpty(req.getFactoryCode())) {
            if(req.getFactoryCode().contains("%")){
                sql.append(" AND GT_TOOL_USE.FACTORY_CODE LIKE :factoryCode \n");
            } else {
                sql.append(" AND GT_TOOL_USE.FACTORY_CODE = :factoryCode \n");
            }
        }
        
        if (!isNullorEmpty(req.getWorkCenter())) {
            if(req.getStockRoom().contains("%")){
                sql.append(" AND GT_TOOL_USE.WORK_CENTER LIKE :workCenter \n");
            } else {
                sql.append(" AND GT_TOOL_USE.WORK_CENTER = :workCenter \n");
            }
        }
        
        if (!isNullorEmpty(req.getLocationCode())) {
            if(req.getLocationCode().contains("%")){
                sql.append(" AND GT_TOOL_USE.ISSUED_TO_LOCATION LIKE :issedToLocation \n");
            } else {
                sql.append(" AND GT_TOOL_USE.ISSUED_TO_LOCATION = :issedToLocation \n");
            }
        }
        
        sql.append(" ORDER BY GT_TOOL_USE.GTYPE ASC, GT_TOOL_USE.OUT_EMPLOYEE ASC, GT_TOOL_USE.TOOL_NUM ASC");
        if("T".equals(req.getGroupByFactoryCode())) {
            sql.append(", GT_TOOL_USE.FACTORY_CODE ASC, GT_TOOL_USE.WORK_CENTER ASC");
        }
        
        return sql.toString();
    }

    public List<GtReorderPointReportDTO> getReorderPointList(String itemNumber, String gtype, String stockRoom, List<String> businessUnitList) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT \n");
        sql.append(" 	 GT_INVENTORY.ITEM_NUMBER, \n");
        sql.append(" 	 GT_INVENTORY.STOCK_ROOM, \n");
        sql.append(" 	 GT_INVENTORY.GTYPE, \n");
        sql.append(" 	 GT_INVENTORY.LOCATION, \n");
        sql.append(" 	 GT_INVENTORY.BUSINESS_UNIT, \n");
        sql.append(" 	 GT_INVENTORY.REORDER, \n");
        sql.append(" 	 GT_INVENTORY.QTY_ON_HAND, \n");
        sql.append(" 	 GT_INVENTORY.REORDER_QTY, \n");
        sql.append(" 	 GT_CONSUMABLES.MANUFACTURER, \n");
        sql.append(" 	 GT_CONSUMABLES.ITEM_DESC \n");
        sql.append(" FROM \n");
        sql.append(" 	 GT_INVENTORY, \n");
        sql.append(" 	 GT_CONSUMABLES \n");
        sql.append(" WHERE \n");
        sql.append(" 	 GT_INVENTORY.ITEM_NUMBER = GT_CONSUMABLES.ITEM_NUMBER \n");
        sql.append(" 	 AND GT_INVENTORY.BUSINESS_UNIT = GT_CONSUMABLES.BUSINESS_UNIT \n");
        sql.append(" 	 AND GT_INVENTORY.QTY_ON_HAND <= GT_INVENTORY.REORDER \n");
        sql.append(" 	 AND GT_INVENTORY.BUSINESS_UNIT IN :businessUnitList \n");
        if (!isNullorEmpty(itemNumber)) {
            sql.append(" AND GT_INVENTORY.ITEM_NUMBER = :itemNumber \n");
        }
        if (!isNullorEmpty(gtype)) {
            sql.append(" AND GT_INVENTORY.GTYPE = :gtype \n");
        }
        if (!isNullorEmpty(stockRoom)) {
            sql.append(" AND GT_INVENTORY.STOCK_ROOM = :stockRoom \n");
        }
        sql.append(" ORDER BY \n");
        sql.append(" 	 GT_INVENTORY.GTYPE ASC, \n");
        sql.append(" 	 GT_INVENTORY.STOCK_ROOM ASC, \n");
        sql.append(" 	 GT_INVENTORY.ITEM_NUMBER \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        if (!isNullorEmpty(itemNumber)) {
            query.setParameter("itemNumber", itemNumber);
        }
        if (!isNullorEmpty(gtype)) {
            query.setParameter("gtype", gtype);
        }
        if (!isNullorEmpty(stockRoom)) {
            query.setParameter("stockRoom", stockRoom);
        }
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> results = query.list();
        List<GtReorderPointReportDTO> list = new ArrayList<>();
        for(Object[] result : results) {
            GtReorderPointReportDTO reorderPoint = new GtReorderPointReportDTO(result);
            list.add(reorderPoint);
        }
        return list;
    }
}
