//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.ViewConfigurationDTO;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository
@Transactional
public class ViewConfigurationDAO extends BaseDAO{
    
    public void getViewConfig(String businessUnit, String partNumber, String serialNumber, String workOrder, String substWorkOrder) throws Exception{
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT * \n");
        sql.append("FROM SN_UPPER_LEVEL \n");
        sql.append("WHERE UL_PART_NUMBER = :partNumber \n");
        sql.append("AND BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND R_STATUS = 'A' \n");
        if (serialNumber == null){//If serial number is blank:
            sql.append("AND ((UL_SERIAL_NUMBER IS NULL) OR (UL_SERIAL_NUMBER = '')) \n");
            if (workOrder == null){//If serial number AND work order are blank:
                sql.append("AND ((WORK_ORDER IS NULL) OR (WORK_ORDER = '''') OR (WORK_ORDER = :substWorkOrder)) \n");
            } else {//If serial number is blank, but work order is not blank:
                sql.append("AND WORK_ORDER = :workOrder \n");
            }
        } else {//Is serial number is not blank:
            sql.append("AND UL_SERIAL_NUMBER = :serialNumber \n");
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("partNumber", partNumber);
        if (serialNumber != null){
            query.setParameter("serialNumber", serialNumber);
        }
        if (serialNumber == null && workOrder !=null){
            query.setParameter("workOrder", workOrder);
        }
        if (serialNumber == null && workOrder == null){
            query.setParameter("substWorkOrder", substWorkOrder);
        }
        //Execute query and get response:
        List<Object> queryResponseList = query.list();
        List<SnUpperLevel> response = new ArrayList();
        //Convert query response to return type:
        for (Object queryResponse : queryResponseList) {
            response.add((SnUpperLevel)queryResponse);
        }
    }
    
    public void loadSerialConfigData(Long ulsn, Long parentUlsn, String serialNumber, String partNumber, String upperLotCode, String upperHeatCode, String workOrder, String refDesign, String receiverNumber, String businessUnit, String snOrSnPn, Boolean showAllNC, Boolean includeNC, String substWorkOrder) throws Exception{
        Long maxUlsn = getMaxUlsn();
        String isConfigComplete = getIsConfigComplete(businessUnit, snOrSnPn, partNumber, serialNumber);
        String deviceApproved = getDeviceApproved(businessUnit, snOrSnPn, partNumber, serialNumber);
        ViewConfigurationDTO record = new ViewConfigurationDTO();
        record.setUlsn(ulsn);
        record.setLotCode(upperLotCode);
        record.setHeatCode(upperHeatCode);
        record.setLlRefDesignator(refDesign);
        record.setParentUlsn(parentUlsn);
        record.setSerialNumber(serialNumber);
        record.setPartNumber(partNumber);
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        if (includeNC){
            if (serialNumber != null || (serialNumber == null && workOrder == null)){
                sql.append("SELECT NSM.SN, N.NCSN, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_TYPE, N.NC_TYPE_REV, N.NC_DATE_CLS, N.NC_PN, N.NCNUMBER, N.NC_STATUS, N.NC_WHO_RESP, N.BUSINESS_UNIT, 'F' AS NC_OPEN_NOT_UNIQUE \n");
                sql.append("FROM NONCONFORM N, NC_SERIAL_MASTER NSM \n");
                if ("P".equals(snOrSnPn)){
                    sql.append("WHERE (NSM.SN = :serialNumber) \n");
                    sql.append("AND (N.NCSN = NSM.NCSN) \n");
                    sql.append("AND (N.BUSINESS_UNIT = NSM.BUSINESS_UNIT) \n");
                    sql.append("AND (N.NC_STATUS <> 'VD') \n");
                    sql.append("AND (N.BUSINESS_UNIT = :businessUnit) \n");
                    sql.append("AND (N.NC_PN = :partNumber) \n");
                } else {
                    sql.append("WHERE (NSM.SN = :serialNumber) \n");
                    sql.append("AND (N.NCSN = NSM.NCSN) \n");
                    sql.append("AND (N.BUSINESS_UNIT = NSM.BUSINESS_UNIT) \n");
                    sql.append("AND (N.NC_STATUS <> 'VD') \n");
                    sql.append("AND (N.BUSINESS_UNIT = :businessUnit) \n");
                }
            } else {
                sql.append("SELECT N.NCSN, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_TYPE, N.NC_TYPE_REV, N.WORK_ORDER, N.NC_DATE_CLS, N.NC_PN, N.NCNUMBER, N.NC_STATUS, N.NC_WHO_RESP, N.BUSINESS_UNIT, 'F' AS NC_OPEN_NOT_UNIQUE \n");
                sql.append("FROM NONCONFORM N, G_WORK_ORDERS GWO \n");
                sql.append("WHERE (GWO.WORK_ORDER = :workOrder) \n");
                sql.append("AND (GWO.ORDER_QTY = 1) \n");
                sql.append("AND (N.WORK_ORDER = GWO.WORK_ORDER) \n");
                sql.append("AND (N.BUSINESS_UNIT = GWO.BUSINESS_UNIT) \n");
                sql.append("AND (N.NC_STATUS <> 'VD') \n");
                sql.append("AND (N.BUSINESS_UNIT = :businessUnit) \n");
                sql.append("AND (N.NC_PN = :partNumber) \n");
            } 
        } else if (showAllNC) {
            if (serialNumber == null && workOrder != null){
                sql.append("SELECT NCSN, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, NC_TYPE, NC_TYPE_REV, WORK_ORDER, NC_DATE_CLS, NC_PN, NCNUMBER, NC_STATUS, NC_WHO_RESP, BUSINESS_UNIT, 'T' AS NC_OPEN_NOT_UNIQUE \n");
                sql.append("FROM NONCONFORM \n");
                sql.append("WHERE (WORK_ORDER = :workOrder) \n");
                sql.append("AND (NC_STATUS <> 'VD') \n");
                sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
                sql.append("AND (NC_PN = :partNumber) \n");
            } else if (serialNumber == null && receiverNumber != null){
                sql.append("SELECT NCSN, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, NC_TYPE, NC_TYPE_REV, WORK_ORDER, NC_DATE_CLS, NC_PN, NCNUMBER, NC_STATUS, NC_WHO_RESP, BUSINESS_UNIT, 'T' AS NC_OPEN_NOT_UNIQUE \n");
                sql.append("FROM NONCONFORM \n");
                sql.append("WHERE (NC_REC_NUM = :receiverNumber) \n");
                sql.append("AND (NC_STATUS <> 'VD') \n");
                sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
                sql.append("AND (NC_PN = :partNumber) \n");
            } else if (serialNumber == null && upperLotCode != null){
                sql.append("SELECT NSM.SN, N.NCSN, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_TYPE, N.NC_TYPE_REV, N.NC_DATE_CLS, N.NC_PN, N.NCNUMBER, N.NC_STATUS, N.NC_WHO_RESP, N.BUSINESS_UNIT, 'T' AS NC_OPEN_NOT_UNIQUE \n");
                sql.append("FROM NONCONFORM N, NC_SERIAL_MASTER NSM \n");
                sql.append("WHERE (NSM.LOT_CODE = :lotCode) \n");
                sql.append("AND (N.NCSN = NSM.NCSN) \n");
                sql.append("AND (N.BUSINESS_UNIT = NSM.BUSINESS_UNIT) \n");
                sql.append("AND (N.NC_STATUS <> 'VD') \n");
                sql.append("AND (N.BUSINESS_UNIT = :businessUnit) \n");
                sql.append("AND (N.NC_PN = :partNumber) \n");
            } else if (serialNumber == null && upperHeatCode != null){
                sql.append("SELECT NSM.SN, N.NCSN, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_TYPE, N.NC_TYPE_REV, N.NC_DATE_CLS, N.NC_PN, N.NCNUMBER, N.NC_STATUS, N.NC_WHO_RESP, N.BUSINESS_UNIT, 'T' AS NC_OPEN_NOT_UNIQUE \n");
                sql.append("FROM NONCONFORM N, NC_SERIAL_MASTER NSM \n");
                sql.append("WHERE (NSM.HEAT_CODE = :heatCode) \n");
                sql.append("AND (N.NCSN = NSM.NCSN) \n");
                sql.append("AND (N.BUSINESS_UNIT = NSM.BUSINESS_UNIT) \n");
                sql.append("AND (N.NC_STATUS <> 'VD') \n");
                sql.append("AND (N.BUSINESS_UNIT = :businessUnit) \n");
                sql.append("AND (N.NC_PN = :partNumber) \n");
            }
        }
    }
    
    private Long getMaxUlsn() throws Exception{
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT MAX(ULSN) AS MaxULSN \n");
        sql.append("FROM SN_UPPER_LEVEL \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        return (Long)query.uniqueResult();
    }
    
    private String getIsConfigComplete(String businessUnit, String snOrSnPn, String ulPartNumber, String ulSerialNumber) throws Exception{
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        if ("P".equals(snOrSnPn)){
            sql.append("SELECT IS_CONFIG_COMPLETE \n");
            sql.append("FROM SN_UPPER_LEVEL \n");
            sql.append("WHERE (UL_SERIAL_NUMBER = :ulSerialNumber) \n");
            sql.append("AND (UL_PART_NUMBER = :ulPartNumber) \n");
            sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
            sql.append("AND (R_STATUS = 'A') \n");
        } else {
            sql.append("SELECT IS_CONFIG_COMPLETE, DEVICE_APPROVED \n");
            sql.append("FROM SN_UPPER_LEVEL \n");
            sql.append("WHERE (UL_SERIAL_NUMBER = :ulSerialNumber) \n");
            sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
            sql.append("and (R_STATUS = 'A') \n");
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        if ("P".equals(snOrSnPn)){
            query.setParameter("ulSerialNumber", ulSerialNumber);
            query.setParameter("ulPartNumber", ulPartNumber);
            query.setParameter("businessUnit", businessUnit);
        } else {
            query.setParameter("ulSerialNumber", ulSerialNumber);
            query.setParameter("businessUnit", businessUnit);
        }
        return (String)query.uniqueResult();
    }
    
    private String getDeviceApproved(String businessUnit, String snOrSnPn, String ulPartNumber, String ulSerialNumber) throws Exception{
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        if ("P".equals(snOrSnPn)){
            sql.append("SELECT DEVICE_APPROVED \n");
            sql.append("FROM SN_UPPER_LEVEL \n");
            sql.append("WHERE (UL_SERIAL_NUMBER = :ulSerialNumber) \n");
            sql.append("AND (UL_PART_NUMBER = :ulPartNumber) \n");
            sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
            sql.append("AND (R_STATUS = 'A') \n");
        } else {
            sql.append("SELECT IS_CONFIG_COMPLETE, DEVICE_APPROVED \n");
            sql.append("FROM SN_UPPER_LEVEL \n");
            sql.append("WHERE (UL_SERIAL_NUMBER = :ulSerialNumber) \n");
            sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
            sql.append("and (R_STATUS = 'A') \n");
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        if ("P".equals(snOrSnPn)){
            query.setParameter("ulSerialNumber", ulSerialNumber);
            query.setParameter("ulPartNumber", ulPartNumber);
            query.setParameter("businessUnit", businessUnit);
        } else {
            query.setParameter("ulSerialNumber", ulSerialNumber);
            query.setParameter("businessUnit", businessUnit);
        }
        return (String)query.uniqueResult();
    }
}
