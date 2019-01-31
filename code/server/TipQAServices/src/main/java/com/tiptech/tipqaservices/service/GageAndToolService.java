// LINT_TAG 476A5496096A2528E389B7981BFBF7FF222BAECFCE8422618680FBF61E7698B2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.GtStockRoomDAO;
import com.tiptech.tipqadatamodel.dao.GtTransactionsDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtAllowPairDTO;
import com.tiptech.tipqadatamodel.dto.GtTransRecordDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.GtAssetTransactionsResponseDTO;
import com.tiptech.tipqaservices.dto.GtStockRoomListResponse;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.apache.commons.lang3.SerializationUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.time.DateUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "GageAndToolService")
@Scope("singleton")
public class GageAndToolService {

    final static Logger logger = LogManager.getLogger(GageAndToolService.class);

    @Autowired
    private GtStockRoomDAO stockRoomDao;

    @Autowired
    private GtTransactionsDAO gtTransactionsDAO;

    @Autowired
    private QueryService queryService;

    @Autowired
    private SecurityDAO securityDao;

    @Autowired
    private UserInfo userInfo;

    public GtStockRoomListResponse getToolTypeToStockRoomLocation(BaseRequestDTO req) {
        GtStockRoomListResponse response = new GtStockRoomListResponse();
        List<AcGtAccess> gtAccess = stockRoomDao.getToolTypeToStockRoomRel(userInfo.getSecurityGroups(), req.getBusinessUnit());
        response.setGtAccess(gtAccess);
        return response;
    }

    private void specialHandlingAT(String tableName, QueryOptionsDTO qOptions) throws Throwable {
        int critIdx = -1;
        int specIdx = -1;
        Map<String, List> variables = qOptions.getLists();
        List<String> columns;
        String key;
        Date today = DateUtils.truncate(new Date(), java.util.Calendar.DAY_OF_MONTH);

        List<String> criteria = qOptions.getCriteria();
        for(String crit : criteria) {
            critIdx++;
            if(!crit.contains("SHAND_")) {
                continue;
            }
            specIdx++;
            QuerySpecificDTO curr = qOptions.getSpecialRequests().get(specIdx);
            StringBuilder sql = new StringBuilder(256);
            if(!curr.isFirst()) {
                sql.append(curr.getRelation());
                sql.append(" ");
            }
            switch(crit) {
                case "SHAND_GTAT.GTYPE":
                case "SHAND_GTAT.IN_DATE":
                case "SHAND_GTAT.IN_EMPLOYEE":
                case "SHAND_GTAT.IN_LOCATION":
                case "SHAND_GTAT.IN_STOCK_ROOM":
                case "SHAND_GTAT.OUT_DATE":
                case "SHAND_GTAT.OUT_EMPLOYEE":
                case "SHAND_GTAT.OUT_LOCATION":
                case "SHAND_GTAT.OUT_STOCK_ROOM":
                case "SHAND_GTAT.TOOL_NUM":
                case "SHAND_GTAT.TOOL_NUM_STATUS":
                    String[] parts = crit.split("[.]");
                    String fieldName = tableName + "." + parts[1];
                    sql.append("(");
                    sql.append(queryService.processSpecific(fieldName, qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_ALT_LOC_CONT":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_ALTERNATE_LOC_CONTACT");
                    columns.add(tableName + ".OUT_ALTERNATE_LOC_CONTACT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_ALT_STK_ROOM_CONT":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_ALTERNATE_GT_LOC_CONTACT");
                    columns.add(tableName + ".OUT_ALTERNATE_GT_LOC_CONTACT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_AUTH_DATE":
                    sql.append("(");
                    if("GT_CUST_TRANS".equals(tableName)) {
                        sql.append(queryService.processSpecific("GT_CUST_TRANS.CONTRACT_AUTH_DATE", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_AUTH_DOC":
                    sql.append("(");
                    if("GT_CUST_TRANS".equals(tableName)) {
                        sql.append(queryService.processSpecific("GT_CUST_TRANS.CONTRACT_AUTH_DOC", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_CNTRCT_POSTED":
                    sql.append("(");
                    if("GT_CUST_TRANS".equals(tableName)) {
                        sql.append(queryService.processSpecific("GT_CUST_TRANS.CONTRACT_DATE", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_CONTRACT":
                    sql.append("(");
                    if("GT_TOOL_USE".equals(tableName)) {
                        sql.append(queryService.processSpecific("GT_TOOL_USE.CONTRACT", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_CUSTOMER":
                    sql.append("(");
                    if("GT_CUST_TRANS".equals(tableName)) {
                        sql.append(queryService.processSpecific("GT_CUST_TRANS.CUSTOMER_NUMBER", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_DUE_DATE":
                    sql.append("(");
                    if(!"GT_TRANS_USE".equals(tableName)) {
                        sql.append(queryService.processSpecific(tableName + ".DUE_DATE", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_FACTORY_CODE":
                    sql.append("(");
                    if("GT_TOOL_USE".equals(tableName)) {
                        sql.append(queryService.processSpecific("GT_TOOL_USE.FACTORY_CODE", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_IO_EMP":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_EMPLOYEE");
                    columns.add(tableName + ".OUT_EMPLOYEE");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_PROGRAM_CODE":
                    sql.append("(");
                    if("GT_TOOL_USE".equals(tableName)) {
                        sql.append(queryService.processSpecific("GT_TOOL_USE.PROGRAM_CODE", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_OWNING_CONTRACT":
                    sql.append("(");
                    if("GT_CUST_TRANS".equals(tableName)) {
                        sql.append(queryService.processSpecific("GT_CUST_TRANS.OWNING_CONTRACT", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_PRI_LOC_CONT":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_PRIMARY_LOC_CONTACT");
                    columns.add(tableName + ".OUT_PRIMARY_LOC_CONTACT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_PRI_STK_ROOM_CONT":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_PRIMARY_GT_LOC_CONTACT");
                    columns.add(tableName + ".OUT_PRIMARY_GT_LOC_CONTACT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_PROJECT":
                    sql.append("(");
                    if("GT_TOOL_USE".equals(tableName)) {
                        sql.append(queryService.processSpecific("GT_TOOL_USE.PROJECT", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_RECEIVING_DOCUMENT":
                    sql.append("(");
                    if("GT_CUST_TRANS".equals(tableName)) {
                        sql.append(queryService.processSpecific("GT_CUST_TRANS.RECEIVING_DOCUMENT", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_SEC_LOC_CONT":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_SECONDARY_LOC_CONTACT");
                    columns.add(tableName + ".OUT_SECONDARY_LOC_CONTACT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_SEC_STK_ROOM_CONT":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_SECONDARY_GT_LOC_CONTACT");
                    columns.add(tableName + ".OUT_SECONDARY_GT_LOC_CONTACT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_STOCK_ROOM":
                    columns = new ArrayList<>();
                    columns.add(tableName + ".IN_STOCK_ROOM");
                    columns.add(tableName + ".OUT_STOCK_ROOM");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_SUPPLIER":
                    sql.append("(");
                    if("GT_VEND_USE".equals(tableName)) {
                        sql.append(queryService.processSpecific("GT_VEND_USE.V_NUMBER", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_WORK_CENTER":
                    sql.append("(");
                    if("GT_TOOL_USE".equals(tableName)) {
                        sql.append(queryService.processSpecific("GT_TOOL_USE.WORK_CENTER", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_WORK_ORDER":
                    sql.append("(");
                    if("GT_TOOL_USE".equals(tableName)) {
                        sql.append(queryService.processSpecific("GT_TOOL_USE.WORK_ORDER", qOptions, curr, "SF" + Integer.toString(specIdx), "GT_AT", today));
                    } else {
                        sql.append(queryService.queryNOP(curr.getRelation()));
                    }
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_WORK_SHIFT":
                    columns = new ArrayList<>();
                    columns.add("ACBUMIN.WORK_SHIFT");
                    columns.add("ACBUMOUT.WORK_SHIFT");
                    key = "SF" + Integer.toString(specIdx);
                    sql.append("(");
                    queryService.textSpecial(columns, sql, curr, variables, key);
                    sql.append(")");
                    criteria.set(critIdx, sql.toString());
                    break;
                case "SHAND_GTAT_INCTRANS":
                    if("AND".equals(curr.getRelation())) {
                        sql.append("(1 = 1)"); // don't cause AND to fail
                    } else {
                        sql.append("(1 <> 1)"); // don't cause OR to succeed
                    }
                    criteria.set(critIdx, sql.toString());
                    break;
                default:
                    logger.error("Unknown special handling request: " + crit);
                    if("AND".equals(curr.getRelation())) {
                        sql.append("(1 = 1)"); // don't cause AND to fail
                    } else {
                        sql.append("(1 <> 1)"); // don't cause OR to succeed
                    }
                    criteria.set(critIdx, sql.toString());
                    break;
            }
        }
    }

    private Map<String, QueryOptionsDTO> splitHandling(QueryOptionsDTO qOptions) throws Throwable {
        int specIdx = -1;
        Set<String> included = new HashSet<>();
        List<String> criteria = qOptions.getCriteria();
        for(String crit : criteria) {
            if(!crit.contains("SHAND_")) {
                continue;
            }
            specIdx++;
            if(!crit.contains("SHAND_GTAT_INCTRANS")) {
                continue;
            }
            QuerySpecificDTO curr = qOptions.getSpecialRequests().get(specIdx);
            included.addAll((List<String>)curr.getValues());
        }
        if(included.isEmpty()) {
            included.add("E");
            included.add("C");
            included.add("S");
            included.add("T");
        }
        Map<String, QueryOptionsDTO> optMap = new HashMap<>();
        String tableName;
        QueryOptionsDTO qOp;
        for(String val : included) {
            switch(val) {
                case "E":
                    tableName = "GT_TOOL_USE";
                    qOp = SerializationUtils.clone(qOptions);
                    specialHandlingAT(tableName, qOp);
                    optMap.put("E", qOp);
                    break;
                case "C":
                    tableName = "GT_CUST_TRANS";
                    qOp = SerializationUtils.clone(qOptions);
                    specialHandlingAT(tableName, qOp);
                    optMap.put("C", qOp);
                    break;
                case "S":
                    tableName = "GT_VEND_USE";
                    qOp = SerializationUtils.clone(qOptions);
                    specialHandlingAT(tableName, qOp);
                    optMap.put("S", qOp);
                    break;
                case "T":
                    tableName = "GT_TRANS_USE";
                    qOp = SerializationUtils.clone(qOptions);
                    specialHandlingAT(tableName, qOp);
                    optMap.put("T", qOp);
                    break;
                default:
                    break;
            }
        }

        return optMap;
    }

    public GtAssetTransactionsResponseDTO queryAssetTrans(QueryRequestDTO req) throws Throwable {
        GtAssetTransactionsResponseDTO response = new GtAssetTransactionsResponseDTO();

        QueryOptionsDTO qOptions = queryService.processQuery(req.getQueryType(), req.getConditions());

        List<GtAllowPairDTO> pairs = securityDao.getGtAllowedPairs(userInfo.getBusinessUnit(), userInfo.getSecurityGroups());
        StringBuilder sb = new StringBuilder(1024);
        if(StringUtils.isNotEmpty(req.getType())) {
            sb.append("AND (GT_MASTER.GTYPE = ").append(StringHelper.stringToSQLString(req.getType())).append(") \n");
        }
        if(StringUtils.isNotEmpty(req.getSkippable())) {
            sb.append("AND (GT_MASTER.STOCK_ROOM = ").append(StringHelper.stringToSQLString(req.getSkippable())).append(") \n");
        }
        String temp = buildGtTypeRoomLimits(pairs);
        sb.append(temp);

        List<String> buList = new ArrayList();
        buList.add(userInfo.getBusinessUnit());
        if(userInfo.getMasterBusinessUnit() != null) {
            buList.add(userInfo.getMasterBusinessUnit());
        }

        Map<String, QueryOptionsDTO> optMap = splitHandling(qOptions);

        List<GtTransRecordDTO> interim = new ArrayList<>();

        Iterator it = optMap.entrySet().iterator();
        QueryOptionsDTO qOpt;
        while(it.hasNext()) {
            Map.Entry pair = (Map.Entry)it.next();
            if("C".equals(pair.getKey())) {
                qOpt = (QueryOptionsDTO)pair.getValue();
                List<GtTransRecordDTO> tlist = gtTransactionsDAO.queryGtCustTrans(buList, qOpt, sb.toString());
                interim.addAll(tlist);
            }
            if("E".equals(pair.getKey())) {
                qOpt = (QueryOptionsDTO)pair.getValue();
                List<GtTransRecordDTO> tlist = gtTransactionsDAO.queryGtToolUse(buList, qOpt, sb.toString());
                interim.addAll(tlist);
            }
            if("S".equals(pair.getKey())) {
                qOpt = (QueryOptionsDTO)pair.getValue();
                List<GtTransRecordDTO> tlist = gtTransactionsDAO.queryGtVendUse(buList, qOpt, sb.toString());
                interim.addAll(tlist);
            }
            if("T".equals(pair.getKey())) {
                qOpt = (QueryOptionsDTO)pair.getValue();
                List<GtTransRecordDTO> tlist = gtTransactionsDAO.queryGtTransUse(buList, qOpt, sb.toString());
                interim.addAll(tlist);
            }
        }

        response.setRecords(interim);

        return response;
    }

    public String buildGtTypeRoomLimits(List<GtAllowPairDTO> list) {
        if(list == null || list.isEmpty()) {
            return "";
        } else {
            StringBuilder sb = new StringBuilder(1024);
            sb.append("AND ( \n");
            boolean first = true;
            for(GtAllowPairDTO pair : list) {
                if(first) {
                    sb.append("  ");
                    first = false;
                } else {
                    sb.append("  OR ");
                }
                sb.append("(GT_MASTER.GTYPE = ").append(StringHelper.stringToSQLString(pair.getGtype()));
                sb.append(" AND GT_MASTER.STOCK_ROOM = ").append(StringHelper.stringToSQLString(pair.getStockRoom())).append(") \n");
            }
            sb.append(") \n");
            return sb.toString();
        }
    }
}
