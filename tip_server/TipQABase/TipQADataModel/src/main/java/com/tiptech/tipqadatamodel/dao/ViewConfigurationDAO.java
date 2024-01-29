//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.AsBuiltLlInfoDTO;
import com.tiptech.tipqadatamodel.dto.AsBuiltUlInfoDTO;
import com.tiptech.tipqadatamodel.dto.ViewConfigurationDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import org.apache.commons.lang3.StringUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "ViewConfigurationDAO")
@Transactional
public class ViewConfigurationDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(ViewConfigurationDAO.class);
    
    @Autowired BusinessUnitDAO businessUnitDAO;

    public List<ViewConfigurationDTO> getViewConfig(String businessUnit, String partNumber, String serialNumber, String workOrder, String substWorkOrder, String snUniqueOrSnPn, Boolean showAllNC, Boolean includeNC, String ulLotCode, Boolean isSerialised) throws Exception {
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT * \n");
        sql.append("FROM SN_UPPER_LEVEL \n");
        sql.append("WHERE UL_PART_NUMBER = :partNumber \n");
        sql.append("AND BUSINESS_UNIT = :businessUnit \n");
        sql.append("AND R_STATUS = 'A' \n");
        if (serialNumber == null) {//If serial number is blank:
            sql.append("AND ((UL_SERIAL_NUMBER IS NULL) OR (UL_SERIAL_NUMBER = '')) \n");
            if (workOrder != null) { //If serial number is blank, but work order is not blank:
                sql.append("AND WORK_ORDER = :workOrder \n");
            }  
            if (ulLotCode != null) {//If serial number AND work order are blank:
                sql.append("AND UL_LOT_CODE = :ulLotCode \n");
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
        if (serialNumber != null) {
            query.setParameter("serialNumber", serialNumber);
        }
        if (serialNumber == null && ulLotCode != null) {
            query.setParameter("ulLotCode", ulLotCode);
        }
        if (serialNumber == null && workOrder != null) {
            query.setParameter("workOrder", workOrder);
        }
        query.addEntity(SnUpperLevel.class);
        //Execute query and get response:
        List<SnUpperLevel> queryResponseList = query.list();
        List<ViewConfigurationDTO> viewResponse = new ArrayList();
        for (SnUpperLevel item : queryResponseList) {
            viewResponse.addAll(
                    loadSerialConfigData(
                            item.getUlsn(),
                            (long) 0,
                            item.getUlSerialNumber(),
                            item.getUlPartNumber(),
                            item.getUlLotCode(),
                            item.getUlHeatCode(),
                            item.getWorkOrder(),
                            "",
                            "",
                            businessUnit,
                            snUniqueOrSnPn,
                            showAllNC,
                            includeNC,
                            substWorkOrder, 
                            (long) 1));
        }
        return viewResponse;
    }

    public List<ViewConfigurationDTO> loadSerialConfigData(Long ulsn, Long parentUlsn, String serialNumber, String partNumber, String upperLotCode, String upperHeatCode, String workOrder, String refDesign, String receiverNumber, String businessUnit, String snOrSnPn, Boolean showAllNC, Boolean includeNC, String substWorkOrder, long levelNumber) throws Exception {
        List<ViewConfigurationDTO> response = new ArrayList();

        //String isConfigComplete = getIsConfigComplete(businessUnit, snOrSnPn, partNumber, serialNumber);
        //String deviceApproved = getDeviceApproved(businessUnit, snOrSnPn, partNumber, serialNumber);
        ViewConfigurationDTO record = new ViewConfigurationDTO();
        record.setUlsn(ulsn);
        record.setLotCode(upperLotCode);
        record.setHeatCode(upperHeatCode);
        record.setLlRefDesignator(refDesign);
        record.setParentUlsn(parentUlsn);
        record.setSerialNumber(serialNumber);
        record.setPartNumber(partNumber);
        record.setIsConfigComplete(getIsConfigComplete(businessUnit, snOrSnPn, partNumber, serialNumber));
        record.setLevelNumber(levelNumber++);
        response.add(record);

        if (includeNC) {//If request is to include NC data:
            //Add nonconformance data to the response.
            response.addAll(getNonconformanceData(ulsn, businessUnit, serialNumber, partNumber, workOrder, substWorkOrder, upperLotCode, upperHeatCode, receiverNumber, snOrSnPn, includeNC, showAllNC));
        }

        //Combine these two. 
        String iUlsn = getIUlsn(businessUnit, serialNumber, partNumber, workOrder, substWorkOrder, upperLotCode);
        String iUlRev = getIUlRev(businessUnit, serialNumber, partNumber, workOrder, substWorkOrder, upperLotCode);

        //Create new query:
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();
        sql = new StringBuilder(2048);
        sql.append("SELECT SN_LOWER_LEVEL.LLSN, (SELECT DISTINCT SN_UPPER_LEVEL.ULSN AS NEW_ULSN \n");
        sql.append("  FROM SN_UPPER_LEVEL \n");
        sql.append("  WHERE (SN_UPPER_LEVEL.R_STATUS = 'A') \n");
        sql.append("  AND SN_UPPER_LEVEL.UL_PART_NUMBER = SN_LOWER_LEVEL.LL_PART_NUMBER \n");
        sql.append("  AND SN_UPPER_LEVEL.UL_SERIAL_NUMBER = SN_LOWER_LEVEL.LL_SERIAL_NUMBER \n");
        sql.append("  AND SN_UPPER_LEVEL.UL_REV = SN_LOWER_LEVEL.UL_REV  \n");
        sql.append("  AND SN_UPPER_LEVEL.BUSINESS_UNIT = SN_LOWER_LEVEL.BUSINESS_UNIT) AS NEW_ULSN, \n");
        sql.append("SN_LOWER_LEVEL.LL_SERIAL_NUMBER, SN_LOWER_LEVEL.LL_PART_NUMBER, SN_LOWER_LEVEL.LOT_CODE, SN_LOWER_LEVEL.HEAT_CODE, SN_LOWER_LEVEL.WORK_ORDER, SN_LOWER_LEVEL.LL_REF_DESIGNATOR, SN_LOWER_LEVEL.RECEIVER_NUMBER \n");
        sql.append("FROM SN_LOWER_LEVEL \n");
        sql.append("WHERE (SN_LOWER_LEVEL.LL_ULSN = :iUlsn) \n");
        sql.append("AND (SN_LOWER_LEVEL.UL_REV = :iUlRev) \n");
        sql.append("AND (SN_LOWER_LEVEL.BUSINESS_UNIT = :businessUnit) \n");
        sql.append("ORDER BY SN_LOWER_LEVEL.LL_ORDER \n");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("iUlsn", iUlsn);
        query.setParameter("iUlRev", iUlRev);
        
//        What is NEW_ULSN used for and how is it different than iUlsn?  Also the new_ulsn subquery is not NSTC compatible.  
        
        List<Object[]> queryResultList = query.list();
        for (Object[] queryResult : queryResultList) {
            long newUlsn = (queryResult[1] != null) ? ((BigDecimal) queryResult[1]).longValue() : 0;
            if (newUlsn == 0) {
                newUlsn = (queryResult[0] != null) ? ((BigDecimal) queryResult[0]).longValue() : 0;
            }
            String tmpSerialNumber = (String) queryResult[2];
            String tmpPartNumber = (String) queryResult[3];
            String tmpLotCode = (String) queryResult[4];
            String tmpHeatCode = (String) queryResult[5];
            String tmpWorkOrder = (String) queryResult[6];
            String tmpRefDesignator = (String) queryResult[7];
            String tmpReceiverNumber = (String) queryResult[8];
            response.addAll(loadSerialConfigData(newUlsn,
                    ulsn,
                    tmpSerialNumber,
                    tmpPartNumber,
                    tmpLotCode,
                    tmpHeatCode,
                    tmpWorkOrder,
                    tmpRefDesignator,
                    tmpReceiverNumber,
                    businessUnit,
                    snOrSnPn,
                    showAllNC,
                    includeNC,
                    substWorkOrder,
                    levelNumber
            ));
        }
        return response;
    }

    public Long getMaxUlsn() throws Exception {
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT MAX(ULSN) AS MaxULSN \n");
        sql.append("FROM SN_UPPER_LEVEL \n");
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        long value = ((Number) query.uniqueResult()).longValue();
        return value;
    }

    private List<ViewConfigurationDTO> getNonconformanceData(Long ulsn, String businessUnit, String serialNumber, String partNumber, String workOrder, String substWorkOrder, String upperLotCode, String upperHeatCode, String receiverNumber, String snOrSnPn, Boolean includeNC, Boolean showAllNC) throws Exception {
        List<ViewConfigurationDTO> response = new ArrayList();
        Long maxUlsn = getMaxUlsn();
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        List<Object[]> queryResultList = null;
        if (serialNumber != null || (serialNumber == null && workOrder == null)) {
            queryResultList = queryBasedOnSNandPN(businessUnit, serialNumber, partNumber, snOrSnPn, session);
            if (queryResultList.size() > 0) {
                response = setResponseObject(queryResultList, maxUlsn, ulsn, businessUnit, serialNumber, partNumber, snOrSnPn);
                return response;
            }
        } else if (serialNumber == null && workOrder != null) {
            queryResultList = queryBasedOnPNandWO(businessUnit, partNumber, workOrder, session);

            if (queryResultList.size() > 0) {
                response = setResponseObject(queryResultList, maxUlsn, ulsn, businessUnit, serialNumber, partNumber, snOrSnPn);
                return response;
            }
        }
        if (showAllNC) {
            if (serialNumber == null && workOrder != null) {
                queryResultList = getRecordsForAllNCwithPNandWO(businessUnit, partNumber, workOrder, session);
                if (queryResultList.size() > 0) {
                    response = setResponseObject(queryResultList, maxUlsn, ulsn, businessUnit, serialNumber, partNumber, snOrSnPn);
                    return response;
                }
            }
            if (serialNumber == null && receiverNumber != null) {
                queryResultList = getRecordsForAllNCwithPNandRN(businessUnit, partNumber, receiverNumber, session);
                if (queryResultList.size() > 0) {
                    response = setResponseObject(queryResultList, maxUlsn, ulsn, businessUnit, serialNumber, partNumber, snOrSnPn);
                    return response;
                }
            }
            if (serialNumber == null && upperLotCode != null) {
                queryResultList = getRecordsForAllNCwithPNandLC(businessUnit, partNumber, upperLotCode, session);
                if (queryResultList.size() > 0) {
                    response = setResponseObject(queryResultList, maxUlsn, ulsn, businessUnit, serialNumber, partNumber, snOrSnPn);
                    return response;
                }
            }
            if (serialNumber == null && upperHeatCode != null) {
                queryResultList = getRecordsForAllNCwithPNandHC(businessUnit, partNumber, upperHeatCode, session);
                if (queryResultList.size() > 0) {
                    response = setResponseObject(queryResultList, maxUlsn, ulsn, businessUnit, serialNumber, partNumber, snOrSnPn);
                    return response;
                }
            }
        }

        return response;
    }

    public String getIsConfigComplete(String businessUnit, String snOrSnPn, String ulPartNumber, String ulSerialNumber) throws Exception {
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        if ("P".equals(snOrSnPn)) {
            sql.append("SELECT IS_CONFIG_COMPLETE \n");
            sql.append("FROM SN_UPPER_LEVEL \n");
            sql.append("WHERE (UL_SERIAL_NUMBER = :ulSerialNumber) \n");
            sql.append("AND (UL_PART_NUMBER = :ulPartNumber) \n");
            sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
            sql.append("AND (R_STATUS = 'A') \n");
        } else {
            sql.append("SELECT IS_CONFIG_COMPLETE \n");
            sql.append("FROM SN_UPPER_LEVEL \n");
            sql.append("WHERE (UL_SERIAL_NUMBER = :ulSerialNumber) \n");
            sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
            sql.append("and (R_STATUS = 'A') \n");
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        if ("P".equals(snOrSnPn)) {
            query.setParameter("ulSerialNumber", ulSerialNumber);
            query.setParameter("ulPartNumber", ulPartNumber);
            query.setParameter("businessUnit", businessUnit);
        } else {
            query.setParameter("ulSerialNumber", ulSerialNumber);
            query.setParameter("businessUnit", businessUnit);
        }
        return (String) query.uniqueResult();
    }

    public String getDeviceApproved(String businessUnit, String snOrSnPn, String ulPartNumber, String ulSerialNumber) throws Exception {
        //Build the query string:
        StringBuilder sql = new StringBuilder(2048);
        if ("P".equals(snOrSnPn)) {
            sql.append("SELECT DEVICE_APPROVED \n");
            sql.append("FROM SN_UPPER_LEVEL \n");
            sql.append("WHERE (UL_SERIAL_NUMBER = :ulSerialNumber) \n");
            sql.append("AND (UL_PART_NUMBER = :ulPartNumber) \n");
            sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
            sql.append("AND (R_STATUS = 'A') \n");
        } else {
            sql.append("SELECT DEVICE_APPROVED \n");
            sql.append("FROM SN_UPPER_LEVEL \n");
            sql.append("WHERE (UL_SERIAL_NUMBER = :ulSerialNumber) \n");
            sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
            sql.append("and (R_STATUS = 'A') \n");
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        if ("P".equals(snOrSnPn)) {
            query.setParameter("ulSerialNumber", ulSerialNumber);
            query.setParameter("ulPartNumber", ulPartNumber);
            query.setParameter("businessUnit", businessUnit);
        } else {
            query.setParameter("ulSerialNumber", ulSerialNumber);
            query.setParameter("businessUnit", businessUnit);
        }
        return (String) query.uniqueResult();
    }

    private String getIUlsn(String businessUnit, String serialNumber, String partNumber, String workOrder, String substWorkOrder, String upperLotCode) throws Exception {
        //Create new query:
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT ULSN \n");
        sql.append("FROM SN_UPPER_LEVEL \n");
        sql.append("WHERE (R_STATUS = 'A') \n");
        sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
        sql.append("AND (UL_PART_NUMBER = :partNumber) \n");
        if (serialNumber == null) {
            sql.append("AND ((UL_SERIAL_NUMBER IS NULL) OR (UL_SERIAL_NUMBER = '')) \n");
            if (!isNull(upperLotCode)) {
                sql.append("AND (UL_LOT_CODE = :upperLotCode) \n");
            }
            if (workOrder != null) {
                sql.append("AND WORK_ORDER = :workOrder \n");
            }
        } else {
            sql.append("and (UL_SERIAL_NUMBER = :serialNumber) \n");
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        if (sql.toString().contains("serialNumber")) {
            query.setParameter("serialNumber", serialNumber);
        }
        if (sql.toString().contains("businessUnit")) {
            query.setParameter("businessUnit", businessUnit);
        }
        if (sql.toString().contains("partNumber")) {
            query.setParameter("partNumber", partNumber);
        }
        if (sql.toString().contains("workOrder")) {
            query.setParameter("workOrder", workOrder);
        }
        if (sql.toString().contains("upperLotCode")) {
            query.setParameter("upperLotCode", upperLotCode);
        }
        if (sql.toString().contains("upperLotCode")) {
            query.setParameter("upperLotCode", upperLotCode);
        }
        List<Object> tmpQueryResult = query.list();
        Object queryResult = tmpQueryResult.size() > 0 ? tmpQueryResult.get(0) : null;
        String ulsn = (queryResult != null) ? ((BigDecimal) queryResult).toString() : "0";
        return ulsn;
    }

    private String getIUlRev(String businessUnit, String serialNumber, String partNumber, String workOrder, String substWorkOrder, String upperLotCode) throws Exception {
        //Create new query:
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT UL_REV \n");
        sql.append("FROM SN_UPPER_LEVEL \n");
        sql.append("WHERE (R_STATUS = 'A') \n");
        sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
        sql.append("AND (UL_PART_NUMBER = :partNumber) \n");
        if (serialNumber == null) {
            sql.append("AND ((UL_SERIAL_NUMBER IS NULL) OR (UL_SERIAL_NUMBER = '')) \n");
            if (!isNull(upperLotCode)) {
                sql.append("AND (UL_LOT_CODE = :upperLotCode) \n");
            }
            if (workOrder != null) {
                sql.append("AND WORK_ORDER = :workOrder \n");
            }
        } else {
            sql.append("and (UL_SERIAL_NUMBER = :serialNumber) \n");
        }
        //Get current session and create query:
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        //Add parameters in:
        if (sql.toString().contains("serialNumber")) {
            query.setParameter("serialNumber", serialNumber);
        }
        if (sql.toString().contains("businessUnit")) {
            query.setParameter("businessUnit", businessUnit);
        }
        if (sql.toString().contains("partNumber")) {
            query.setParameter("partNumber", partNumber);
        }
        if (sql.toString().contains("workOrder")) {
            query.setParameter("workOrder", workOrder);
        }
        if (sql.toString().contains("upperLotCode")) {
            query.setParameter("upperLotCode", upperLotCode);
        }
        if (sql.toString().contains("upperLotCode")) {
            query.setParameter("upperLotCode", upperLotCode);
        }
        List<Object> tmpQueryResult = query.list();
        Object queryResult = tmpQueryResult.size() > 0 ? tmpQueryResult.get(0) : null;
        String ulRev = (queryResult != null) ? ((BigDecimal) queryResult).toString() : "0";
        return ulRev;
    }

    private List<Object[]> queryBasedOnSNandPN(String businessUnit, String serialNumber, String partNumber, String snOrSnPn, Session session) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT N.NCSN, N.NCNUMBER, N.NC_STATUS \n");
        //sql.append("SELECT NSM.SN, N.NCSN, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_TYPE, N.NC_TYPE_REV, N.NC_DATE_CLS, N.NC_PN, N.NCNUMBER, N.NC_STATUS, N.NC_WHO_RESP, N.BUSINESS_UNIT, 'F' AS NC_OPEN_NOT_UNIQUE \n");
        sql.append("FROM NONCONFORM N, NC_SERIAL_MASTER NSM \n");
        if ("P".equals(snOrSnPn)) {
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
        SQLQuery query = session.createSQLQuery(sql.toString());
        if (sql.toString().contains("serialNumber")) {
            query.setParameter("serialNumber", serialNumber);
        }
        if (sql.toString().contains("businessUnit")) {
            query.setParameter("businessUnit", businessUnit);
        }
        if (sql.toString().contains("partNumber")) {
            query.setParameter("partNumber", partNumber);
        }

        List<Object[]> queryResultList = query.list();

        return queryResultList;
    }

    private List<Object[]> queryBasedOnPNandWO(String businessUnit, String partNumber, String workOrder, Session session) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT N.NCSN, N.NCNUMBER, N.NC_STATUS \n");
        //sql.append("SELECT N.NCSN, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_TYPE, N.NC_TYPE_REV, N.WORK_ORDER, N.NC_DATE_CLS, N.NC_PN, N.NCNUMBER, N.NC_STATUS, N.NC_WHO_RESP, N.BUSINESS_UNIT, 'F' AS NC_OPEN_NOT_UNIQUE \n");
        sql.append("FROM NONCONFORM N, G_WORK_ORDERS GWO \n");
        sql.append("WHERE (GWO.WORK_ORDER = :workOrder) \n");
        sql.append("AND (GWO.ORDER_QTY = 1) \n");
        sql.append("AND (N.WORK_ORDER = GWO.WORK_ORDER) \n");
        sql.append("AND (N.BUSINESS_UNIT = GWO.BUSINESS_UNIT) \n");
        sql.append("AND (N.NC_STATUS <> 'VD') \n");
        sql.append("AND (N.BUSINESS_UNIT = :businessUnit) \n");
        sql.append("AND (N.NC_PN = :partNumber) \n");
        SQLQuery query = session.createSQLQuery(sql.toString());

        if (sql.toString().contains("businessUnit")) {
            query.setParameter("businessUnit", businessUnit);
        }
        if (sql.toString().contains("partNumber")) {
            query.setParameter("partNumber", partNumber);
        }
        if (sql.toString().contains("workOrder")) {
            query.setParameter("workOrder", workOrder);
        }
        List<Object[]> queryResultList = query.list();

        return queryResultList;
    }

    private List<Object[]> getRecordsForAllNCwithPNandWO(String businessUnit, String partNumber, String workOrder, Session session) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT NCSN, NCNUMBER, NC_STATUS \n");
        //sql.append("SELECT NCSN, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, NC_TYPE, NC_TYPE_REV, WORK_ORDER, NC_DATE_CLS, NC_PN, NCNUMBER, NC_STATUS, NC_WHO_RESP, BUSINESS_UNIT, 'T' AS NC_OPEN_NOT_UNIQUE \n");
        sql.append("FROM NONCONFORM \n");
        sql.append("WHERE (WORK_ORDER = :workOrder) \n");
        sql.append("AND (NC_STATUS <> 'VD') \n");
        sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
        sql.append("AND (NC_PN = :partNumber) \n");
        SQLQuery query = session.createSQLQuery(sql.toString());

        if (sql.toString().contains("businessUnit")) {
            query.setParameter("businessUnit", businessUnit);
        }
        if (sql.toString().contains("partNumber")) {
            query.setParameter("partNumber", partNumber);
        }
        if (sql.toString().contains("workOrder")) {
            query.setParameter("workOrder", workOrder);
        }
        List<Object[]> queryResultList = query.list();

        return queryResultList;
    }

    private List<Object[]> getRecordsForAllNCwithPNandRN(String businessUnit, String partNumber, String receiverNumber, Session session) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT NCSN, NCNUMBER, NC_STATUS \n");
        //sql.append("SELECT NCSN, OPERATION_CODE, STEP_ORDER, STEP_ORDER_SUB, NC_TYPE, NC_TYPE_REV, WORK_ORDER, NC_DATE_CLS, NC_PN, NCNUMBER, NC_STATUS, NC_WHO_RESP, BUSINESS_UNIT, 'T' AS NC_OPEN_NOT_UNIQUE \n");
        sql.append("FROM NONCONFORM \n");
        sql.append("WHERE (NC_REC_NUM = :receiverNumber) \n");
        sql.append("AND (NC_STATUS <> 'VD') \n");
        sql.append("AND (BUSINESS_UNIT = :businessUnit) \n");
        sql.append("AND (NC_PN = :partNumber) \n");
        SQLQuery query = session.createSQLQuery(sql.toString());

        if (sql.toString().contains("businessUnit")) {
            query.setParameter("businessUnit", businessUnit);
        }
        if (sql.toString().contains("partNumber")) {
            query.setParameter("partNumber", partNumber);
        }
        if (sql.toString().contains("receiverNumber")) {
            query.setParameter("receiverNumber", receiverNumber);
        }

        List<Object[]> queryResultList = query.list();

        return queryResultList;
    }

    private List<Object[]> getRecordsForAllNCwithPNandLC(String businessUnit, String partNumber, String upperLotCode, Session session) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT N.NCSN, N.NCNUMBER, N.NC_STATUS \n");
        //sql.append("SELECT NSM.SN, N.NCSN, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_TYPE, N.NC_TYPE_REV, N.NC_DATE_CLS, N.NC_PN, N.NCNUMBER, N.NC_STATUS, N.NC_WHO_RESP, N.BUSINESS_UNIT, 'T' AS NC_OPEN_NOT_UNIQUE \n");
        sql.append("FROM NONCONFORM N, NC_SERIAL_MASTER NSM \n");
        sql.append("WHERE (NSM.LOT_CODE = :upperLotCode) \n");
        sql.append("AND (N.NCSN = NSM.NCSN) \n");
        sql.append("AND (N.BUSINESS_UNIT = NSM.BUSINESS_UNIT) \n");
        sql.append("AND (N.NC_STATUS <> 'VD') \n");
        sql.append("AND (N.BUSINESS_UNIT = :businessUnit) \n");
        sql.append("AND (N.NC_PN = :partNumber) \n");
        SQLQuery query = session.createSQLQuery(sql.toString());

        if (sql.toString().contains("businessUnit")) {
            query.setParameter("businessUnit", businessUnit);
        }
        if (sql.toString().contains("partNumber")) {
            query.setParameter("partNumber", partNumber);
        }
        if (sql.toString().contains("upperLotCode")) {
            query.setParameter("upperLotCode", upperLotCode);
        }
        System.out.println("QUERY" + sql.toString());
        List<Object[]> queryResultList = query.list();

        return queryResultList;
    }

    private List<Object[]> getRecordsForAllNCwithPNandHC(String businessUnit, String partNumber, String upperHeatCode, Session session) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append("SELECT N.NCSN, N.NCNUMBER, N.NC_STATUS \n");
        //sql.append("SELECT NSM.SN, N.NCSN, N.OPERATION_CODE, N.STEP_ORDER, N.STEP_ORDER_SUB, N.NC_TYPE, N.NC_TYPE_REV, N.NC_DATE_CLS, N.NC_PN, N.NCNUMBER, N.NC_STATUS, N.NC_WHO_RESP, N.BUSINESS_UNIT, 'T' AS NC_OPEN_NOT_UNIQUE \n");
        sql.append("FROM NONCONFORM N, NC_SERIAL_MASTER NSM \n");
        sql.append("WHERE (NSM.HEAT_CODE = :heatCode) \n");
        sql.append("AND (N.NCSN = NSM.NCSN) \n");
        sql.append("AND (N.BUSINESS_UNIT = NSM.BUSINESS_UNIT) \n");
        sql.append("AND (N.NC_STATUS <> 'VD') \n");
        sql.append("AND (N.BUSINESS_UNIT = :businessUnit) \n");
        sql.append("AND (N.NC_PN = :partNumber) \n");
        SQLQuery query = session.createSQLQuery(sql.toString());

        if (sql.toString().contains("businessUnit")) {
            query.setParameter("businessUnit", businessUnit);
        }
        if (sql.toString().contains("partNumber")) {
            query.setParameter("partNumber", partNumber);
        }
        if (sql.toString().contains("heatCode")) {
            query.setParameter("heatCode", upperHeatCode);
        }

        List<Object[]> queryResultList = query.list();

        return queryResultList;
    }

    private List<ViewConfigurationDTO> setResponseObject(List<Object[]> queryResultList, Long maxUlsn, Long ulsn, String businessUnit, String serialNumber, String partNumber, String snOrSnPn) throws Exception {
        List<ViewConfigurationDTO> response = new ArrayList();
        for (Object[] queryResult : queryResultList) {
            ViewConfigurationDTO record = new ViewConfigurationDTO();
            long ncsn = (queryResult[0] != null) ? ((BigDecimal) queryResult[0]).longValue() : 0;
            String ncnumber = (String) queryResult[1];
            String ncStatus = (String) queryResult[2];
            record.setUlsn(ncsn + maxUlsn);
            record.setParentUlsn(ulsn);
            record.setSerialNumber("NONCONFORM");
            record.setNcnumber(ncnumber);
            record.setNcStatus(ncStatus);
            record.setIsConfigComplete(getIsConfigComplete(businessUnit, snOrSnPn, partNumber, serialNumber));
            response.add(record);
        }
        return response;
    }
    
    public AsBuiltUlInfoDTO getAsBuiltReportUlInfo(Session session, List<String> buList, String partNumber, String serialNumber, String workOrder, String lotCode) throws Exception {
        AsBuiltUlInfoDTO ulDto = null;

        String sn = serialNumber;
        if ( StringUtils.isEmpty(serialNumber) || "null".equals(serialNumber)) {
            sn = null;
        }
        
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT UL.UL_SERIAL_NUMBER, \n");
        sql.append("UL.UL_PART_NUMBER, \n");
        sql.append("UL.UL_PART_REV, \n");
        if ( sn != null ) {
            sql.append("SA.CUST_SERIAL_NUMBER, \n");
        } else {
            sql.append("'' AS CUST_SERIAL_NUMBER, \n");
        }
        sql.append("IM.PART_DESC, \n");
        sql.append("IM.PART_DESC2, \n");
        sql.append("UL.ULSN, \n");
        sql.append("UL.UL_REV \n");
        sql.append("FROM SN_UPPER_LEVEL UL \n");
        sql.append("INNER JOIN G_ITEM_MASTER IM ON IM.PART_NUMBER = UL.UL_PART_NUMBER AND IM.BUSINESS_UNIT IN ( :buList ) \n");
        if ( sn != null ) {
            sql.append("LEFT JOIN G_SERIAL_ASSIGN SA ON SA.PART_NUMBER = UL.UL_PART_NUMBER AND SA.BUSINESS_UNIT = UL.BUSINESS_UNIT AND SA.SERIALNUM = UL.UL_SERIAL_NUMBER \n");
        }
        sql.append("WHERE UL.UL_PART_NUMBER = :partNumber  \n");
        sql.append("AND UL.BUSINESS_UNIT = :businessUnit  \n");
        sql.append("AND UL.R_STATUS = 'A'  \n");
        if ( sn != null ) {
            sql.append("AND UL.UL_SERIAL_NUMBER = :serialNumber  \n");
        } else {
            sql.append("AND (UL_SERIAL_NUMBER IS NULL OR UL_SERIAL_NUMBER = '') \n");
            if ( StringUtils.isNotEmpty(workOrder) ) {
                sql.append("AND UL.WORK_ORDER = :workOrder \n");
            }
            if ( StringUtils.isNotEmpty(lotCode) ) {
                sql.append("AND UL.UL_LOT_CODE = :lotCode \n");
            }
        }

        logger.debug("getAsBuiltReportUlInfo query: " + sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        //Add parameters in:
        query.setParameter("businessUnit", buList.get(0));
        query.setParameter("partNumber", partNumber);
        query.setParameterList("buList", buList);
        if (sn != null) {
            query.setParameter("serialNumber", sn);
        }
        if (sn == null && lotCode != null) {
            query.setParameter("lotCode", lotCode);
        }
        if (sn == null && workOrder != null) {
            query.setParameter("workOrder", workOrder);
        }
        //Execute query and get response:
        List<Object[]> queryResponseList = query.list();
        
        if (queryResponseList != null && !queryResponseList.isEmpty()) {
            Object[] items = queryResponseList.get(0);
            
            ulDto = new AsBuiltUlInfoDTO();
            
            ulDto.setUlSerialNumber((String) items[0]);
            ulDto.setUlPartNumber((String) items[1]);
            ulDto.setUlPartRev((String) items[2]);
            ulDto.setCustSerialNum((String) items[3]);
            String desc = (String) items[4];
            String desc2 = (String) items[5];
            String concatenated = StringHelper.getConcatenatedString(desc, desc2);
            ulDto.setPartDescription(concatenated);
            
            long ulsn = ((Number)items[6]).longValue();
            ulDto.setUlsn(ulsn);
            BigDecimal ulRev = (BigDecimal) items[7];
            ulDto.setUlRev(ulRev);
            
        }
        
        return ulDto;
    }
    
    public void getAsBuiltChildren(Session session, long ulsn, BigDecimal ulRev, List<String> buList, List<AsBuiltLlInfoDTO> list, int level) {
        StringBuilder sql = new StringBuilder(2048);
        sql.append(" SELECT SN_LOWER_LEVEL.LLSN, \n");
        sql.append(" SN_UPPER_LEVEL.ULSN AS NEW_ULSN,  \n");
        sql.append("SN_LOWER_LEVEL.LL_SERIAL_NUMBER, ");
        sql.append("SN_LOWER_LEVEL.LL_PART_NUMBER, ");
        sql.append("SN_UPPER_LEVEL.UL_REV, ");
        sql.append("SN_LOWER_LEVEL.LL_REF_DESIGNATOR, \n");
        sql.append("SN_LOWER_LEVEL.LL_DESIGN_REVISION, ");
        sql.append("SN_LOWER_LEVEL.LL_PART_REVISION, ");
        sql.append("IM.PART_DESC, ");
        sql.append("IM.PART_DESC2 \n");
        sql.append("FROM SN_LOWER_LEVEL \n");
        sql.append(" INNER JOIN G_ITEM_MASTER IM ON IM.PART_NUMBER = SN_LOWER_LEVEL.LL_PART_NUMBER AND IM.BUSINESS_UNIT IN ( :buList ) \n");
        sql.append(" LEFT JOIN SN_UPPER_LEVEL SN_UPPER_LEVEL ON ( \n");
        sql.append(" 	SN_UPPER_LEVEL.R_STATUS = 'A' AND  \n");
        sql.append("   	SN_UPPER_LEVEL.UL_PART_NUMBER = SN_LOWER_LEVEL.LL_PART_NUMBER  \n");
        sql.append("   	AND SN_UPPER_LEVEL.UL_SERIAL_NUMBER = SN_LOWER_LEVEL.LL_SERIAL_NUMBER  \n");
        sql.append("   	AND SN_UPPER_LEVEL.BUSINESS_UNIT = SN_LOWER_LEVEL.BUSINESS_UNIT) \n");
        sql.append("WHERE (SN_LOWER_LEVEL.LL_ULSN = :iUlsn) \n");
        sql.append("AND (SN_LOWER_LEVEL.UL_REV = :iUlRev) \n");
        sql.append("AND (SN_LOWER_LEVEL.BUSINESS_UNIT = :businessUnit) \n");
        sql.append("ORDER BY SN_LOWER_LEVEL.LL_ORDER \n");
        
        logger.debug(sql.toString());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("businessUnit", buList.get(0));
        query.setParameterList("buList", buList);
        query.setParameter("iUlsn", ulsn);
        query.setParameter("iUlRev", ulRev);
        
        List<Object[]> queryResults = query.list();
        
        for ( Object[] item : queryResults) {
            AsBuiltLlInfoDTO dto = new AsBuiltLlInfoDTO();
            
            dto.setLevel(level);
            dto.setLlsn( ((BigDecimal)item[0]).longValue() );
            Long newUlsn = (item[1] != null ? ((BigDecimal)item[1]).longValue() : null);
            dto.setSerialNumber((String) item[2]);
            dto.setPartNumber((String) item[3]);
            BigDecimal newUlRev = (item[4] != null ? (BigDecimal)item[4] : null);
            dto.setRefDesignator((String)item[5]);
            dto.setDesignRevision((String)item[6]);
            dto.setPartRevision((String)item[7]);
            String desc = (String) item[8];
            String desc2 = (String) item[9];
            String concatenated = StringHelper.getConcatenatedString(desc, desc2);
            dto.setDescription(concatenated);
            
            list.add(dto);
            
            if (newUlsn != null && newUlsn > 0) {
                getAsBuiltChildren(session, newUlsn, newUlRev, buList, list, level + 1);
            }
            
        }
        
        return;
    }
}
