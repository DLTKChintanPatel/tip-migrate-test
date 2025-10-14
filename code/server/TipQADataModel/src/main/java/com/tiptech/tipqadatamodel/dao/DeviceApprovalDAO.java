// LINT_TAG 482067E36B19560B1442DAD6755DADE3B4B06715A46E513FC3A330C28680B370
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrderOperationSteps;
import com.tiptech.tipqadatamodel.domain.SnLowerLevel;
import com.tiptech.tipqadatamodel.domain.SnTransHist;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalCorrectDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalIpRecordDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalNonconformDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRequestDTO;
import com.tiptech.tipqadatamodel.dto.DeviceApprovalRiRecordDTO;
import com.tiptech.tipqadatamodel.dto.GWorkOrderStepRoutingDTO;
import com.tiptech.tipqadatamodel.dto.SnSetupDTO;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;

/**
 *
 * @author rjw
 */
@Repository(value = "DeviceApprovalDAO")
@Transactional
public class DeviceApprovalDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;

    final static Logger logger = LogManager.getLogger(DeviceApprovalDAO.class);

    private static boolean nullOrEmpty(String s) {
        return s == null || s.isEmpty();
    }

//    public DeviceApprovalResponseDTO getDeviceApproval(DeviceApprovalRequestDTO aRequest) throws SQLException {
    public SnUpperLevel getSnUpperLevel(DeviceApprovalRequestDTO aRequest, boolean isNested, SnSetupDTO snSetup) throws SQLException {
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();
        List<GroupQueryCondition> groupQueryConditionList = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ulPartNumber", aRequest.getPartNumber()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", aRequest.getBusinessUnit()));
        conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", "A"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ulSerialNumber"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_ASC, "ulPartNumber"));


        // We do actually need to check for (field = "" or field is null), as
        //  some places may have either value.
        if (nullOrEmpty(aRequest.getSerialNumber())) {
            GroupQueryCondition grpQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
            grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL,"ulSerialNumber", null));
            grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ,"ulSerialNumber", ""));
            groupQueryConditionList.add(grpQueryCondition);
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "ulSerialNumber", aRequest.getSerialNumber()));
        }
        // Only check WO if it's the root Upperlevel, or there is no serial
        if (!isNested || nullOrEmpty(aRequest.getSerialNumber())) {
            if (!isNested && nullOrEmpty(aRequest.getOrderNum())) {
                GroupQueryCondition grpQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL,"workOrder", null));
                grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ,"workOrder", ""));
                grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ,"workOrder", snSetup.getSubstWorkOrder()));
                groupQueryConditionList.add(grpQueryCondition);
            } else if(aRequest.getIsSerialised()) {
                conditions.add(new QueryCondition(ConditionType.EQ, "workOrder", aRequest.getOrderNum()));
            }
        }
        if (nullOrEmpty(aRequest.getSerialNumber())) {
            if (nullOrEmpty(aRequest.getHeatCode())) {
                GroupQueryCondition grpQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL,"ulHeatCode", null));
                grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ,"ulHeatCode", ""));
                groupQueryConditionList.add(grpQueryCondition);
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ulHeatCode", aRequest.getHeatCode()));
            }
            if (nullOrEmpty(aRequest.getDateCode())) {
                GroupQueryCondition grpQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL,"ulDateCode", null));
                grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ,"ulDateCode", ""));
                groupQueryConditionList.add(grpQueryCondition);
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ulDateCode", aRequest.getDateCode()));
            }
            if (nullOrEmpty(aRequest.getLotCode())) {
                GroupQueryCondition grpQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL,"ulLotCode", null));
                grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ,"ulLotCode", ""));
                groupQueryConditionList.add(grpQueryCondition);
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ulLotCode", aRequest.getLotCode()));
            }
            if (nullOrEmpty(aRequest.getTraceCode())) {
                GroupQueryCondition grpQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL,"ulTraceCode", null));
                grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ,"ulTraceCode", ""));
                groupQueryConditionList.add(grpQueryCondition);
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "ulTraceCode", aRequest.getTraceCode()));
            }
            if (nullOrEmpty(aRequest.getInventoryItemNumber())) {
                GroupQueryCondition grpQueryCondition = new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>());
                grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.NULL,"inventoryItemNumber", null));
                grpQueryCondition.addConditionToTheGroup(new QueryCondition(ConditionType.EQ,"inventoryItemNumber", ""));
                groupQueryConditionList.add(grpQueryCondition);
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "inventoryItemNumber", aRequest.getInventoryItemNumber()));
            }
        }
        return querySingle(SnUpperLevel.class, conditions, orders, groupQueryConditionList);
    }

    public List<SnLowerLevel> getSnLowerLevel(SnUpperLevel snUpperLevel) throws SQLException {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "llUlsn", snUpperLevel.getUlsn()));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", snUpperLevel.getUlRev()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", snUpperLevel.getBusinessUnit()));
        return queryList(SnLowerLevel.class, conditions);
    }

    public List<SnLowerLevel> getSnLowerLevelCheck(SnUpperLevel snUpperLevel) throws SQLException {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "llUlsn", snUpperLevel.getUlsn()));
        conditions.add(new QueryCondition(ConditionType.EQ, "ulRev", snUpperLevel.getUlRev()));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", snUpperLevel.getBusinessUnit()));

        return queryList(SnLowerLevel.class, conditions);
    }
    
    public List<SnUpperLevel> getSnUpperLevelHistory(long ulsn, String businessUnit) throws SQLException {
        List<QueryCondition> conditions = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "ulsn", ulsn));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));

        return queryList(SnUpperLevel.class, conditions);
    }

    public List<DeviceApprovalNonconformDTO> getNonconforms(SnUpperLevel snUpperLevel, boolean showAllNcViewConfig, SnSetupDTO snSetup, Boolean isFromException) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query;
        StringBuilder sql = new StringBuilder(1000);
        List<Object[]> resultList = null;
        List<DeviceApprovalNonconformDTO> responseList = new ArrayList(0);

        sql.append(" SELECT ncsn, operation_code, step_order, step_order_sub, ");
        sql.append(" nc_type, nc_type_rev, work_order, nc_date_cls, nc_pn, ");
        sql.append(" ncnumber, nc_status, nc_who_resp, business_unit, ");
        sql.append(" (select AUTO_ALLOCATE_SN_AT_WCL from NC_TYPE_HIST nth ");
        sql.append("  where nth.TYPE_CODE = n.NC_TYPE ");
        sql.append("  and nth.TYPE_REV = n.NC_TYPE_REV ");
        sql.append("  and nth.BUSINESS_UNIT = n.BUSINESS_UNIT) as AUTO_ALLOCATE_SN_AT_WCL, nc_rec_num ");
        sql.append(" from nonconform n ");
        sql.append(" where (business_unit = :BUSINESS_UNIT) ");
        sql.append(" and (nc_status <> :NC_STATUS) ");
        String baseSql = sql.toString(); // save this for reuse later if we need it

        if (!nullOrEmpty(snUpperLevel.getUlSerialNumber())) {
            if(!nullOrEmpty(snUpperLevel.getUlPartNumber())) {
                sql.append(" and (nc_pn = :NC_PN) ");
            }
            sql.append(" and (ncsn in (select ncsn from nc_serial_master nsm ");
            sql.append("  where (nsm.sn = :SN) ");
            sql.append("    and (nsm.business_unit = n.business_unit))) ");

            query = session.createNativeQuery(sql.toString());
            query.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
            query.setParameter("SN", snUpperLevel.getUlSerialNumber());
            query.setParameter("NC_STATUS", "VD");
            if(!nullOrEmpty(snUpperLevel.getUlPartNumber())) {
                query.setParameter("NC_PN", snUpperLevel.getUlPartNumber());
            }
            resultList = query.list();

            resultList.stream().map((nonconform) -> {
                DeviceApprovalNonconformDTO responseDTO = new DeviceApprovalNonconformDTO(nonconform);
                responseDTO.setNcOpenNotUnique("F");
                return responseDTO;
            }).forEach((responseDTO) -> {
                responseList.add(responseDTO);
            });
        }

        if ((resultList == null || resultList.isEmpty()) && (!nullOrEmpty(snUpperLevel.getWorkOrder())) && !snSetup.getAllowDevApprOpenNc().equals("N") && (!isNull(isFromException) && isFromException)) {
            sql.setLength(0);
            sql.append(baseSql);
            sql.append(" and nc_pn = :NC_PN ");
            sql.append(" and work_order = :WORK_ORDER ");
            if (!showAllNcViewConfig) {
                sql.append(" and exists (select order_qty from g_work_orders ");
                sql.append(" where work_order = n.work_order and business_unit = n.business_unit and order_qty = 1) ");                
            }
            query = session.createNativeQuery(sql.toString());
            query.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
            query.setParameter("NC_STATUS", "VD");
            query.setParameter("NC_PN", snUpperLevel.getUlPartNumber());
            query.setParameter("WORK_ORDER", snUpperLevel.getWorkOrder());
            resultList = query.list();
            
            resultList.stream().map((nonconform) -> {
                DeviceApprovalNonconformDTO responseDTO = new DeviceApprovalNonconformDTO(nonconform);
                responseDTO.setNcOpenNotUnique("F");
                return responseDTO;
            }).forEach((responseDTO) -> {
                responseList.add(responseDTO);
            });            
        }

        if (nullOrEmpty(snUpperLevel.getUlSerialNumber()) && !snSetup.getAllowDevApprOpenNc().equals("N") && (!isNull(isFromException) && isFromException)) {
            if (!nullOrEmpty(snUpperLevel.getUlReceiverNumber())) {
                resultList = getNcByReceiver(snUpperLevel, baseSql);
                resultList.stream().map((nonconform) -> {
                    DeviceApprovalNonconformDTO responseDTO = new DeviceApprovalNonconformDTO(nonconform);
                    responseDTO.setNcOpenNotUnique("T");
                    return responseDTO;
                }).forEach((responseDTO) -> {
                    responseList.add(responseDTO);
                });
            }

            if (!nullOrEmpty(snUpperLevel.getUlLotCode())) {
                resultList = getNcByLotCode(snUpperLevel, baseSql);
                resultList.stream().map((nonconform) -> {
                    DeviceApprovalNonconformDTO responseDTO = new DeviceApprovalNonconformDTO(nonconform);
                    responseDTO.setNcOpenNotUnique("T");
                    return responseDTO;
                }).forEach((responseDTO) -> {
                    responseList.add(responseDTO);
                });
            } else if (!nullOrEmpty(snUpperLevel.getUlDateCode())) {
                resultList = getNcByDateCode(snUpperLevel, baseSql);
                resultList.stream().map((nonconform) -> {
                    DeviceApprovalNonconformDTO responseDTO = new DeviceApprovalNonconformDTO(nonconform);
                    responseDTO.setNcOpenNotUnique("T");
                    return responseDTO;
                }).forEach((responseDTO) -> {
                    responseList.add(responseDTO);
                });
            } else if (!nullOrEmpty(snUpperLevel.getUlHeatCode())) {
                resultList = getNcByHeatCode(snUpperLevel, baseSql);
                resultList.stream().map((nonconform) -> {
                    DeviceApprovalNonconformDTO responseDTO = new DeviceApprovalNonconformDTO(nonconform);
                    responseDTO.setNcOpenNotUnique("T");
                    return responseDTO;
                }).forEach((responseDTO) -> {
                    responseList.add(responseDTO);
                });
            } else if (!nullOrEmpty(snUpperLevel.getUlTraceCode())) {
                resultList = getNcByTraceCode(snUpperLevel, baseSql);
                resultList.stream().map((nonconform) -> {
                    DeviceApprovalNonconformDTO responseDTO = new DeviceApprovalNonconformDTO(nonconform);
                    responseDTO.setNcOpenNotUnique("T");
                    return responseDTO;
                }).forEach((responseDTO) -> {
                    responseList.add(responseDTO);
                });
            }            
        } else {
            logger.trace("DEBUG NC - Lot code search conditions NOT met. Serial: '" + snUpperLevel.getUlSerialNumber() + "', allowDevApprOpenNc: '" + snSetup.getAllowDevApprOpenNc() + "', isFromException: " + isFromException);
        }

        return responseList;
    }

    public List<Object[]> getNcByReceiver(SnUpperLevel snUpperLevel, String baseSql) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1000);

        sql.setLength(0);
        sql.append(baseSql);
        sql.append("and nc_pn = :NC_PN ");
        sql.append("and nc_rec_num = :NC_REC_NUM ");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
        query.setParameter("NC_STATUS", "VD");
        query.setParameter("NC_PN", snUpperLevel.getUlPartNumber());
        query.setParameter("NC_REC_NUM", snUpperLevel.getUlReceiverNumber());
        return query.list();        
    }
    
    public List<Object[]> getNcByLotCode(SnUpperLevel snUpperLevel, String baseSql) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1000);
        
        sql.setLength(0);
        sql.append(baseSql);
        sql.append("and nc_pn = :NC_PN ");                
        sql.append("and (ncsn in (select ncsn from nc_serial_master nsm ");
        sql.append("  where (nsm.lot_code = :LOT_CODE) ");
        sql.append("    and (nsm.business_unit = n.business_unit))) ");

        logger.trace("DEBUG NC Lot Code Query: " + sql.toString());
        logger.trace("DEBUG NC Lot Code Params - BU: " + snUpperLevel.getBusinessUnit() + ", PN: " + snUpperLevel.getUlPartNumber() + ", LOT_CODE: " + snUpperLevel.getUlLotCode());
        
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
        query.setParameter("NC_STATUS", "VD");
        query.setParameter("NC_PN", snUpperLevel.getUlPartNumber());
        query.setParameter("LOT_CODE", snUpperLevel.getUlLotCode());
        
        List<Object[]> results = query.list();
        logger.trace("DEBUG NC Lot Code Results count: " + (results != null ? results.size() : 0));
        return results;        
    }  

    public List<Object[]> getNcByDateCode(SnUpperLevel snUpperLevel, String baseSql) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1000);        
        sql.setLength(0);
        sql.append(baseSql);
        sql.append("and nc_pn = :NC_PN ");                
        sql.append("and (ncsn in (select ncsn from nc_serial_master nsm ");
        sql.append("  where (nsm.date_code = :DATE_CODE) ");
        sql.append("    and (nsm.business_unit = n.business_unit))) ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
        query.setParameter("NC_STATUS", "VD");
        query.setParameter("NC_PN", snUpperLevel.getUlPartNumber());
        query.setParameter("DATE_CODE", snUpperLevel.getUlDateCode());
        return query.list();        
    }

    public List<Object[]> getNcByHeatCode(SnUpperLevel snUpperLevel, String baseSql) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1000);
        sql.setLength(0);
        sql.append(baseSql);
        sql.append("and nc_pn = :NC_PN ");                
        sql.append("and (ncsn in (select ncsn from nc_serial_master nsm ");
        sql.append("  where (nsm.heat_code = :HEAT_CODE) ");
        sql.append("    and (nsm.business_unit = n.business_unit))) ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
        query.setParameter("NC_STATUS", "VD");
        query.setParameter("NC_PN", snUpperLevel.getUlPartNumber());
        query.setParameter("HEAT_CODE", snUpperLevel.getUlHeatCode());
        return query.list();        
    }

    public List<Object[]> getNcByTraceCode(SnUpperLevel snUpperLevel, String baseSql) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder(1000);
        sql.setLength(0);
        sql.append(baseSql);
        sql.append("and nc_pn = :NC_PN ");                
        sql.append("and (ncsn in (select ncsn from nc_serial_master nsm ");
        sql.append("  where (nsm.trace_code = :TRACE_CODE) ");
        sql.append("    and (nsm.business_unit = n.business_unit))) ");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
        query.setParameter("NC_STATUS", "VD");
        query.setParameter("NC_PN", snUpperLevel.getUlPartNumber());
        query.setParameter("TRACE_CODE", snUpperLevel.getUlTraceCode());
        return query.list();        
    }
    
    public boolean getNcClsAllocated(long ncsn, String businessUnit, String serialNumber, String lotCode, String dateCode, String heatCode, String traceCode) {
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query;
        boolean response = false;
        StringBuilder sql = new StringBuilder(200);
        sql.append("Select count(*) as rowCount from NC_SERIAL_CLS nsc ");
        sql.append("where NCSN = :NSCN and BUSINESS_UNIT = :BUSINESS_UNIT ");
        sql.append("and NC_TRANSACT_SN = (Select NC_TRANSACT_SN ");
        sql.append("  from NC_SERIAL_MASTER where NCSN = nsc.NCSN ");
        sql.append("  and BUSINESS_UNIT = nsc.BUSINESS_UNIT");
        if (!isNullorEmpty(serialNumber)) {
            sql.append("  and (SN = :SN) ");
        }
        if (!isNullorEmpty(lotCode)) {
            sql.append("  and (LOT_CODE = :LOT_CODE) ");
        }
        if (!isNullorEmpty(dateCode)) {
            sql.append("  and (DATE_CODE = :DATE_CODE) ");
        }
        if (!isNullorEmpty(heatCode)) {
            sql.append("  and (HEAT_CODE = :HEAT_CODE) ");
        }
        if (!isNullorEmpty(traceCode)) {
            sql.append("  and (TRACE_CODE = :TRACE_CODE) ");
        }
        sql.append(" ) ");
        query = session.createNativeQuery(sql.toString());
        query.setParameter("NSCN", ncsn);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        if (!isNullorEmpty(serialNumber)) {
            query.setParameter("SN", serialNumber);
        }
        if (!isNullorEmpty(lotCode)) {
            query.setParameter("LOT_CODE", lotCode);
        }
        if (!isNullorEmpty(dateCode)) {
            query.setParameter("DATE_CODE", dateCode);
        }
        if (!isNullorEmpty(heatCode)) {
            query.setParameter("HEAT_CODE", heatCode);
        }
        if (!isNullorEmpty(traceCode)) {
            query.setParameter("TRACE_CODE", traceCode);
        }
        Object[] o  = (Object[])query.uniqueResult();
        if (o != null) {
//            BigDecimal rowCount = (BigDecimal)o[1];
            BigDecimal rowCount = new BigDecimal(((Number)o[1]).toString());
            response = (rowCount.compareTo(BigDecimal.ZERO) > 0);
        }

        return response;
    }

    public String getNcDispInfo(long ncsn, String businessUnit, String serialNumber, String partNumber, String lotCode, String dateCode, String heatCode, String traceCode, String inventoryItemNumber, Date closeDate,List<String> businessUnitListPC) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(200);
        String response = "";

        logger.trace("DEBUG getNcDispInfo - NCSN: " + ncsn + ", BU: " + businessUnit + ", SN: " + serialNumber + ", PN: " + partNumber + ", LOT: " + lotCode);

        sb.append("select gdc.DIS_CODE, gdc.DIS_LONG_DESC, gdc.DEVICE_HISTORY_CHECK ");
        sb.append("from nc_serial_master nsm, nc_serial_disp nsd, ncline_d nd, g_disp_codes gdc ");
        sb.append("where (nsd.ncsn = :NCSN) and (nsd.business_unit = :BUSINESS_UNIT) ");
        if(!isNullorEmpty(serialNumber)) {
            sb.append("and (nsm.sn  = :SN) ");
        }
        if (!isNullorEmpty(lotCode)) {
            sb.append(" and (nsm.LOT_CODE = :LOT_CODE) ");
        }
        if (!isNullorEmpty(dateCode)) {
            sb.append(" and (nsm.DATE_CODE = :DATE_CODE) ");
        }
        if (!isNullorEmpty(heatCode)) {
            sb.append(" and (nsm.HEAT_CODE = :HEAT_CODE) ");
        }
        if (!isNullorEmpty(traceCode)) {
            sb.append(" and (nsm.TRACE_CODE = :TRACE_CODE) ");
        }
        sb.append("and (nsd.ncsn = nsm.ncsn) ");
        sb.append("and (nsd.nc_transact_sn = nsm.nc_transact_sn) ");
        sb.append("and (nsd.business_unit = nsm.business_unit) ");
        sb.append("and (nsd.ncsn = nd.ncsn) and (nsd.nc_letter = nd.nc_letter) ");
        sb.append("and (nsd.line_number = nd.line_number) ");
        sb.append("and (nsd.business_unit = nd.business_unit) ");
        sb.append("and (gdc.dis_code = nd.disposition) ");
        sb.append("and (gdc.business_unit IN (:BULISTPC)) ");
        sb.append("and (gdc.MRP_DIS_CODE <> :MRP_DIS_CODE)");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("NCSN", ncsn);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        if (!isNullorEmpty(serialNumber)) {
            query.setParameter("SN", serialNumber);
        }
        if (!isNullorEmpty(lotCode)) {
            query.setParameter("LOT_CODE", lotCode);
        }
        if (!isNullorEmpty(dateCode)) {
            query.setParameter("DATE_CODE", dateCode);
        }
        if (!isNullorEmpty(heatCode)) {
            query.setParameter("HEAT_CODE", heatCode);
        }
        if (!isNullorEmpty(traceCode)) {
            query.setParameter("TRACE_CODE", traceCode);
        }
        if ((businessUnitListPC != null) && !businessUnitListPC.isEmpty()) {
            query.setParameterList("BULISTPC", businessUnitListPC);
        }
        query.setParameter("MRP_DIS_CODE", "A");
                
        boolean isException = false;
            
        List<Object[]> o  = (List<Object[]>)query.list();
        logger.trace("DEBUG getNcDispInfo Results count: " + (o != null ? o.size() : 0));
        if (!isNull(o) && o.size() == 1) {
            String disCode = (String)o.get(0)[0];
            String disLongDesc = (String)o.get(0)[1];
            String deviceHistoryCheck = (String)o.get(0)[2];
            logger.trace("DEBUG getNcDispInfo Found - DisCode: " + disCode + ", Desc: " + disLongDesc + ", DevHistCheck: " + deviceHistoryCheck);
            if (deviceHistoryCheck.equalsIgnoreCase("T")) {
                sb.setLength(0);
                sb.append("select ri.date_completed ");
                sb.append("from ri_record RI, ri_transact rs ");
                sb.append("where (ri.receiver_num = rs.receiver_num) ");
                sb.append("and (ri.R_STATUS = :R_STATUS) ");
                sb.append("and (rs.R_STATUS = ri.R_STATUS) ");
                sb.append("and (rs.ACTION = :ACTION) ");
                sb.append("and (ri.INSP_STATUS = :INSP_STATUS) ");
                if (!isNullorEmpty(serialNumber)) {
                    sb.append("and (rs.BEGINNING_SN = :BEGINNING_SN) ");
                }
                sb.append("and (rs.PART_NUMBER = :PART_NUMBER) ");
                if (!isNullorEmpty(lotCode)) {
                    sb.append(" and (rs.LOT_CODE = :LOT_CODE) ");
                }
                if (!isNullorEmpty(dateCode)) {
                    sb.append(" and (rs.DATE_CODE = :DATE_CODE) ");
                }
                if (!isNullorEmpty(heatCode)) {
                    sb.append(" and (rs.HEAT_CODE = :HEAT_CODE) ");
                }
                if (!isNullorEmpty(traceCode)) {
                    sb.append(" and (rs.TRACE_CODE = :TRACE_CODE) ");
                }
                if (!isNullorEmpty(inventoryItemNumber)) {
                    sb.append(" and (rs.INVENTORY_ITEM_NUMBER = :INVENTORY_ITEM_NUMBER) ");
                }
                sb.append("and (rs.BUSINESS_UNIT = :BUSINESS_UNIT) ");
                sb.append("order by ri.DATE_COMPLETED desc ");
                NativeQuery queryRi = session.createNativeQuery(sb.toString());

                queryRi.setParameter("R_STATUS", "A");
                queryRi.setParameter("ACTION", "A");
                queryRi.setParameter("INSP_STATUS", "C");
                if(!isNullorEmpty(serialNumber)) {
                    queryRi.setParameter("BEGINNING_SN", serialNumber);
                }
                queryRi.setParameter("PART_NUMBER", partNumber);
                if (!isNullorEmpty(lotCode)) {
                    queryRi.setParameter("LOT_CODE", lotCode);
                }
                if (!isNullorEmpty(dateCode)) {
                    queryRi.setParameter("DATE_CODE", dateCode);
                }
                if (!isNullorEmpty(heatCode)) {
                    queryRi.setParameter("HEAT_CODE", heatCode);
                }
                if (!isNullorEmpty(traceCode)) {
                    queryRi.setParameter("TRACE_CODE", traceCode);
                }
                if (!isNullorEmpty(inventoryItemNumber)) {
                    queryRi.setParameter("INVENTORY_ITEM_NUMBER", inventoryItemNumber);
                }
                queryRi.setParameter("BUSINESS_UNIT", businessUnit);
                List<Object> ri  = (List<Object>) queryRi.list();
                if (ri != null && ri.size() == 1 && ri.get(0) != null) {
                    Date riDateCompleted = (Date)ri.get(0);
                    isException = ((closeDate.compareTo(riDateCompleted)) > 0); //NC Close Date is after RI Date Completed - Exception
                } else {
                    isException = true;
                }
            } else {
                // For lot-code-based NCs (when serialNumber is null), check if disposition is unacceptable
                // Even if DEVICE_HISTORY_CHECK is F, we should flag unacceptable dispositions as exceptions
                if (isNullorEmpty(serialNumber)) {
                    logger.trace("DEBUG getNcDispInfo - DeviceHistoryCheck is F for lot-code NC, but flagging as exception due to unacceptable disposition");
                    isException = true;
                } else {
                    logger.trace("DEBUG getNcDispInfo - DeviceHistoryCheck is F for serial-based NC, following standard logic");
                    // For serial-based NCs, respect the existing DEVICE_HISTORY_CHECK flag behavior
                    isException = false;
                }
            }
            if (isException) {
                response = " Disposition Code: " + disCode + " Description : " + disLongDesc;
            }
            logger.trace("DEBUG getNcDispInfo Final - isException: " + isException + ", response: " + response);
        }
        return response;
    }

    public List<DeviceApprovalCorrectDTO> getCorrectInfo(long ncsn, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(200);
        sb.append("select c.canumber, c.ca_status, c.ca_who_resp, c.business_unit ");
        sb.append("from correct c, ncline nc ");
        sb.append("where nc.ncsn = :NCSN and nc.business_unit = :BUSINESS_UNIT ");
        sb.append("and c.canumber = nc.canumber ");
        sb.append("and c.business_unit = nc.business_unit ");

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("NCSN", ncsn);
        query.setParameter("BUSINESS_UNIT", businessUnit);
        List<Object[]> resultList = query.list();
        List<DeviceApprovalCorrectDTO> responseList = new ArrayList(resultList.size());
        resultList.stream().map((correct) -> {
            DeviceApprovalCorrectDTO responseDTO = new DeviceApprovalCorrectDTO();
            responseDTO.setCanumber((String) correct[0]);
            responseDTO.setCaStatus((String) correct[1]);
            responseDTO.setCaWhoResp((String) correct[2]);
            responseDTO.setBusinessUnit((String) correct[3]);
            return responseDTO;
        }).forEach((responseDTO) -> {
            responseList.add(responseDTO);
        });
        return responseList;
    }

    public List<DeviceApprovalRiRecordDTO> getReceiverInfo(SnUpperLevel snUpperLevel, SnSetupDTO snSetup) {
        if (isNullorEmpty(snUpperLevel.getUlSerialNumber()) &&
                isNullorEmpty(snUpperLevel.getUlLotCode()) &&
                isNullorEmpty(snUpperLevel.getUlHeatCode()) &&
                isNullorEmpty(snUpperLevel.getUlDateCode()) &&
                isNullorEmpty(snUpperLevel.getUlTraceCode()) &&
                isNullorEmpty(snUpperLevel.getInventoryItemNumber())) {
            return new ArrayList<>();
        }

        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(200);
        sb.append(" select ri.RISN, ri.RECEIVER_NUM, ");
        sb.append(" ri.QTY_ACCEPTED, ri.QTY_REJECTED, ri.DATE_COMPLETED, ");
        sb.append(" ri.INSP_BY, ri.DATE_INSP, ri.PART_NUMBER, rs.ACTION, rs.LOT_CODE, rs.HEAT_CODE, rs.DATE_CODE, ri.INSP_STATUS, rs.BEGINNING_SN, rs.INVENTORY_ITEM_NUMBER ");
        sb.append(" from RI_RECORD RI, RI_TRANSACT rs ");
        sb.append(" where (ri.RECEIVER_NUM = rs.RECEIVER_NUM) ");
        sb.append(" and (ri.BUSINESS_UNIT = rs.BUSINESS_UNIT) ");
        sb.append(" and (ri.R_STATUS = 'A') and (rs.R_STATUS = 'A') ");
        sb.append(" and (ri.BUSINESS_UNIT = :BUSINESS_UNIT) ");
        if(!isNullorEmpty(snUpperLevel.getUlPartNumber())) {
            sb.append(" and (rs.PART_NUMBER = :PART_NUMBER) ");
        }

        if (!nullOrEmpty(snUpperLevel.getUlSerialNumber())) { // Check "Prevent Device Approval for Serial Number without Accept RI Disposition", if true then check combinations else no

            if(isNullorEmpty(snSetup.getAlwDvaprSerialAccept()) || snSetup.getAlwDvaprSerialAccept().equals("T")){ //Check "Allow Device Approval for Serial Number with RTV Disposition and subsequent Accept Receipt" if true, else no
                sb.append(" AND rs.RI_TRANSACT_SN IN \n" +
                        " (SELECT MAX(RI_TRANSACT_SN) \n" +
                        " FROM RI_TRANSACT\n" +
                        " WHERE RI_TRANSACT.BUSINESS_UNIT = :BUSINESS_UNIT \n" +
                        " AND RI_TRANSACT.R_STATUS = 'A' \n" +
                        " AND RI_TRANSACT.BEGINNING_SN = :BEGINNING_SN) \n" );
            }
            else if(snSetup.getPvtDvaprSerialNoAcptRidis().equals("T")) //Check "Prevent Device Approval for Serial Number without Accept RI Disposition" if true, else Check "Allow Device Approval for Serial Number with RTV Disposition and subsequent Accept Receipt"
            {
                sb.append(" and (rs.BEGINNING_SN = :BEGINNING_SN) ");
            }
        }
        if (!nullOrEmpty(snUpperLevel.getInventoryItemNumber())) {
            sb.append(" and (rs.INVENTORY_ITEM_NUMBER = :INVENTORY_ITEM_NUMBER) ");
        }

        if (!nullOrEmpty(snUpperLevel.getUlLotCode())) {
            sb.append("and (rs.LOT_CODE = :LOT_CODE) ");
        }
        if (!nullOrEmpty(snUpperLevel.getUlHeatCode())) {
            sb.append("and (rs.HEAT_CODE = :HEAT_CODE) ");
        }
        if (!nullOrEmpty(snUpperLevel.getUlDateCode())) {
            sb.append("and (rs.DATE_CODE = :DATE_CODE) ");
        }
        if (!nullOrEmpty(snUpperLevel.getUlTraceCode())) {
            sb.append("and (rs.TRACE_CODE = :TRACE_CODE) ");
        }


        sb.append("ORDER BY ri.DATE_INSP desc");

        logger.error("DEBUG SNUpper Level is : " + snUpperLevel.toString());
        logger.error("DEBUG SN SETUP is : " + snSetup.toString());
        logger.error("DEBUG:The device approval query for receivers is : " + sb.toString());

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
        if ((!nullOrEmpty(snUpperLevel.getUlSerialNumber())) && ((isNullorEmpty(snSetup.getAlwDvaprSerialAccept()) || snSetup.getAlwDvaprSerialAccept().equals("T"))
                || ("T".equals(snSetup.getPvtDvaprSerialNoAcptRidis())))){
                        //&& (isNullorEmpty(snSetup.getAlwDvaprSerialAccept()) || snSetup.getAlwDvaprSerialAccept().equals("T"))) {
            query.setParameter("BEGINNING_SN", snUpperLevel.getUlSerialNumber());
        }
        if (!nullOrEmpty(snUpperLevel.getInventoryItemNumber())) {
            query.setParameter("INVENTORY_ITEM_NUMBER", snUpperLevel.getInventoryItemNumber());
        }


        if (!nullOrEmpty(snUpperLevel.getUlLotCode())) {
            query.setParameter("LOT_CODE", snUpperLevel.getUlLotCode());
        }
        if (!nullOrEmpty(snUpperLevel.getUlHeatCode())) {
            query.setParameter("HEAT_CODE", snUpperLevel.getUlHeatCode());
        }
        if (!nullOrEmpty(snUpperLevel.getUlDateCode())) {
            query.setParameter("DATE_CODE", snUpperLevel.getUlDateCode());
        }
        if (!nullOrEmpty(snUpperLevel.getUlTraceCode())) {
            query.setParameter("TRACE_CODE", snUpperLevel.getUlTraceCode());
        }



        if (!isNullorEmpty(snUpperLevel.getUlPartNumber())) {
            query.setParameter("PART_NUMBER", snUpperLevel.getUlPartNumber());
        }
        
        // I expect unique results for serialized inspection. Not sure how
        // this will be implemented for non-serialized.
        List<Object[]> resultList = query.list();
        List<DeviceApprovalRiRecordDTO> responseList = new ArrayList(resultList.size());
        resultList.stream().map((receiver) -> {
            DeviceApprovalRiRecordDTO responseDTO = new DeviceApprovalRiRecordDTO();
            responseDTO.setRisn((BigDecimal) receiver[0]);
            responseDTO.setReceiverNum((String) receiver[1]);
            responseDTO.setQtyAccepted((BigDecimal) receiver[2]);
            responseDTO.setQtyRejected((BigDecimal) receiver[3]);
            responseDTO.setDateCompleted((Date) receiver[4]);
            responseDTO.setInspBy((String) receiver[5]);
            responseDTO.setDateInsp((Date) receiver[6]);
            responseDTO.setPartNumber((String) receiver[7]);
            responseDTO.setAction((String) receiver[8]);
            responseDTO.setLotCode((String) receiver[9]);
            responseDTO.setHeatCode((String) receiver[10]);
            responseDTO.setDateCode((String) receiver[11]);
            responseDTO.setInspStatus((String) receiver[12]);
            responseDTO.setSerialNumber((String) receiver[13]);
            responseDTO.setInventoryItemNumber((String) receiver[14]);
            return responseDTO;
        }).forEach((responseDTO) -> {
            responseList.add(responseDTO);
        });

        return responseList;
    }

    public List<DeviceApprovalIpRecordDTO> getInspectionInfo(SnUpperLevel snUpperLevel, boolean useDeviceHistoryOnly, SnSetupDTO snSetup) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(200);
        sb.append("SELECT IP.IPSN, IP.PART_NUMBER, ");
        sb.append("IP.OPERATION_CODE, IP.STEP_ORDER, IP.STEP_ORDER_SUB, ");
        sb.append("IP.DATE_COMPLETED, IP.INSP_BY, IT.MRP_STATUS, IT.SERIAL_NUM, IT.LOT_CODE, IT.DATE_CODE, IT.HEAT_CODE ");
        sb.append("FROM IP_TRANSACT IT, IP_RECORD IP WHERE ");
        if(isNullorEmpty(snSetup.getPvtDvaprSerialNoAcptIpdis()) || snSetup.getPvtDvaprSerialNoAcptIpdis().equals("T")) //Check Serial if "Prevent Device Approval for Serial Number without Accept IP Disposition" is on, else do not
        {
            sb.append(" (it.SERIAL_NUM = :SERIAL_NUM) AND ");
        }
        sb.append(" (it.IPSN = ip.IPSN) ");
        sb.append("and (it.BUSINESS_UNIT = ip.BUSINESS_UNIT) ");
        sb.append("and (it.R_STATUS = 'A')");
        sb.append("and (ip.BUSINESS_UNIT = :BUSINESS_UNIT) ");
        
        if(isNullorEmpty(snSetup.getShowAllNonUniqTraceByIp()) ||  snSetup.getShowAllNonUniqTraceByIp().equals("T"))// Check if "Show all Non-Unique IP Trace by Exceptions in Device Approval" is on, else do not
        { 
            if (!nullOrEmpty(snUpperLevel.getUlLotCode())) {
                sb.append("and (it.LOT_CODE = :LOT_CODE) ");
            }
            if (!nullOrEmpty(snUpperLevel.getUlHeatCode())) {
                sb.append("and (it.HEAT_CODE = :HEAT_CODE) ");
            }
            if (!nullOrEmpty(snUpperLevel.getUlDateCode())) {
                sb.append("and (it.DATE_CODE = :DATE_CODE) ");
            }
        }
        if (useDeviceHistoryOnly) {
            sb.append("and (ip.operation_code in (select OPERATION_CODE from G_OPERATION g ");
            sb.append("where g.business_unit = ip.business_unit and USE_AS_DEVHIST_REC = 'T')) ");
        }
        if (!isNullorEmpty(snUpperLevel.getUlPartNumber())) {
            sb.append("and (ip.PART_NUMBER = :PART_NUMBER) ");
        }
        logger.error("DEBUG SNUpper Level is : " + snUpperLevel.toString());
        logger.error("DEBUG SN SETUP is : " + snSetup.toString());
        logger.error("DEBUG:The device approval query for IP is : " + sb.toString());

        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
        if(isNullorEmpty(snSetup.getPvtDvaprSerialNoAcptIpdis()) || snSetup.getPvtDvaprSerialNoAcptIpdis().equals("T")){
            query.setParameter("SERIAL_NUM", snUpperLevel.getUlSerialNumber());
        }
        if(isNullorEmpty(snSetup.getShowAllNonUniqTraceByIp()) ||  snSetup.getShowAllNonUniqTraceByIp().equals("T")){
            if(!nullOrEmpty(snUpperLevel.getUlLotCode())){
                query.setParameter("LOT_CODE", snUpperLevel.getUlLotCode());
            }
            if(!nullOrEmpty(snUpperLevel.getUlHeatCode())){
                query.setParameter("HEAT_CODE", snUpperLevel.getUlHeatCode());
            }
            if(!nullOrEmpty(snUpperLevel.getUlDateCode())){
                query.setParameter("DATE_CODE", snUpperLevel.getUlDateCode());
            }
        }
        
        if (!isNullorEmpty(snUpperLevel.getUlPartNumber())) {
            query.setParameter("PART_NUMBER", snUpperLevel.getUlPartNumber());
        }

        List<Object[]> resultList = query.list();
        List<DeviceApprovalIpRecordDTO> responseList = new ArrayList(resultList.size());
        resultList.stream().map((inspection) -> {
            DeviceApprovalIpRecordDTO responseDTO = new DeviceApprovalIpRecordDTO();
            responseDTO.setIpsn((BigDecimal) inspection[0]);
            responseDTO.setPartNumber((String) inspection[1]);
            responseDTO.setOperationCode((String) inspection[2]);
            if (inspection[3] != null) {
                responseDTO.setStepOrder((BigDecimal) inspection[3]);
            }
            if (inspection[4] != null) {
                responseDTO.setStepOrderSub((BigDecimal) inspection[4]);
            }
            responseDTO.setDateCompleted((Date) inspection[5]);
            responseDTO.setInspBy((String) inspection[6]);
            responseDTO.setMrpStatus((String) inspection[7]);
            responseDTO.setSerialNumber((String) inspection[8]);
            responseDTO.setLotCode((String) inspection[9]);
            responseDTO.setDateCode((String) inspection[10]);
            responseDTO.setHeatCode((String) inspection[11]);
            return responseDTO;
        }).forEach((responseDTO) -> {
            responseList.add(responseDTO);
        });

        return responseList;
    }

    public List<SnTransHist> getSnTransHists(SnUpperLevel snUpperLevel,
            boolean useDeviceHistoryOnly, boolean removeFailChainChildRecs) {

        StringBuilder sb = new StringBuilder(200);
        sb.append("SELECT SN.* ");
        sb.append("from SN_TRANS_HIST SN  ");
        sb.append("where (SERIALNUM = :SERIALNUM) ");
        sb.append("and (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
        sb.append("and R_STATUS = 'A' ");
        if (removeFailChainChildRecs) {
           sb.append("AND ((FAILURE_PARENT IS NULL) or (FAILURE_PARENT = 0)) ");
        }
        if (!isNullorEmpty(snUpperLevel.getUlPartNumber())) {
           sb.append("AND (PART_NUMBER = :PART_NUMBER) ");
        }
        if (useDeviceHistoryOnly) {
           sb.append("AND (SN.OPERATION IN (SELECT OPERATION_CODE FROM G_OPERATION ");
           sb.append("     WHERE USE_AS_DEVHIST_REC = 'T' ");
           sb.append("     AND BUSINESS_UNIT = SN.BUSINESS_UNIT)) ");
        }
        //mwi 5/1/2016 #32455 - changed to use SN_TRANS_HIST_PK instead of OPDATETIME
        //We are writing records in under a second, so the OPDATETIME field may be the
        //same for the fail and accept rows in SN_TRANS_HIST.  We need to order by something
        //that is unique
        sb.append("order by STEP_ORDER asc, STEP_ORDER_SUB asc, SN_TRANS_HIST_PK desc");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.addEntity(SnTransHist.class);
        query.setParameter("SERIALNUM", snUpperLevel.getUlSerialNumber());
        query.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
        if (!isNullorEmpty(snUpperLevel.getUlPartNumber())) {
           query.setParameter("PART_NUMBER", snUpperLevel.getUlPartNumber());
        }

        List<SnTransHist> snTransHistList = query.list();
        return snTransHistList;
    }

    public List<GWorkOrderOperationSteps> getWorkOrderOperationStepsForTestInspections (SnUpperLevel snUpperLevel,
        boolean useAltOpDeviceApproval, boolean useDeviceHistoryOnly) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sb = new StringBuilder(200);
        NativeQuery queryWO = null;
        String workOrder = "";
        BigDecimal auditTrailRevision = BigDecimal.ZERO;
        Boolean hasRouting = false;
        List<GWorkOrderOperationSteps> responseList = new ArrayList(0);

        sb.append("select WORK_ORDER, AUDIT_TRAIL_REVISION ");
        sb.append("from G_WORK_ORDERS GWO  ");
        if (!nullOrEmpty(snUpperLevel.getWorkOrder())) {
            sb.append("where (WORK_ORDER = :WORK_ORDER)  ");
            sb.append("and (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
            queryWO = session.createNativeQuery(sb.toString());
            queryWO.setParameter("WORK_ORDER", snUpperLevel.getWorkOrder());
            queryWO.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
        } else {
            if (!nullOrEmpty(snUpperLevel.getUlSerialNumber()) && !nullOrEmpty(snUpperLevel.getUlPartNumber())) {
                sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT)  ");
                sb.append("and (work_order in (select work_order ");
                sb.append(" from G_SERIAL_ASSIGN ");
                sb.append(" where SERIALNUM = :SERIALNUM ");
                sb.append(" and PART_NUMBER = :PART_NUMBER ");
                sb.append(" and BUSINESS_UNIT = gwo.BUSINESS_UNIT)) ");
                queryWO = session.createNativeQuery(sb.toString());
                queryWO.setParameter("SERIALNUM", snUpperLevel.getUlSerialNumber());
                queryWO.setParameter("PART_NUMBER", snUpperLevel.getUlPartNumber());
                queryWO.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
            }
        }

        if (queryWO != null) {
            List<Object[]> resultList = queryWO.list();
            if (!resultList.isEmpty()) {
                Object[] obj = resultList.get(0);
                workOrder = (String) obj[0];
                auditTrailRevision = (BigDecimal) obj[1];
                hasRouting = (auditTrailRevision.intValue() > 0);
            }

            if (hasRouting) {
                sb.setLength(0);
                sb.append("SELECT gwo.* ");
                sb.append("from g_work_order_operation_steps gwo " + getNolockString());
                sb.append("where (BUSINESS_UNIT = :BUSINESS_UNIT) ");
                if (useAltOpDeviceApproval) {
                    sb.append("and (OPERATION_STATUS <> 'A')  ");
                }
                sb.append("and R_STATUS = 'A' ");
                sb.append("and LAUNCH_EXTERNAL_TYPE = 'S' ");
                sb.append("and STEP_SN in (  ");
                sb.append("  select MAX(STEP_SN) from G_WORK_ORDER_OPERATION_STEPS  " + getNolockString());
                sb.append("  where WORK_ORDER = :WORK_ORDER ");
                sb.append("  and BUSINESS_UNIT = :BUSINESS_UNIT2 ");
                sb.append("  and AUDIT_TRAIL_REVISION <= :AUDIT_TRAIL_REVISION ");
                sb.append("  group by GROUP_ID) ");
                if (useDeviceHistoryOnly) {
                   sb.append("and operation_code in (select OPERATION_CODE from g_operation ");
                   sb.append("     WHERE USE_AS_DEVHIST_REC = 'T' ");
                   sb.append("     AND BUSINESS_UNIT = gwo.BUSINESS_UNIT) ");
                }
                sb.append("order by STEP_ORDER, STEP_ORDER_SUB ");

                NativeQuery query = session.createNativeQuery(sb.toString());
                query.addEntity(GWorkOrderOperationSteps.class);
                query.setParameter("BUSINESS_UNIT", snUpperLevel.getBusinessUnit());
                query.setParameter("WORK_ORDER", workOrder);
                query.setParameter("BUSINESS_UNIT2", snUpperLevel.getBusinessUnit());
                query.setParameter("AUDIT_TRAIL_REVISION", auditTrailRevision);

                responseList = query.list();
            }
        }
        return responseList;
    }
    
    
    public List<GWorkOrderStepRoutingDTO> getWoOperationRoutingSteps(String businessUnit, String workOrder, SnSetupDTO snSteup){
        List<GWorkOrderStepRoutingDTO> response = new ArrayList<>();
        StringBuilder sb = new StringBuilder(2048);
        sb.append(" select \n" +
                    "      gwo.WORK_ORDER \n" +
                    "    , gwo.STEP_ORDER \n" +
                    "    , gwo.STEP_ORDER_SUB \n" +
                    "    , o.USE_AS_DEVHIST_REC \n" +
                    "    , gwo.OPERATION_STATUS \n" +
                    "    , gwo.ALT_OPERATION \n" +
                    "    , gwo.OPERATION_CODE \n" +
                    " from \n" +
                    "      g_work_order_operation_steps gwo \n" +
                    "    , g_operation o left join g_operation_ext \n" +
                    "   on o.G_OPERATION_PK = g_operation_ext.G_OPERATION_PK  and  o.REVISION = g_operation_ext.REVISION \n" +
                    "    , g_work_orders \n" +
                    "    , (select \n" +
                    "            max(audit_trail_revision) audit_trail_revision\n" +
                    "          , business_unit\n" +
                    "          , work_order\n" +
                    "          , group_id\n" +
                    "         from \n" +
                    "            g_work_order_operation_steps\n" +
                    "         group by\n" +
                    "            business_unit \n" +
                    "          , work_order \n" +
                    "          , group_id         \n" +
                    "      ) mrr \n" +
                    " where o.business_unit       = gwo.business_unit\n" +
                    "  and o.operation_code      = gwo.operation_code\n" +
                    "  and gwo.business_unit     = mrr.business_unit\n" +
                    "  and gwo.work_order        = mrr.work_order\n" +
                    "  and gwo.group_id        = mrr.group_id\n" +
                    "  and gwo.audit_trail_revision         = mrr.audit_trail_revision\n" +
                    "  and  gwo.work_order = g_work_orders.work_order\n" +
                    "  and  gwo.business_unit = g_work_orders.business_unit\n" +
                    "  and o.use_as_devhist_rec = 'T' \n");
                    sb.append(" and ( ");
                    sb.append(" ( o.plan_number = g_work_orders.plan_number and o.plan_revision = g_work_orders.plan_revision )");
                    sb.append("  or (g_work_orders.plan_number != 0 and g_operation_ext.common_operation = 'T' and (");
                    sb.append("  select count(*) from g_operation op2 ");
                    sb.append("    where op2.operation_code = gwo.operation_code ");
                    sb.append("      and op2.plan_number = g_work_orders.plan_number ");
                    sb.append("      and op2.plan_revision = g_work_orders.plan_revision ");
                    sb.append("      and op2.business_unit = :businessUnit ) = 0 ) ");
                    sb.append(" ) ");
                    if(!isNullorEmpty(snSteup.getUseAltOpDeviceApproval()) && snSteup.getUseAltOpDeviceApproval().equals("T")){
                        sb.append("  and gwo.OPERATION_STATUS <> 'A' \n");
                    }
                    sb.append("  and gwo.business_unit = :businessUnit\n "+
                                " and gwo.work_order = :workOrder \n" +
                                " and gwo.r_status = 'A' ");


        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());
        query.setParameter("businessUnit", businessUnit);
        query.setParameter("workOrder", workOrder);
        List<Object[]> result = query.list();
        
        for(Object[] element: result){
            GWorkOrderStepRoutingDTO record = new GWorkOrderStepRoutingDTO();
            record.setWorkOrder((String)element[0]);
            record.setStepOrder((element[1] != null) ? ((BigDecimal)element[1]).longValue() : 0);
            record.setStepOrderSub((element[2] != null) ? ((BigDecimal)element[2]).longValue() : 0);
            record.setUseAsDevhistRec((String)element[3]);
            record.setOperationStatus((String)element[4]);
            record.setAltOpeartion((String)element[5]);
            record.setOperationCode((String)element[6]);
            response.add(record);
        }
        
        return response;
    }

    public List<Object[]> getWorkOrderAssociationsForSerialNumber(String partNumber, String serialNumber, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();

        sql.append("SELECT wo.WORK_ORDER, wo.WORK_ORDER_STATUS, wo.ORDER_QTY, wo.PART_NUMBER, wo.BUSINESS_UNIT \n");
        sql.append("FROM G_WORK_ORDERS wo \n");
        sql.append("INNER JOIN G_SERIAL_ASSIGN gsa ON wo.WORK_ORDER = gsa.WORK_ORDER AND wo.BUSINESS_UNIT = gsa.BUSINESS_UNIT \n");
        sql.append("WHERE gsa.PART_NUMBER = :partNumber \n");
        sql.append("AND gsa.SERIALNUM = :serialNumber \n");
        sql.append("AND wo.BUSINESS_UNIT IN (:businessUnits) \n");
        sql.append("AND wo.R_STATUS = 'A' \n");

        NativeQuery<Object[]> query = session.createNativeQuery(sql.toString());
        query.setParameter("partNumber", partNumber);
        query.setParameter("serialNumber", serialNumber);
        query.setParameter("businessUnits", businessUnits);

        return (List<Object[]>) query.getResultList();
    }

    public List<Object[]> getWorkOrderAssociationsForLotCode(String partNumber, String lotCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        StringBuilder sql = new StringBuilder();

        sql.append("SELECT wo.WORK_ORDER, wo.WORK_ORDER_STATUS, wo.ORDER_QTY, wo.PART_NUMBER, wo.BUSINESS_UNIT \n");
        sql.append("FROM G_WORK_ORDERS wo \n");
        sql.append("WHERE wo.PART_NUMBER = :partNumber \n");
        sql.append("AND wo.LOT_CODE = :lotCode \n");
        sql.append("AND wo.BUSINESS_UNIT IN (:businessUnits) \n");
        sql.append("AND wo.R_STATUS = 'A' \n");

        NativeQuery<Object[]> query = session.createNativeQuery(sql.toString());
        query.setParameter("partNumber", partNumber);
        query.setParameter("lotCode", lotCode);
        query.setParameter("businessUnits", businessUnits);

        return (List<Object[]>) query.getResultList();
    }

}
