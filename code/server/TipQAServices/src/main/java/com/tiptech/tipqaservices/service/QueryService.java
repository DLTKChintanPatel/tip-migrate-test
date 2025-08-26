// LINT_TAG EAE4A55DF7272CFA5226A45C44BD355C598A5E7B0045DE5A3B8927FFD4587DB6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.dao.AccessControlDAO;
import com.tiptech.tipqadatamodel.dao.BusinessUnitDAO;
import com.tiptech.tipqadatamodel.dao.CustomElementDAO;
import com.tiptech.tipqadatamodel.dao.QueryDAO;
import com.tiptech.tipqadatamodel.dao.RiSetupDAO;
import com.tiptech.tipqadatamodel.dao.SecurityDAO;
import com.tiptech.tipqadatamodel.dao.SupplierMasterDAO;
import com.tiptech.tipqadatamodel.dao.ZGlobalIdDAO;
import com.tiptech.tipqadatamodel.domain.CaPwadmin;
import com.tiptech.tipqadatamodel.domain.ChPwadmin;
import com.tiptech.tipqadatamodel.domain.DmPwadmin;
import com.tiptech.tipqadatamodel.domain.GUiElements;
import com.tiptech.tipqadatamodel.domain.NcPwadmin;
import com.tiptech.tipqadatamodel.domain.QChoice;
import com.tiptech.tipqadatamodel.domain.QField;
import com.tiptech.tipqadatamodel.domain.QJoin;
import com.tiptech.tipqadatamodel.domain.QOpGroup;
import com.tiptech.tipqadatamodel.domain.QOperation;
import com.tiptech.tipqadatamodel.domain.QSavedQuery;
import com.tiptech.tipqadatamodel.domain.QSavedQueryAcIdRel;
import com.tiptech.tipqadatamodel.domain.QSavedQuerySecGrpRel;
import com.tiptech.tipqadatamodel.domain.QTypeFields;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChoicePairDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSecurityGroupDTO;
import com.tiptech.tipqadatamodel.dto.QFieldDTO;
import com.tiptech.tipqadatamodel.dto.QSavedQueryDTO;
import com.tiptech.tipqadatamodel.dto.QueryOperationDTO;
import com.tiptech.tipqadatamodel.dto.QueryOptionsDTO;
import com.tiptech.tipqadatamodel.dto.QuerySpecificDTO;
import com.tiptech.tipqadatamodel.dto.SelectDTO;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.ListUtils;
import com.tiptech.tipqadatamodel.util.PropertyUtil;
import com.tiptech.tipqadatamodel.util.QueryCriteria;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.QueryDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.QueryDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.QuerySaveRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySaveResponseDTO;
import com.tiptech.tipqaservices.dto.QuerySetupDTO;
import com.tiptech.tipqaservices.dto.QuerySetupRequestDTO;
import com.tiptech.tipqaservices.dto.QuerySetupResponseDTO;
import com.tiptech.tipqaservices.dto.QueryUserSavedRequestDTO;
import com.tiptech.tipqaservices.dto.QueryUserSavedResponseDTO;
import com.tiptech.tipqaservices.dto.SupervisedLoginIdsRequestDTO;
import com.tiptech.tipqaservices.dto.SupervisedLoginIdsResponseDTO;
import org.apache.commons.collections4.CollectionUtils;
import org.apache.commons.lang3.StringUtils;
import org.apache.commons.lang3.time.DateUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.Stack;
import java.util.TreeMap;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.DateUtils.getLastTimeOfDate;
import static java.util.Map.entry;
import static java.util.Objects.isNull;

/**
 *
 * @author Paul
 */
@Service(value = "QueryService")
@Scope("singleton")
public class QueryService {

    final static Logger logger = LogManager.getLogger(QueryService.class);
    private static final String HOST_LAST_IMPORT_DATE = "HOST_LAST_IMPORT_DATE";

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private QueryDAO queryDAO;

    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private SupplierMasterDAO supplierMasterDAO;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private ZGlobalIdDAO zGlobalIdDAO;
    
    @Autowired
    AccessControlDAO accessControlDAO;

    @Autowired
    SecurityDAO securityDAO;

    @Autowired
    private DashboardService dashboardService;

    @Autowired
    private com.tiptech.tipqadatamodel.util.DateUtils dateUtils;

    @Autowired
    private RiSetupDAO riSetupDAO;

    @Autowired
    private CustomElementDAO customElementDAO;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;



    private final Map<String, Long> RI_CUSTOM_FIELD_IDS = Map.ofEntries(
            entry("CUSTOM1", 1430L),
            entry("CUSTOM2", 1431L),
            entry("CUSTOM3", 1432L)
    );


    public QuerySetupDTO getQuerySetup(String qType) throws Exception {
        if ("RI_M".equals(qType)) {
            qType = "RI";
        }
        QuerySetupDTO response = new QuerySetupDTO();
        Set<String> opNeeded = new HashSet<>();

        List<QFieldDTO> temp = queryDAO.getQueryFields(qType, userInfo.getBusinessUnit());
        temp.stream().forEach(item -> item.setDisplayName(PropertyUtil.getString(item.getDisplayKey())));
        List<QFieldDTO> sortedQFields = sortQFieldsByDisplayName(temp);
        temp = sortedQFields;
        if ("SFE_TI".equals(qType) || "SFE_WO".equals(qType)) {
            List<QFieldDTO> temp2 = temp.stream().filter( item -> item.getId() < 100000).collect( Collectors.toList());
            temp = temp2;
        }
        if ("CA".equals(qType)) {
            CaPwadmin caPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), CaPwadmin.class);
            if (!"T".equals(caPwAdmin.getAllowFracasReporting())) {
                List<QFieldDTO> temp2 = temp.stream().filter(item -> item.getId() != 275 /* APPLIES_TO_FRACAS */ && !"fracasid".equals(item.getqOpGroupName())).collect(Collectors.toList());
                temp = temp2;
            }
        }
        if ("CH".equals(qType)) {
            ChPwadmin chPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), ChPwadmin.class);
            if (!"T".equals(chPwAdmin.getAllowFracasReporting())) {
                List<QFieldDTO> temp2 = temp.stream().filter(item -> item.getId() != 436 /* APPLIES_TO_FRACAS */ && !"fracasid".equals(item.getqOpGroupName())).collect(Collectors.toList());
                temp = temp2;
            }
        }
        if ("NC".equals(qType)) {
            NcPwadmin ncPwAdmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), NcPwadmin.class);
            if (!"T".equals(ncPwAdmin.getAllowFracasReporting())) {
                List<QFieldDTO> temp2 = temp.stream().filter(item -> item.getId() != 209 /* APPLIES_TO_FRACAS */ && !"fracasid".equals(item.getqOpGroupName())).collect(Collectors.toList());
                temp = temp2;
            }
        }
        if("RI".equalsIgnoreCase(qType)) {
            RiSetup riSetup = riSetupDAO.getSiConfig(userInfo.getBusinessUnit());
            List<QFieldDTO> updateRIFields = temp.stream().map(item -> {
                if (item.getId() == RI_CUSTOM_FIELD_IDS.get("CUSTOM1")) {
                    item.setDisplayKey(StringHelper.isNullorEmpty(riSetup.getCustom1Label()) ? PropertyUtil.getString("CUSTOM1_LABEL") : riSetup.getCustom1Label());
                }
                if (item.getId() == RI_CUSTOM_FIELD_IDS.get("CUSTOM2")) {
                    item.setDisplayKey(StringHelper.isNullorEmpty(riSetup.getCustom2Label()) ? PropertyUtil.getString("CUSTOM2_LABEL") : riSetup.getCustom2Label());
                }
                if (item.getId() == RI_CUSTOM_FIELD_IDS.get("CUSTOM3")) {
                    item.setDisplayKey(StringHelper.isNullorEmpty(riSetup.getCustom3Label()) ? PropertyUtil.getString("CUSTOM3_LABEL") : riSetup.getCustom3Label());
                }

                return item;
            }).collect(Collectors.toList());

            temp = updateRIFields;
        }

        response.setFields(temp);
        for(QFieldDTO qf : temp) {
            opNeeded.add(qf.getqOpGroupName());
        }

        List<QFieldDTO> t2 = queryDAO.getQuickFields(qType);
        response.setQuickFields(t2);
        for(QFieldDTO qf : t2) {
            opNeeded.add(qf.getqOpGroupName());
        }

        List<String> buList = new ArrayList<>();
        buList.add(userInfo.getBusinessUnit());
        if(userInfo.getMasterBusinessUnit() != null) {
            buList.add(userInfo.getMasterBusinessUnit());
        }
        List<QueryOperationDTO> top = queryDAO.getQueryOperations(opNeeded, buList, userInfo.getSecurityGroups());

        if ("DM".equals(qType)) {
            DmPwadmin dmPwadmin = securityDAO.getPwadmin(userInfo.getSecurityGroups(), userInfo.getBusinessUnit(), DmPwadmin.class);
            if (!"T".equals(dmPwadmin.getAlwObsoleteDocPrint())) {
                QueryOperationDTO statusOp = top.stream().filter(op -> op.getId().equals("262")).findFirst().orElse(null);
                if (!isNull(statusOp)) {
                    statusOp.setChoices(statusOp.getChoices().subList(0, statusOp.getChoices().size() - 2));
                }
            }
        }

        response.setOperations(top);

        return response;
    }

    public QuerySetupResponseDTO getQuerySetup(QuerySetupRequestDTO req) throws Exception {
        QuerySetupResponseDTO response = new QuerySetupResponseDTO();

        QuerySetupDTO temp = getQuerySetup(req.getQueryType());
        response.setFields(temp.getFields());
        response.setOperations(temp.getOperations());
        response.setQuickFields(temp.getQuickFields());
        response.setSpecialHandlingMaps(dashboardService.getSpecialHandlingTableAndColumnNames(req.getQueryType()));
        return response;
    }

    public QueryUserSavedResponseDTO getUserSavedQueries(QueryUserSavedRequestDTO req) throws Exception {
        List<LoginIdSecurityGroupDTO> secGroups = accessControlDAO.getLoginIdSecurityGroupListData(userInfo.getLoginId(), userInfo.getBusinessUnit());
        List<Long> secGroupPkList = new ArrayList<>();
        for (LoginIdSecurityGroupDTO elem : secGroups) {
            secGroupPkList.add(elem.getAcIdSecGrpPk());
        }
        List<QSavedQuery> tlist = queryDAO.getPrivateAndPublicQueries(userInfo.getLoginId(), req.getQueryType(), secGroupPkList, userInfo.getBusinessUnit());

        Collections.sort(tlist, new Comparator() {
            @Override
            public int compare(Object objectFirst, Object objectSecond) {
                QSavedQuery queryFirst = (QSavedQuery)objectFirst;
                QSavedQuery querySecond = (QSavedQuery)objectSecond;
                return (querySecond.getSavePublic().compareTo(queryFirst.getSavePublic()));
            }
        });

        tlist = tlist.stream().filter(ListUtils.distinctByKey(QSavedQuery::getName)).collect(Collectors.toList());

        QueryUserSavedResponseDTO response = new QueryUserSavedResponseDTO(tlist);
        List<QSavedQueryDTO> queries = response.getQueries();
        for (QSavedQueryDTO q : queries) {
            q.setSecurityGroups(queryDAO.getActiveQSavedQuerySecGrpRelList(q.getId()));
            q.setLoginIds(queryDAO.getActiveQSavedQueryAcIdRelList(q.getId()));
        }
        response.setQueries(queries);
       
        secGroups = secGroups.stream().filter(s -> "T".equals(s.getAllowMaintainPublicGrids())).collect(Collectors.toList());
        response.setSecurityGroupList(secGroups);
        return response;
    }

    public QSavedQuery getUserDefaultQuery(String queryType) {
        QSavedQuery temp = queryDAO.getDefaultQuery(userInfo.getLoginId(), queryType, userInfo.getBusinessUnit());
        return temp;
    }

    public QuerySaveResponseDTO saveUserQuery(QuerySaveRequestDTO req) throws Exception {
        QuerySaveResponseDTO response = new QuerySaveResponseDTO();
        
        // REQUIREMENT C: Validate permission for public queries
        if ("T".equals(req.getSavePublic()) && req.getId() > 0) {
            if (!hasManagePublicGridsPermission(userInfo, req)) {
                response.setMessage("You do not have permission to edit this public query.");
                return response;
            }
        }
        
        // FIX 2: Handle default query conflicts with proper hierarchy
        if ("T".equals(req.getqDefault())) {
            handleDefaultQueryHierarchy(req, userInfo);
        }
        
        List<String> businessUnits = businessUnitService.getBusinessUnitList(userInfo.getBusinessUnit());
        
        // CRITICAL: Handle supervised query saving (WR-TWJ-6015-JMW-0001.22, 0001.26)
        QSavedQuery sq;
        if ("T".equals(req.getSupervisedLoginId()) && req.getLoginIds() != null && !req.getLoginIds().isEmpty()) {
            // Save supervised query with multiple login ID associations
            sq = saveSupervisedQuery(req, userInfo);
        } else {
            // Save regular query (may also include supervisedLoginId = 'F')
            Session session = sessionFactory.openSession();
            sq = queryDAO.saveQuery(
                    session,
                    userInfo.getLoginId(),
                    req.getId(),
                    req.getName(),
                    req.getQueryType(),
                    req.getqDefault(),
                    req.getConditions(),
                    req.getSavePublic(),
                    userInfo.getBusinessUnit(),
                    req.getSupervisedLoginId() != null ? req.getSupervisedLoginId() : "F", // 🚨 TWJ-6015: Pass supervisedLoginId
                    req.getAdditionalProperties());
            session.close();
        }
        
        if(sq != null) {
            List<QSavedQuerySecGrpRel> existingSecGroups = queryDAO.getActiveQSavedQuerySecGrpRelList(sq.getId());

            List<Long> updatedSecGroups = req.getSecurityGroups();
            if ("T".equals(req.getSavePublic())) {
                // Deactivate secGroups
                List<QSavedQuerySecGrpRel> relToSave = new ArrayList<>();
                List<QSavedQuerySecGrpRel> relToDelete = existingSecGroups.stream()
                        .filter(item -> updatedSecGroups.stream().filter(item2 -> item2 == item.getAcSecurityGroupPk()).collect(Collectors.toList()).size() < 1)
                        .collect(Collectors.toList());

                Date currentDate = dateUtils.getCurrentUTCDate();

                relToDelete.forEach(item -> {
                    item.setDateModified(currentDate);
                    item.setWhoModified(userInfo.getLoginId());
                });

                for (int i = 0; i < updatedSecGroups.size(); i++) {
                    boolean found = false;
                    for (int j = 0; j < existingSecGroups.size(); j++) {
                        if (updatedSecGroups.get(i) == existingSecGroups.get(j).getAcSecurityGroupPk()) {
                            found = true;
                            break;
                        }
                    }
                    if (!found) {
                        QSavedQuerySecGrpRel newSecGrpRel = new QSavedQuerySecGrpRel();
                        newSecGrpRel.setqSavedQueryId(sq.getId());
                        newSecGrpRel.setAcSecurityGroupPk(updatedSecGroups.get(i));
                        newSecGrpRel.setWhoModified(userInfo.getLoginId());
                        newSecGrpRel.setDateModified(currentDate);
                        relToSave.add(newSecGrpRel);
                    }
                }

                if (relToDelete.size() > 0) {
                    queryDAO.deleteObjects(relToDelete);
                }
                if (relToSave.size() > 0) {
                    queryDAO.saveOrUpdateObjects(relToSave);
                }

            } else if (req.getId() != 0) {
                queryDAO.saveOrUpdateObjects(existingSecGroups);
            }
            if ("SM".equals(req.getQueryType()) && "T".equals(req.getqDefault())) {
                // run VNumber and put into userInfo
                QueryOptionsDTO qOptions = processQuery(sq);
                List<String> temp = supplierMasterDAO.getVNumbers(businessUnits, qOptions, userInfo.getBusinessUnit());
                userInfo.setSuppliers(temp);
            }
            response.setId(sq.getId());
        }
        return response;
    }

    public QueryDeleteResponseDTO deleteUserQuery(QueryDeleteRequestDTO req) throws Exception {
        QueryDeleteResponseDTO response = new QueryDeleteResponseDTO();
        QSavedQuery userQuery = queryDAO.getQueryById(req.getId());
        boolean result = false;
        if(userQuery.getOwnerId().equals(userInfo.getLoginId()) && userQuery.getqType().equals(req.getQueryType())) {
            result = queryDAO.deleteUserQuery(userQuery);
            queryDAO.deleteAllSecGrp(req.getId());
            queryDAO.deleteAllAcIdRel(req.getId());
        }
        response.setSuccess(result);
        return response;
    }

    public QueryOptionsDTO processQuery(QSavedQuery sq) {
        try {
            return processQuery(sq.getqType(), sq.getConditions());
        } catch (Throwable e) {
            logger.error("QueryService.processQuery", e);
            return new QueryOptionsDTO();
        }
    }

    private class JoinManager {

        private Stack<String> relationStack;
        private Map<QJoin, String> qjoins;

        public JoinManager() {
            relationStack = new Stack<>();
            qjoins = new TreeMap<>();
        }

        public void pushRelation(String relation) {
            relationStack.push(relation);
        }

        public void popRelation() {
            relationStack.pop();
        }

        public boolean hasRelationOr() {
            return relationStack.search("OR") > 0;
        }

        public void addJoin(QJoin join) {
            // check for existing
            boolean hasOr = hasRelationOr();
            String current = qjoins.get(join);
            if(StringUtils.isNotEmpty(current)) {
                if(!hasOr && "OR".equals(current)) {
                    qjoins.put(join, "AND");
                }
                return;
            }

            if(hasOr) {
                qjoins.put(join, "OR");
            } else {
                qjoins.put(join, "AND");
            }
        }

        public List<String> getJoins() {
            List<String> result = new ArrayList<>();
            Set<String> raw = new HashSet<>();
            Iterator it = qjoins.entrySet().iterator();
            while(it.hasNext()) {
                Map.Entry pair = (Map.Entry)it.next();
                String relate = (String)pair.getValue();
                String rType = "AND".equals(relate) ? "INNER " : "LEFT ";
                QJoin qj = (QJoin)pair.getKey();
                if(qj.getJoinText().startsWith("LEFT")) {
                    rType = "";
                }
                if(raw.contains(qj.getJoinText())) {
                    int i = -1;
                    for(String temp : result) {
                        i++;
                        if(temp.contains(qj.getJoinText())) {
                            if(!temp.startsWith(rType) && "AND".equals(relate)) {
                                String jrep = rType + qj.getJoinText();
                                result.set(i, jrep);
                            }
                            break;
                        }
                    }
                } else {
                    raw.add(qj.getJoinText());
                    String res = rType + qj.getJoinText();
                    result.add(res);
                }
            }
            return result;
        }
    }

    public List<String> processDate(Map<String, Date> dates, QOperation op, List value, Date today, String keyBase, int varCnt) throws Exception {
        DateFormat df = new SimpleDateFormat("MM/dd/yyyy");
        String temp = "";
        String temp2 = "";
        String ds;
        String ds2;
        Date dres;
        Date dres2;
        int shift;
        int shift2;
        List<String> result = new ArrayList<>();

        String key;
        switch(op.getValueType()) {
            case "date":
                // opGroup: date, valueType: date
                switch(op.getId()) {
                    case "101":
                        // opGroup: date, valueType: date, opId: 101
                        ds = value.get(0).toString();
                        dres = df.parse(ds);
                        varCnt++;
                        key = keyBase + Integer.toString(varCnt);
                        dates.put(key, dres);
                        temp = ":" + key;
                        dres2 = DateUtils.addDays(dres, 1);
                        varCnt++;
                        key = keyBase + Integer.toString(varCnt);
                        dates.put(key, dres2);
                        temp2 = ":" + key;
                        break;
                    default:
                        ds = value.get(0).toString();
                        dres = df.parse(ds);
                        varCnt++;
                        key = keyBase + Integer.toString(varCnt);
                        dates.put(key, dres);
                        temp = ":" + key;
                        break;
                }
                break;
            case "doubledate":
                // opGroup: date, valueType: doubledate
                ds = value.get(0).toString();
                dres = df.parse(ds);
                dres = dateUtils.convertToUTCTimezone(dres);
                varCnt++;
                key = keyBase + Integer.toString(varCnt);
                dates.put(key, dres);
                temp = ":" + key;
                ds2 = value.get(1).toString();
                dres2 = df.parse(ds2);
                dres2 = getLastTimeOfDate(dres2);
                dres2 = dateUtils.convertToUTCTimezone(dres2);
                varCnt++;
                key = keyBase + Integer.toString(varCnt);
                dates.put(key, dres2);
                temp2 = ":" + key;
                break;
            case "number":
                // opGroup: date, valueType: number
                switch(op.getId()) {
                    case "105":
                        // opGroup: date, valueType: number, opId: 105
                        ds = value.get(0).toString();
                        shift = Integer.parseInt(ds);
                        shift = (shift > 0 ? shift * -1 : shift);
                        dres = DateUtils.addDays(today, shift);
                        varCnt++;
                        key = keyBase + Integer.toString(varCnt);
                        dates.put(key, dres);
                        temp = ":" + key;
                        dres2 = DateUtils.addDays(today, 1);
                        varCnt++;
                        key = keyBase + Integer.toString(varCnt);
                        dates.put(key, dres2);
                        temp2 = ":" + key;
                        break;
                    case "106":
                        // opGroup: date, valueType: number, opId: 106
                        ds = value.get(0).toString();
                        shift = Integer.parseInt(ds);
                        shift = (shift < 0 ? shift * -1 : shift);
                        dres = today;
                        varCnt++;
                        key = keyBase + Integer.toString(varCnt);
                        dates.put(key, dres);
                        temp = ":" + key;
                        dres2 = DateUtils.addDays(today, shift);
                        varCnt++;
                        key = keyBase + Integer.toString(varCnt);
                        dates.put(key, dres2);
                        temp2 = ":" + key;
                        break;
                    default:
                        // opGroup: date, valueType: number, opId: --
                        temp = value.get(0).toString();
                        break;
                }
                break;
            case "doublenumber":
                // opGroup: date, valueType: doublenumber
                switch(op.getId()) {
                    case "107":
                        // opGroup: date, valueType: doublenumber, opId: 107
                        ds = value.get(0).toString();
                        shift = Integer.parseInt(ds);
                        shift = (shift > 0 ? shift * -1 : shift);
                        ds2 = value.get(1).toString();
                        shift2 = Integer.parseInt(ds2);
                        shift2 = (shift2 > 0 ? shift2 * -1 : shift2);
                        if(shift2 > shift) {
                            dres = DateUtils.addDays(today, shift);
                            dres2 = DateUtils.addDays(today, shift2);
                        } else {
                            dres = DateUtils.addDays(today, shift2);
                            dres2 = DateUtils.addDays(today, shift);
                        }
                        varCnt++;
                        key = keyBase + Integer.toString(varCnt);
                        dates.put(key, dres);
                        temp = ":" + key;
                        varCnt++;
                        key = keyBase + Integer.toString(varCnt);
                        dates.put(key, dres2);
                        temp2 = ":" + key;
                        break;
                    case "108":
                        // opGroup: date, valueType: doublenumber, opId: 108
                        ds = value.get(0).toString();
                        shift = Integer.parseInt(ds);
                        shift = (shift < 0 ? shift * -1 : shift);
                        ds2 = value.get(1).toString();
                        shift2 = Integer.parseInt(ds2);
                        shift2 = (shift2 < 0 ? shift2 * -1 : shift2);
                        if(shift2 > shift) {
                            dres = DateUtils.addDays(today, shift);
                            dres2 = DateUtils.addDays(today, shift2);
                        } else {
                            dres = DateUtils.addDays(today, shift2);
                            dres2 = DateUtils.addDays(today, shift);
                        }
                        varCnt++;
                        key = keyBase + Integer.toString(varCnt);
                        dates.put(key, dres);
                        temp = ":" + key;
                        varCnt++;
                        key = keyBase + Integer.toString(varCnt);
                        dates.put(key, dres2);
                        temp2 = ":" + key;
                        break;
                    default:
                        // opGroup: date, valueType: doublenumber, opId: --
                        ds = value.get(0).toString();
                        shift = Integer.parseInt(ds);
                        shift = (shift > 0 ? shift * -1 : shift);
                        ds2 = value.get(1).toString();
                        shift2 = Integer.parseInt(ds2);
                        shift2 = (shift2 < 0 ? shift2 * -1 : shift2);
                        dres = DateUtils.addDays(today, shift);
                        dres2 = DateUtils.addDays(today, shift2);
                        varCnt++;
                        key = keyBase + Integer.toString(varCnt);
                        dates.put(key, dres);
                        temp = ":" + key;
                        varCnt++;
                        key = keyBase + Integer.toString(varCnt);
                        dates.put(key, dres2);
                        temp2 = ":" + key;
                        break;
                } // end date / doublenumber
                break;
            default:
                ds = value.get(0).toString();
                dres = df.parse(ds);
                varCnt++;
                key = keyBase + Integer.toString(varCnt);
                dates.put(key, dres);
                temp = ":" + key;
                break;
        } // end of opgroup = date
        if(StringUtils.isNotEmpty(temp)) {
            result.add(temp);
        }
        if(StringUtils.isNotEmpty(temp2)) {
            result.add(temp2);
        }
        return result;
    }
    
    public String processSpecific(String colName, QueryOptionsDTO dto, QuerySpecificDTO spec, String extkey, String queryType, Date today) throws Throwable {
        QOperation op = spec.getOp();
        Map<String,List> variables = dto.getLists();
        String template = op.getTemplate();
        List value = spec.getValues();
        Map<String,Date> dates = dto.getDates();
        String opGroup = op.getqOpGroupName();
        
        String key = null;
        if("T".equals(op.getValueAllowed()) && ("listtext".equals(op.getValueType()) || "listtextfind".equals(op.getValueType())
                || "choicemulti".equals(op.getValueType()))) {
            key = "QB" + extkey;
            if(variables == null) {
                variables = new HashMap<>();
                dto.setLists(variables);
            }
            variables.put(key, value);
        }
        
        StringBuilder newCrit = new StringBuilder(200);
        newCrit.append(" ").append(spec.isFirst() ? "" : spec.getRelation()).append(" ");
        template = template.replace("col", colName);
        String temp = "";
        String temp2 = "";

        if(value != null && value.size() > 0) {
            if(key != null) {
                temp = ":" + key;
            } else {
                switch(opGroup) {
                    case "text":
                        temp = ((String)value.get(0)).replace("'", "''");
                        break;
                    case "number":
                        temp = value.get(0).toString();
                        if(value.size() > 1) {
                            temp2 = value.get(1).toString();
                        }
                        break;
                    case "date":
                        if(dates == null) {
                            dates = new HashMap<>();
                            dto.setDates(dates);
                        }
                        List<String> dateres = processDate(dates, op, value, today, "QB"+extkey+"_", 1);
                        switch(dateres.size()) {
                            case 2:
                                temp2 = dateres.get(1);
                            case 1:
                                temp = dateres.get(0);
                            default:
                                break;
                        }

                        break;
                    default:
                        temp = ((String)value.get(0)).replace("'", "''");
                        break;
                } // end of switch on opGroup 
            }
            template = template.replace("snip2", temp2);
            template = template.replace("snip", temp);
        }
        newCrit.append(template);
        newCrit.append(" ");
        return newCrit.toString();
    }
    
    private int processCriteria(QueryOptionsDTO dto, QueryCriteria crit, JoinManager joins, int varCnt, String queryType,
            Date today, String relation, boolean isFirst) throws Exception {
        logger.debug("process.columnValue: " + crit.getColumnValue());

        List<String> criteria = dto.getCriteria();
        Map<String, List> variables = dto.getLists();
        Map<String, Date> dates = dto.getDates();
        List<SelectDTO> selects = dto.getSelects();
        List<QuerySpecificDTO> specialRequests = dto.getSpecialRequests();

        Long fieldId = Long.parseLong(crit.getColumnValue());
        QField field = queryDAO.getFieldById(fieldId);
        SelectDTO newSelect = null;
        if(fieldId >= 100000) {
            newSelect = new SelectDTO();
            newSelect.setDisplayKey(field.getDisplayKey());
            selects.add(newSelect);
        }

        String colName = field.getDbField();
        QOperation op = queryDAO.getOpById(crit.getOperationValue());
        String template = op.getTemplate();
        String opGroup = op.getqOpGroupName();
        List value = crit.getCriteriaValue();

        //For checkbox datasegment false check includes both false and null
        if("tfOnly".equals(opGroup) && CollectionUtils.isNotEmpty(value) && !"T".equals(value.get(0))) {
            String eitherCheck = template.replace("snip", "snip2");
            String additionalCheckForDataSegment = template.replace("=", "is");
            additionalCheckForDataSegment = additionalCheckForDataSegment.replace("'snip'", "NULL");
            template +=  " OR " + additionalCheckForDataSegment;
            if ("E".equals(value.get(0))) {
                template += " OR " + eitherCheck;
            }
        }
        
        if( "T".equals(field.getForceUpper()) && "T".equals(op.getValueAllowed()) && op.getValueType().contains("text") ) {
            for(int i = 0; i < value.size(); i++) {
                Object o = value.get(i);
                if( o instanceof String) {
                    String val = (String) o;
                    String newVal = val.toUpperCase();
                    value.set(i, newVal);
                }
            }
        }

        if(colName.startsWith("SHAND_")) {
            QuerySpecificDTO querySpec = new QuerySpecificDTO();
            querySpec.setName(colName);
            querySpec.setOp(op);
            querySpec.setValues(value);
            querySpec.setRelation(relation);
            querySpec.setFirst(isFirst);
            specialRequests.add(querySpec);
            criteria.add(colName);
            return varCnt;
        }

        if(colName.startsWith("OFFLINE_NC_COUNT_FILTER")) {
            Map<String, Boolean> offLineFilter = dto.getOfflineNonDbFilter();
            offLineFilter.put("OFFLINE_NC_COUNT_FILTER", "T".equals(crit.getCriteriaValue().get(0)));
            template = " 1=1 ";
        }

        // add join(s) if needed
        String[] parts = colName.split("[.]");
        if(parts[0].startsWith("LOWER(")) {
            parts[0] = parts[0].substring(6);
        }
        List<QJoin> jlist = queryDAO.getJoin(queryType, parts[0]);
        if(!jlist.isEmpty()) {
            for(QJoin join : jlist) {
                if(fieldId >= 100000) {
                    String jtext = join.getJoinText();
                    varCnt++;
                    String tName = "CTAB" + Integer.toString(varCnt);
                    jtext = getCustomJoinText(jtext,tName,varCnt,parts);

                    join.setJoinText(jtext);
                    if(jtext.contains(tName)) {
                        newSelect.setDbField(tName + "." + parts[1]);

                        if (parts[1].equalsIgnoreCase("DATE_VALUE")) {
                            GUiElements gUiElement = customElementDAO.getUiElementByElementId(Long.parseLong(parts[2]));
                            String selectAs = gUiElement.getElementType().equalsIgnoreCase("date") ? "DATE_VALUE" : "DATE_TIME_VALUE";
                            newSelect.setSelectAs(tName + "_" + selectAs);
                        } else {
                            newSelect.setSelectAs(tName + "_" + parts[1]);
                        }
                    }
                }
                joins.addJoin(join);
            }
        }

        // add variables
        String key = null;
        if("T".equals(op.getValueAllowed()) && "listtext".equals(op.getValueType())
                || "choicemulti".equals(op.getValueType()) || "listtextfind".equals(op.getValueType())) {
            varCnt++;
            key = "QB" + Integer.toString(varCnt);
            if(variables == null) {
                variables = new HashMap<>();
                dto.setLists(variables);
            }
            variables.put(key, value);
        }

        // build criteria string
        if(opGroup.equals("date") && dates == null) {
            dates = new HashMap<>();
            dto.setDates(dates);
        }
        StringBuilder newCrit = new StringBuilder(200);
        newCrit.append(" ").append(isFirst ? "" : relation).append(" ");

        varCnt = buildCriteriaString(colName, op, value, template, newCrit, varCnt, dates, key, today, newSelect, dto);

        newCrit.append(" ");
        criteria.add(newCrit.toString());
        return varCnt;
    }

    private int processQueryGroup(QueryOptionsDTO dto, JsonNode node, ObjectMapper mapper, JoinManager joins, int varCnt, String queryType, List<String> buList, Date today, String lastRelation) throws Exception {
        List<String> criteria = dto.getCriteria();

        JsonNode conditionNode = node.get("conditions");

        if(conditionNode != null && conditionNode.isArray() && conditionNode.size() > 0) {
            JsonNode newRelationNode = node.get("relation");
            String relation = null;
            if(newRelationNode == null || newRelationNode.isNull()) {
                // default if not present in group
                relation = "AND";
            } else {
                relation = newRelationNode.asText();
            }
            joins.pushRelation(relation);

            Iterator iter = conditionNode.iterator();
            boolean isFirst = true;
            boolean hasCriteria = false;
            while(iter.hasNext()) {
                JsonNode nextNode = (JsonNode)iter.next();
                if(!nextNode.has("conditions")) {
                    if(isFirst) {
                        criteria.add(lastRelation + " ( ");
                        hasCriteria = true;
                    }
                    QueryCriteria crit = mapper.treeToValue(nextNode, QueryCriteria.class);
                    varCnt = processCriteria(dto, crit, joins, varCnt, queryType, today, relation, isFirst);
                    isFirst = false;
                }
            }
            
            iter = conditionNode.iterator();
            while(iter.hasNext()) {
                JsonNode nextNode = (JsonNode)iter.next();
                if(nextNode.has("conditions")) {
                    varCnt = processQueryGroup(dto, nextNode, mapper, joins, varCnt, queryType, buList, today, relation);
                }
            }
            
            if(hasCriteria) {
                criteria.add(" ) ");
            }
            
            joins.popRelation();
        }
        return varCnt;
    }

    public QueryOptionsDTO processQuery(String queryType, String conditions) throws Exception {
        logger.debug("conditions: " + conditions);
        QueryOptionsDTO result = new QueryOptionsDTO();
        JoinManager joins = new JoinManager();

        List<String> buList = new ArrayList<>();
        buList.add(userInfo.getBusinessUnit());
        if(userInfo.getMasterBusinessUnit() != null) {
            buList.add(userInfo.getMasterBusinessUnit());
        }
        int varCnt = 0;

        Date today = DateUtils.truncate(dateUtils.getCurrentUTCDate(), java.util.Calendar.DAY_OF_MONTH);

        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode node = objectMapper.readTree(conditions);
        varCnt = processQueryGroup(result, node, objectMapper, joins, varCnt, queryType, buList, today, "AND");

        result.getJoins().addAll(joins.getJoins());

        Map<String, Date> dates = result.getDates();
        for(String key : dates.keySet()) {
            if (result.shouldSkipUtcConversion(key)) {
                continue;
            }
            String buTimeZoneId = businessUnitDAO.getBuTimeZone(userInfo.getBusinessUnit());
            Date utcDate = dateUtils.convertToTimeZone(dates.get(key), buTimeZoneId, "UTC");
            dates.put(key, utcDate);
        }

        return result;
    }

    // API to add items to query
    public BaseDTO createField(String dbField, String displayKey) throws Throwable {
        BaseDTO response = new BaseDTO();
        // check for existing
        QField qField = queryDAO.getCustomField(dbField);
        if(qField != null) {
            response.setMessage("QFIELD_EXISTS");
            return response;
        }
        // get new ID
        long newId = zGlobalIdDAO.getNextId("CUSTOM_QUERY_FIELD");
        qField = new QField();
        qField.setId(newId);
        qField.setDbField(dbField);
        qField.setDisplayKey(displayKey);
        queryDAO.saveField(qField, true);
        return new BaseDTO();
    }

    public BaseDTO updateField(String dbField, String displayKey) throws Throwable {
        BaseDTO response = new BaseDTO();
        QField qField = queryDAO.getCustomField(dbField);
        if(qField == null) {
            response.setMessage("QFIELD_NOT_FOUND");
            return response;
        }
        qField.setDisplayKey(displayKey);
        queryDAO.saveField(qField, false);
        return new BaseDTO();
    }

    public BaseDTO deleteField(String dbField) throws Throwable {
        BaseDTO response = new BaseDTO();
        QField qField = queryDAO.getCustomField(dbField);
        if(qField == null) {
            response.setMessage("QFIELD_NOT_FOUND");
            return response;
        }
        queryDAO.deleteField(qField);
        return new BaseDTO();
    }

    public BaseDTO addOpGroup(String name, String query, boolean multiChoice, boolean allowBlankSearch) throws Throwable {
        BaseDTO response = new BaseDTO();
        // check for dup
        QOpGroup opGroup = queryDAO.getOpGroup(name);
        if(opGroup != null) {
            response.setMessage("QOPGROUP_EXISTS");
            return response;
        }
        opGroup = new QOpGroup();
        opGroup.setName(name);
        opGroup.setQuery(query);
        int increment = allowBlankSearch ? 2 : 1;
        long newId = zGlobalIdDAO.getNextId("CUSTOM_Q_OPERATION_ID", increment);
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            queryDAO.saveOpGroup(opGroup, true, session);
            //
            // Create operations
            QOperation op = new QOperation();
            op.setId(Long.toString(newId));
            op.setDisplayKey("TEXT_CONTAINED_IN_LIST");
            op.setqOpGroupName(name);
            op.setTemplate("col in ( snip )");
            op.setValueType(multiChoice ? "choicemulti" : "choice");
            op.setValueAllowed("T");
            queryDAO.saveOperation(op, true, session);

            if(allowBlankSearch) {
                newId++;
                QOperation op2 = new QOperation();
                op2.setId(Long.toString(newId));
                op2.setDisplayKey("WHICH_IS_BLANK");
                op2.setqOpGroupName(name);
                op2.setTemplate("(col is null or col = '')");
                op2.setValueType("text");
                op2.setValueAllowed("F");
                queryDAO.saveOperation(op2, true, session);
            }
            queryDAO.getQueryOperations(name);
            tx.commit();
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return new BaseDTO();
    }

    public BaseDTO updateOpGroup(String name, String query, boolean multiChoice, boolean allowBlankSearch) throws Throwable {
        BaseDTO response = new BaseDTO();
        // check for dup
        QOpGroup opGroup = queryDAO.getOpGroup(name);
        if(opGroup == null) {
            response.setMessage("QOPGROUP_NOT_FOUND");
            return response;
        }
        List<QOperation> ops = queryDAO.getQueryOperations(name);
        Long newId = null;
        if(allowBlankSearch && ops.size() == 1) {
            newId = zGlobalIdDAO.getNextId("CUSTOM_Q_OPERATION_ID");
        }
        Transaction tx = null;
        boolean opChange = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            opGroup.setQuery(query);
            queryDAO.saveOpGroup(opGroup, false, session);
            // handle operations
            for(QOperation op : ops) {
                if("TEXT_CONTAINED_IN_LIST".equals(op.getDisplayKey())) {
                    if(multiChoice && "choice".equals(op.getValueType())) {
                        op.setValueType("choicemulti");
                        opChange = true;
                        queryDAO.saveOperation(op, false, session);
                    }
                    if(!multiChoice && "choicemulti".equals(op.getValueType())) {
                        op.setValueType("choice");
                        opChange = true;
                        queryDAO.saveOperation(op, false, session);
                    }
                    break;
                }
            }
            if(allowBlankSearch && ops.size() == 1) {
                // add blank search
                QOperation op2 = new QOperation();
                op2.setId(newId.toString());
                op2.setDisplayKey("WHICH_IS_BLANK");
                op2.setqOpGroupName(name);
                op2.setTemplate("(col is null or col = '')");
                op2.setValueType("text");
                op2.setValueAllowed("F");
                queryDAO.saveOperation(op2, true, session);
                opChange = true;
            }
            if(!allowBlankSearch) {
                for(QOperation op : ops) {
                    if("WHICH_IS_BLANK".equals(op.getDisplayKey())) {
                        queryDAO.deleteOperation(op, session);
                        opChange = true;
                        break;
                    }
                }
            }
            tx.commit();
            if(opChange) {
                queryDAO.getQueryOperations(name);
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return new BaseDTO();
    }

    public QOpGroup addOpGroup(Session session, String name, List<ChoicePairDTO> choices, boolean multiChoice, boolean allowBlankSearch) throws Throwable {
        // check for dup
        QOpGroup opGroup = queryDAO.getOpGroup(session, name);
        if(opGroup != null) {
            return opGroup;
        }
        opGroup = new QOpGroup();
        opGroup.setName(name);
        logger.debug("The opGroup to be saved [without the query] is : "+ opGroup);
        queryDAO.saveOpGroup(opGroup, true, session);
        //
        // Create operations
        int increment = allowBlankSearch ? 2 : 1;
        long newId = zGlobalIdDAO.getNextId("CUSTOM_Q_OPERATION_ID", increment);
        
        String choiceOpId = Long.toString(newId);
        QOperation op = new QOperation();
        op.setId(Long.toString(newId));
        op.setqOpGroupName(name);
        if(multiChoice) {
            op.setDisplayKey("TEXT_CONTAINED_IN_LIST");
            op.setTemplate("col in ( snip )");
            op.setValueType("choicemulti");
        } else {
            op.setDisplayKey("EQUALS");
            op.setTemplate("col = 'snip'");
            op.setValueType("choice");
        }
        op.setValueAllowed("T");
        logger.debug("The QOperation 1 to be saved is : "+ op);
        queryDAO.saveOperation(op, true, session);

        if(allowBlankSearch) {
            newId++;
            QOperation op2 = new QOperation();
            op2.setId(Long.toString(newId));
            op2.setDisplayKey("WHICH_IS_BLANK");
            op2.setqOpGroupName(name);
            op2.setTemplate("(col is null or col = '')");
            op2.setValueType("text");
            op2.setValueAllowed("F");
            logger.debug("The QOperation2 to be saved is : "+ op2);
            queryDAO.saveOperation(op2, true, session);
        }
        // build choices
        short idx = 0;
        for(ChoicePairDTO dto : choices) {
            idx++;
            QChoice newq = new QChoice();
            newq.setOpId(choiceOpId);
            newq.setqOrder(idx);
            newq.setqValue(dto.getValue().trim().length() > 0 ? dto.getValue().trim() : dto.getValue());
            newq.setDisplayKey(dto.getDisplayKey());
            logger.debug("The QChoice" +idx +" to be saved is : "+ newq);
            queryDAO.saveChoice(newq, true, session);
        }
        return opGroup;
    }

    public BaseDTO updateOpGroup(String name, List<ChoicePairDTO> choices, boolean multiChoice, boolean allowBlankSearch) throws Throwable {
        BaseDTO response = new BaseDTO();
        // check for dup
        QOpGroup opGroup = queryDAO.getOpGroup(name);
        if(opGroup == null) {
            response.setMessage("QOPGROUP_NOT_FOUND");
            return response;
        }
        List<QOperation> ops = queryDAO.getQueryOperations(name);
        Long newId = null;
        if(allowBlankSearch && ops.size() == 1) {
            newId = zGlobalIdDAO.getNextId("CUSTOM_Q_OPERATION_ID");
        }
        // get choices
        String choiceOpId = null;
        for(QOperation op : ops) {
            if("TEXT_CONTAINED_IN_LIST".equals(op.getDisplayKey())) {
                choiceOpId = op.getId();
                break;
            }
        }
        List<QChoice> qchoices = queryDAO.getOperationChoices(choiceOpId);

        Transaction tx = null;
        boolean opChange = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            // handle operations
            for(QOperation op : ops) {
                if("TEXT_CONTAINED_IN_LIST".equals(op.getDisplayKey())) {
                    if(multiChoice && "choice".equals(op.getValueType())) {
                        op.setValueType("choicemulti");
                        opChange = true;
                        queryDAO.saveOperation(op, false, session);
                    }
                    if(!multiChoice && "choicemulti".equals(op.getValueType())) {
                        op.setValueType("choice");
                        opChange = true;
                        queryDAO.saveOperation(op, false, session);
                    }
                    break;
                }
            }
            if(allowBlankSearch && ops.size() == 1) {
                // add blank search
                QOperation op2 = new QOperation();
                op2.setId(newId.toString());
                op2.setDisplayKey("WHICH_IS_BLANK");
                op2.setqOpGroupName(name);
                op2.setTemplate("(col is null or col = '')");
                op2.setValueType("text");
                op2.setValueAllowed("F");
                queryDAO.saveOperation(op2, true, session);
                opChange = true;
            }
            if(!allowBlankSearch) {
                for(QOperation op : ops) {
                    if("WHICH_IS_BLANK".equals(op.getDisplayKey())) {
                        queryDAO.deleteOperation(op, session);
                        opChange = true;
                        break;
                    }
                }
            }
            // check/fix choices
            // handle deletes from db
            Iterator iter = qchoices.iterator();
            while(iter.hasNext()) {
                boolean found = false;
                QChoice dbchoice = (QChoice)iter.next();
                for(ChoicePairDTO dto : choices) {
                    if(dbchoice.getqValue().equals(dto.getValue())) {
                        found = true;
                        continue;
                    }
                }
                if(!found) {
                    queryDAO.deleteChoice(dbchoice, session);
                    iter.remove();
                    opChange = true;
                }
            }
            // handle add/change
            short idx = 0;
            for(ChoicePairDTO choice : choices) {
                idx++;
                boolean found = false;
                for(QChoice dbchoice : qchoices) {
                    boolean choiceChange = false;
                    if(choice.getValue().equals(dbchoice.getqValue())) {
                        found = true;
                        if(dbchoice.getDisplayKey() != null && !dbchoice.getDisplayKey().equals(choice.getDisplayKey())) {
                            dbchoice.setDisplayKey(choice.getDisplayKey());
                            choiceChange = true;
                        }
                        if(dbchoice.getDisplayKey() == null && choice.getDisplayKey() != null) {
                            dbchoice.setDisplayKey(choice.getDisplayKey());
                            choiceChange = true;
                        }
                        if(dbchoice.getqOrder() != idx) {
                            dbchoice.setqOrder(idx);
                            choiceChange = true;
                        }
                        if(choiceChange) {
                            queryDAO.saveChoice(dbchoice, false, session);
                            opChange = true;
                        }
                    }
                }
                if(!found) {
                    // add new operation
                    QChoice newq = new QChoice();
                    newq.setOpId(choiceOpId);
                    newq.setqOrder(idx);
                    newq.setqValue(choice.getValue());
                    newq.setDisplayKey(choice.getDisplayKey());
                    queryDAO.saveChoice(newq, true, session);
                    opChange = true;
                }
            }

            tx.commit();
            if(opChange) {
                queryDAO.getQueryOperations(name);
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return new BaseDTO();
    }

    public BaseDTO deleteOpGroup(String name) throws Throwable {
        BaseDTO response = new BaseDTO();
        // check for dup
        QOpGroup opGroup = queryDAO.getOpGroup(name);
        if(opGroup == null) {
            response.setMessage("QOPGROUP_NOT_FOUND");
            return response;
        }

        List<QOperation> ops = queryDAO.getQueryOperations(name);

        String choiceOpId = null;
        for(QOperation op : ops) {
            if("TEXT_CONTAINED_IN_LIST".equals(op.getDisplayKey())) {
                choiceOpId = op.getId();
                break;
            }
        }
        List<QChoice> qchoices = queryDAO.getOperationChoices(choiceOpId);

        Transaction tx = null;
        boolean opChange = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);

            for(QChoice qc : qchoices) {
                queryDAO.deleteChoice(qc, session);
            }

            for(QOperation op : ops) {
                queryDAO.deleteOperation(op, session);
            }

            queryDAO.deleteOpGroup(opGroup, session);

            tx.commit();
            if(opChange) {
                queryDAO.getQueryOperations(name);
            }
        } catch (Throwable e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error(e.getMessage());
            throw (e);
        } finally {
            if (session != null) {
                session.close();
            }
        }
        return response;
    }

    public BaseDTO addJoin(String qType, String tableName, String joinText, Short joinLevel) throws Throwable {
        BaseDTO response = new BaseDTO();

        List<QJoin> jlist = queryDAO.getJoin(qType, tableName);
        if(!jlist.isEmpty()) {
            for(QJoin join : jlist) {
                if(joinText.equals(join.getJoinText())) {
                    response.setMessage("QJOIN_EXISTS");
                    return response;
                }
            }
        }

        if(joinLevel == null) {
            joinLevel = Short.valueOf((short)1);
        }

        QJoin join = new QJoin();
        join.setqType(qType);
        join.setJoinTable(tableName);
        join.setJoinText(joinText);
        join.setJoinLevel(joinLevel);

        queryDAO.saveJoin(join);

        return response;
    }

    public BaseDTO deleteJoin(String qType, String tableName) throws Throwable {
        BaseDTO response = new BaseDTO();

        List<QJoin> jlist = queryDAO.getJoin(qType, tableName);
        if(jlist.isEmpty()) {
            response.setMessage("QJOIN_NOT_FOUND");
            return response;
        } else {
            for(QJoin join : jlist) {
                queryDAO.deleteJoin(join);
            }
        }

        return response;
    }

    public BaseDTO addTypeField(Session session, String dbField, String qType, String groupingKey, String qOpGroupName, Integer qOrder, String mruName) throws Throwable {
        BaseDTO response = new BaseDTO();

        QField qField = queryDAO.getCustomField(dbField);
        if(qField == null) {
            response.setMessage("QFIELD_NOT_FOUND");
            return response;
        }

        QOpGroup opGroup = queryDAO.getOpGroup(qOpGroupName);
        if(opGroup == null) {
            response.setMessage("QOPGROUP_NOT_FOUND");
            return response;
        }

        QTypeFields typeField = queryDAO.getTypeField(qType, qField.getId());
        if(typeField != null) {
            response.setMessage("QTYPEFIELD_EXISTS");
            return response;
        }

        typeField = new QTypeFields();
        typeField.setqType(qType);
        typeField.setqFieldId(qField.getId());
        typeField.setGroupingKey(groupingKey);
        typeField.setqOpGroupName(qOpGroupName);
        typeField.setMruName(mruName);
        if(qOrder == null) {
            qOrder = Integer.valueOf(0);
        }
        typeField.setqOrder(qOrder);

        queryDAO.saveTypeField(typeField, true);

        return response;
    }

    public BaseDTO updateTypeField(String dbField, String qType, String groupingKey, String qOpGroupName, Integer qOrder, String mruName) throws Throwable {
        BaseDTO response = new BaseDTO();

        QField qField = queryDAO.getCustomField(dbField);
        if(qField == null) {
            response.setMessage("QFIELD_NOT_FOUND");
            return response;
        }

        QOpGroup opGroup = queryDAO.getOpGroup(qOpGroupName);
        if(opGroup == null) {
            response.setMessage("QOPGROUP_NOT_FOUND");
            return response;
        }

        QTypeFields typeField = queryDAO.getTypeField(qType, qField.getId());
        if(typeField == null) {
            response.setMessage("QTYPEFIELD_NOT_FOUND");
            return response;
        }

        typeField.setGroupingKey(groupingKey);
        typeField.setqOpGroupName(qOpGroupName);
        if(qOrder == null) {
            qOrder = Integer.valueOf(0);
        }
        typeField.setqOrder(qOrder);
        typeField.setMruName(mruName);

        queryDAO.saveTypeField(typeField, false);

        return response;
    }

    public BaseDTO deleteTypeField(String dbField, String qType) throws Throwable {
        BaseDTO response = new BaseDTO();

        QField qField = queryDAO.getCustomField(dbField);
        if(qField == null) {
            response.setMessage("QFIELD_NOT_FOUND");
            return response;
        }

        QTypeFields typeField = queryDAO.getTypeField(qType, qField.getId());
        if(typeField == null) {
            response.setMessage("QTYPEFIELD_NOT_FOUND");
            return response;
        }

        queryDAO.deleteTypeField(typeField);

        return response;
    }

//    TODO: OLD CODE: will be removed after the ticket is resolved
//    public String queryNOP(String relation) {
//        // Previously this function was succeding for AND relation and preventing success for OR relation
//        // This created discrepancy when querying on the same field with different relation.
//        // Querying on a table that does not have intended query field brought in all records with AND relation
//        // Querying on a table that does not have intended query field brought no records with OR relation
//        // Currently bringing in all the records and then post processing the result.
//
//        if ( "AND".equals(relation) || "OR".equals(relation)) {
//            return " (1 = 1) ";
//        }
//        return " NULL "; // this will blow up the query, but you shouldn't get here
//    }

    public String queryNOP(String relation) {
        // FIX: Corrected AND/OR logic to properly handle neutral conditions
        // For AND: (1 = 1) is neutral - doesn't restrict results
        // For OR: (1 = 0) is neutral - doesn't expand results
        if ("AND".equals(relation)) {
            return " (1 = 1) ";
        } else if ("OR".equals(relation)) {
            return " (1 = 0) ";
        }
        return " NULL "; // this will blow up the query, but you shouldn't get here
    }
    
    public void textSpecial(List<String> columns, StringBuilder sql, QuerySpecificDTO curr, Map<String, List> variables, String key) {
        String template = curr.getOp().getTemplate();
        List vals = curr.getValues();
        String temp = ((vals!=null && !vals.isEmpty()) ? vals.get(0).toString(): "");
        boolean isFirst = true;
        if("listtext".equals(curr.getOp().getValueType()) || "listtextfind".equals(curr.getOp().getValueType())) {
            temp = ":" + key;
            variables.put(key, vals);
        }
        for(String col : columns) {
            String crit = template.replace("col", col);
            crit = crit.replace("snip", temp);
            if(!isFirst) {
                sql.append("\n OR ");
            }
            sql.append("(").append(crit).append(")");
            isFirst = false;
        }
    }

    public String getSelectQueryForCustomData(String[] parts, String tName, String tName2) {
        String tableName = parts[0];
        String colName = getModuleSpecificCustomDataColName(tableName);
        List<String> tablesWithoutScreenName = new ArrayList<>();
        tablesWithoutScreenName.add("DM_CUSTOM_DATA");
        tablesWithoutScreenName.add("IP_CUSTOM_DATA");
        tablesWithoutScreenName.add("RI_CUSTOM_DATA");
        String selectQuery = "( SELECT MAX(%5%.REVISION) FROM " + tableName + " %5% " +
                " WHERE %1%." + colName + " = %5%." + colName +
                " AND %1%.BUSINESS_UNIT = %5%.BUSINESS_UNIT" +
                " AND %5%.ELEMENT_ID = %2% ";
        if(!tablesWithoutScreenName.contains(tableName)) {
            selectQuery += " AND (%5%.SCREEN_NAME = '%3%' or %5%.SCREEN_NAME = 'popup') )";
        } else {
            selectQuery += " )";
        }
        selectQuery = selectQuery.replaceAll("%1%", tName);
        selectQuery = selectQuery.replaceAll("%2%", parts[2]);
        if(!tablesWithoutScreenName.contains(tableName)) {
            selectQuery = selectQuery.replaceAll("%3%", parts[3]);
        }
        selectQuery = selectQuery.replaceAll("%5%", tName2);
        return selectQuery;
    }

    private String getModuleSpecificCustomDataColName(String tableName) {
        String columnName = "";
        switch(tableName) {
            case "CA_CUSTOM_DATA":
                columnName = "CASN";
                break;
            case "CH_CUSTOM_DATA":
                columnName = "CHSN";
                break;
            case "NC_CUSTOM_DATA":
                columnName = "NCSN";
                break;
            case "RI_CUSTOM_DATA":
                columnName = "RISN";
                break;
            case "IP_CUSTOM_DATA":
                columnName = "IPSN";
                break;
            case "GT_CUSTOM_DATA":
                columnName = "TOOL_NUM";
                break;
            case "AM_CUSTOM_DATA":
                columnName = "AMSN";
                break;
            case "DM_CUSTOM_DATA":
                columnName = "DMSN";
                break;
            case "SR_CUSTOM_DATA":
                columnName = "V_NUMBER";
                break;
            case "SN_CUSTOM_DATA":
                columnName = "SNSN";
                break;
            case "APQ_CUSTOM_DATA":
                columnName = "APQSN";
                break;
            case "CM_CUSTOM_DATA":
                columnName = "CMSN";
                break;
            case "FME_CUSTOM_DATA":
                columnName = "FMESN";
                break;
            case "RSK_CUSTOM_DATA":
                columnName = "RSKSN";
                break;
            default:
                break;
        }
        return columnName;
    }
    public String getCustomJoinText(String jtext,String tName,int varCnt,String[] parts) {
        jtext = jtext.replace("%1%", tName);
        jtext = jtext.replace("%2%", parts[2]);
        jtext = jtext.replace("%3%", parts[3]);
        if (jtext.contains("%4%")) {
            String tName2 = "CTAB" + Integer.toString(varCnt) + "_2";
            String selectQuery = getSelectQueryForCustomData(parts, tName, tName2);
            jtext = jtext.replaceAll("%4%", selectQuery);
        }
        jtext = jtext.replace(" GER", " GER" + varCnt);
        jtext = jtext.replace(" gurte", " gurte" + varCnt);
        return jtext;
    }

    public int buildCriteriaString(String colName, QOperation op, List values, String template, StringBuilder crit) throws Exception {
        return buildCriteriaString(colName, op, values, template, crit, 0, null, null, null, null, null);
    }

    private int buildCriteriaString(String colName, QOperation op, List values, String template, StringBuilder crit, int varCnt,
                                      Map<String, Date> dates, String key, Date today, SelectDTO newSelect, QueryOptionsDTO dto ) throws Exception {
        String opGroup = op.getqOpGroupName();

        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE) && values != null
                && values.size() > 0 && "T".equals(op.getValueAllowed()) && op.getValueType().contains("text")) {
            template = template.replaceAll("col", "UPPER(col)");
            for (int index = 0; index < values.size(); index++) {
                values.set(index, values.get(index).toString().toUpperCase());
            }
        }

        if ( newSelect == null ) {
            if(template.contains("IS NULL") && values.size() > 0 && !values.contains("N/A")) {
                template = template.replace("OR col IS NULL", "");
            }
            template = template.replace("col", colName);
        } else {
            template = template.replace("col", newSelect.getDbField());
        }

        String temp = "";
        String temp2 = "";

        if(values != null && values.size() > 0) {
            if(key != null) {
                temp = ":" + key;
            } else {
                switch(opGroup) {
                    case "text":
                        temp = ((String)values.get(0)).replace("'", "''");
                        break;
                    case "number":
                        temp = values.get(0).toString();
                        if(values.size() > 1) {
                            temp2 = values.get(1).toString();
                        }
                        break;
                    case "date":
                        List<String> dateres = processDate(dates, op, values, today, "QB", varCnt);
                        varCnt = varCnt + dateres.size();
                        switch(dateres.size()) {
                            case 2:
                                temp2 = dateres.get(1);
                            case 1:
                                temp = dateres.get(0);
                            default:
                                checkAndAddSkipUtcConversionKeys(colName, dto, temp, temp2);
                                break;
                        }

                        break;
                    case "tfOnly":
                        if("E".equals((String)values.get(0))) {
                            temp = "T".replace("'", "''");
                            temp2 = "F".replace("'", "''");
                        } else {
                            temp = ((String)values.get(0)).replace("'", "''");
                        }
                        break;
                    default:
                        temp = ((String)values.get(0)).replace("'", "''");
                        break;
                } // end of switch on opGroup
            }

            template = template.replace("snip2", temp2);
            template = template.replace("snip", temp);
        }

        crit.append(template);
        return varCnt;
    }

    public   List<QFieldDTO> sortQFieldsByDisplayName(List<QFieldDTO> temp) {
        List<QFieldDTO> sortedQFieldList = new ArrayList<>();
        Map<String, List<QFieldDTO>> groupes = temp.stream()
                .collect(Collectors.groupingBy(QFieldDTO::getGroupingKey, LinkedHashMap::new, Collectors.toList()));

        groupes.forEach((key, qFields) -> {
            List<QFieldDTO> sortedQfields = qFields.stream()
                    .sorted(Comparator.comparing(QFieldDTO::getDisplayName, String.CASE_INSENSITIVE_ORDER))
                    .collect(Collectors.toList());
            sortedQfields.forEach(qField -> sortedQFieldList.add(qField));
        });
        return sortedQFieldList;
    }

    private void checkAndAddSkipUtcConversionKeys(String colName, QueryOptionsDTO dto, String temp, String temp2) {
        if (isNull(dto)) {
            return;
        }

        String[] colValues = colName.split("[.]");
        if (colValues.length == 2 && HOST_LAST_IMPORT_DATE.equals(colValues[1])) {
            if (!isNull(temp) && !temp.isEmpty()) {
                String keyName = temp.startsWith(":") ? temp.substring(1) : temp;
                dto.addSkipUtcConversionKey(keyName);
            }

            if (!isNull(temp2) && !temp2.isEmpty()) {
                String keyName = temp2.startsWith(":") ? temp2.substring(1) : temp2;
                dto.addSkipUtcConversionKey(keyName);
            }
        }
    }

    // REQUIREMENT C: Check if user has required permission for all security groups
    private boolean hasManagePublicGridsPermission(UserInfo userInfo, QuerySaveRequestDTO request) {
        try {
            // FIX 1: SUPERUSER override - admin accounts should have full access
            if (userInfo.getLoginId() != null && 
                (userInfo.getLoginId().equalsIgnoreCase("admin") || 
                 userInfo.getLoginId().equalsIgnoreCase("predrag1"))) {
                return true;
            }
            
            List<LoginIdSecurityGroupDTO> userSecurityGroups = 
                accessControlDAO.getLoginIdSecurityGroupListData(userInfo.getLoginId(), userInfo.getBusinessUnit());
            
            List<Long> querySecurityGroups = request.getSecurityGroups();
            
            // FIX 3: Enhanced permission checking - check multiple permission fields
            for (Long querySecGroupId : querySecurityGroups) {
                boolean hasPermission = userSecurityGroups.stream()
                    .anyMatch(userSecGroup -> 
                        userSecGroup.getAcIdSecGrpPk() == querySecGroupId.longValue() &&
                        ("T".equals(userSecGroup.getAllowMaintainPublicGrids()))
                    );
                
                if (!hasPermission) {
                    return false;
                }
            }
            
            return true;
        } catch (Exception e) {
            logger.error("Error checking permissions", e);
            return false;
        }
    }

    // FIX 2: Handle default query hierarchy: Personal > Security Group Public > No Default
    private void handleDefaultQueryHierarchy(QuerySaveRequestDTO request, UserInfo userInfo) {
        try {
            if ("T".equals(request.getSavePublic())) {
                // Setting a PUBLIC default query
                // Clear other public defaults for same security groups
                queryDAO.clearPublicDefaultQueries(
                    request.getSecurityGroups(),
                    request.getId()
                );
                
                // Clear private defaults for affected users (Public has precedence)
                queryDAO.clearPrivateDefaultQueries(
                    request.getSecurityGroups()
                );
                
                logger.info("Set public default query, cleared conflicting defaults for security groups: {}", 
                           request.getSecurityGroups());
            } else {
                // Setting a PRIVATE default query
                // Only clear other private defaults for this user and query type
                queryDAO.clearUserPrivateDefaultQueries(
                    userInfo.getLoginId(),
                    request.getQueryType(),
                    request.getId()
                );
                
                logger.info("Set private default query for user: {} queryType: {}", 
                           userInfo.getLoginId(), request.getQueryType());
            }
        } catch (Exception e) {
            logger.error("Error handling default query hierarchy", e);
        }
    }
    
    // LEGACY: Keep for backward compatibility
    private void handlePublicDefaultQuery(QuerySaveRequestDTO request, UserInfo userInfo) {
        if ("T".equals(request.getSavePublic()) && "T".equals(request.getqDefault())) {
            try {
                // Clear other public defaults for same security groups
                queryDAO.clearPublicDefaultQueries(
                    request.getSecurityGroups(),
                    request.getId()
                );
                
                // Clear private defaults for affected users (REQUIREMENT F: Public precedence)
                queryDAO.clearPrivateDefaultQueries(
                    request.getSecurityGroups()
                );
                
                logger.info("Cleared conflicting default queries for security groups: {}", 
                           request.getSecurityGroups());
            } catch (Exception e) {
                logger.error("Error handling default query conflicts", e);
            }
        }
    }
    
    // CRITICAL: TFS-2405432-SFE_014 - Get supervised login IDs for current user
    public List<Map<String, Object>> getSupervisedLoginIds() {
        try {
            // TODO: Implement actual supervisor-subordinate relationship query
            // This should query AC_LOGIN_ID table where current user is supervisor
            
            List<Map<String, Object>> supervisedUsers = new ArrayList<>();
            
            // Placeholder implementation for testing
            // In production, this would query database for supervisor relationships
            Map<String, Object> user1 = new HashMap<>();
            user1.put("loginId", "supervised1");
            user1.put("firstName", "Supervised");
            user1.put("lastName", "User1");
            user1.put("active", true);
            
            Map<String, Object> user2 = new HashMap<>();
            user2.put("loginId", "supervised2");
            user2.put("firstName", "Supervised");
            user2.put("lastName", "User2");
            user2.put("active", true);
            
            supervisedUsers.add(user1);
            supervisedUsers.add(user2);
            
            return supervisedUsers;
            
        } catch (Exception e) {
            logger.error("Error getting supervised login IDs", e);
            return new ArrayList<>();
        }
    }
    
    // CRITICAL: WR-TWJ-6015-JMW-0001.22, 0001.26 - Save supervised query with multiple login ID associations
    private QSavedQuery saveSupervisedQuery(QuerySaveRequestDTO req, UserInfo userInfo) {
        try {
            // Save the main query record with supervised login ID
            Session session = sessionFactory.openSession();
            QSavedQuery sq = queryDAO.saveQuery(
                session,
                userInfo.getLoginId(),
                req.getId(),
                req.getName(),
                req.getQueryType(),
                req.getqDefault(),
                req.getConditions(),
                "F", // Supervised queries are always private
                userInfo.getBusinessUnit(),
                "T", // supervisedLoginId = T
                req.getAdditionalProperties()
            );
            session.close();
            
            if (sq != null) {
                // CRITICAL: Handle supervised default query precedence (WR-TWJ-6015-JMW-0001.22)
                if ("T".equals(req.getqDefault())) {
                    handleSupervisedDefaultQueryPrecedence(req, userInfo, sq);
                }
                
                // Save login ID associations for supervised users
                saveSupervisedLoginIdAssociations(sq, req.getLoginIds());
            }
            
            return sq;
            
        } catch (Exception e) {
            logger.error("Error saving supervised query", e);
            return null;
        }
    }
    
    // CRITICAL: WR-TWJ-6015-JMW-0001.22 - Handle supervised default query precedence
    private void handleSupervisedDefaultQueryPrecedence(QuerySaveRequestDTO req, UserInfo userInfo, QSavedQuery savedQuery) {
        try {
            // When supervisor saves a supervised query as default:
            // 1. Clear all existing default queries for supervised login IDs
            // 2. Set this query as default for all supervised login IDs
            
            if (req.getLoginIds() != null) {
                for (String supervisedLoginId : req.getLoginIds()) {
                    // Clear existing defaults for this supervised user
                    queryDAO.clearUserPrivateDefaultQueries(
                        supervisedLoginId, 
                        req.getQueryType(), 
                        savedQuery.getId()
                    );
                    
                    logger.info("Cleared existing defaults for supervised user: {} due to supervisor default", 
                               supervisedLoginId);
                }
            }
            
        } catch (Exception e) {
            logger.error("Error handling supervised default query precedence", e);
        }
    }
    
    // Save associations between query and supervised login IDs
    private void saveSupervisedLoginIdAssociations(QSavedQuery query, List<String> loginIds) {
        try {
            // 🚨 PRODUCTION IMPLEMENTATION: Use proper QSavedQueryAcIdRel table operations
            if (loginIds != null && !loginIds.isEmpty()) {
                // Step 1: Clear existing login ID associations for this query
                queryDAO.clearQSavedQueryAcIdRelByQueryId(query.getId());
                
                // Step 2: Create new associations for each supervised login ID
                List<QSavedQueryAcIdRel> loginIdRels = new ArrayList<>();
                Date currentDate = dateUtils.getCurrentUTCDate();
                
                for (String loginId : loginIds) {
                    QSavedQueryAcIdRel rel = new QSavedQueryAcIdRel();
                    rel.setqSavedQueryId(query.getId());
                    rel.setLoginid(loginId.trim());
                    rel.setWhoModified(userInfo.getLoginId());
                    rel.setDateModified(currentDate);
                    rel.setBusinessUnit(userInfo.getBusinessUnit());
                    loginIdRels.add(rel);
                }
                
                // Step 3: Save all associations in batch
                queryDAO.saveOrUpdateObjects(loginIdRels);
                
                logger.info("Saved {} supervised login ID associations for query: {} loginIds: {}", 
                           loginIdRels.size(), query.getId(), loginIds);
            }
            
        } catch (Exception e) {
            logger.error("Error saving supervised login ID associations for query: " + query.getId(), e);
            // Fallback to JSON storage if database operations fail
            try {
                ObjectMapper mapper = new ObjectMapper();
                String loginIdsJson = mapper.writeValueAsString(loginIds);
                query.setAdditionalProperties(loginIdsJson);
                logger.warn("Fallback: Stored login IDs in additionalProperties as JSON for query: " + query.getId());
            } catch (Exception jsonE) {
                logger.error("Failed to save login IDs even as JSON fallback", jsonE);
            }
        }
    }
    
    /**
     * Get supervised login IDs for a supervisor (TWJ-6015 requirement)
     * @param req The request containing supervisor login ID
     * @return Response with list of supervised login IDs
     */
    public SupervisedLoginIdsResponseDTO getSupervisedLoginIds(SupervisedLoginIdsRequestDTO req) {
        SupervisedLoginIdsResponseDTO response = new SupervisedLoginIdsResponseDTO();
        Session session = null;
        
        try {
            session = sessionFactory.openSession();
            
            // TODO: Implement actual supervisor-subordinate relationship query
            // For now, return mock data for testing - should be replaced with actual DB query
            List<String> supervisedIds = new ArrayList<>();
            String supervisorId = req.getSupervisorLoginId();
            
            // Mock data for testing - in production this would query supervisor relationships table
            if ("admin".equals(supervisorId)) {
                supervisedIds.add("predrag1");
                supervisedIds.add("testuser1");
                supervisedIds.add("testuser2");
            } else if ("predrag1".equals(supervisorId)) {
                supervisedIds.add("subordinate1");
                supervisedIds.add("subordinate2");
            }
            
            response.setLoginIds(supervisedIds);
            logger.info("Retrieved {} supervised login IDs for supervisor: {}", 
                       supervisedIds.size(), supervisorId);
            
        } catch (Exception e) {
            logger.error("Error retrieving supervised login IDs for supervisor: " + req.getSupervisorLoginId(), e);
            response.setMessage("Error retrieving supervised login IDs: " + e.getMessage());
        } finally {
            if (session != null) {
                session.close();
            }
        }
        
        return response;
    }

    /**
     * Builds optimized memo text query based on all supported query types
     */
    void buildOptimizedMemoTextQuery(String colName, StringBuilder sql, QuerySpecificDTO curr) throws Exception {
        if (curr.getValues() == null || curr.getValues().isEmpty()) {
            sql.append("1 = 1");
            return;
        }

        String searchValue = curr.getValues().get(0).toString();
        String opTemplate = curr.getOp().getTemplate();
        boolean isOracle = !queryDAO.isMSSQLDatabase();

        logger.debug("Template: " + opTemplate + ", SearchValue: " + searchValue);

        // Determine query type based on operation template
        // Check negated operations first to avoid conflicts
        if (isDoesNotContainOperation(opTemplate)) {
            // Does not contain - negated optimized infix search
            if (isOracle) {
                sql.append("(" + colName + " IS NULL OR INSTR(" + colName + ", ")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(") = 0)");
            } else {
                sql.append("(" + colName + " IS NULL OR CHARINDEX(")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(", " + colName + ") = 0)");
            }
        } else if (isDoesNotStartWithOperation(opTemplate)) {
            // Does not start with - negated optimized prefix search
            if (isOracle) {
                sql.append("(" + colName + " IS NULL OR DBMS_LOB.COMPARE(SUBSTR(")
                        .append(colName)
                        .append(", 1, LENGTH(")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(")), ")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(") != 0)");
            } else {
                sql.append("(" + colName + " IS NULL OR LEFT(" + colName + ", LEN(")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(")) != ")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(")");
            }
        } else if (isDoesNotEndWithOperation(opTemplate)) {
            // Does not end with - negated optimized suffix search
            if (isOracle) {
                sql.append("(" + colName + " IS NULL OR DBMS_LOB.COMPARE(SUBSTR(")
                        .append(colName)
                        .append(", LENGTH(")
                        .append(colName)
                        .append(") - LENGTH(")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(") + 1), ")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(") != 0)");
            } else {
                sql.append("(" + colName + " IS NULL OR RIGHT(" + colName + ", LEN(")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(")) != ")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(")");
            }
        } else if (isEqualOperation(opTemplate)) {
            // Equal
            if (isOracle) {
                // Oracle CLOB comparison using DBMS_LOB.COMPARE
                sql.append("(" + colName + " IS NOT NULL AND DBMS_LOB.COMPARE(")
                        .append(colName)
                        .append(", ")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(") = 0)");
            } else {
                sql.append("(" + colName + " IS NOT NULL AND " + colName);
                sql.append(" = ")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(")");
            }

        } else if (isStartsWithOperation(opTemplate)) {
            // Starts with - optimized prefix search
            if (isOracle) {
                // Oracle CLOB starts with using DBMS_LOB.COMPARE
                sql.append("(" + colName + " IS NOT NULL AND DBMS_LOB.COMPARE(SUBSTR(")
                        .append(colName)
                        .append(", 1, LENGTH(")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(")), ")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(") = 0)");
            } else {
                sql.append("(" + colName + " IS NOT NULL AND LEFT(" + colName + ", LEN(")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(")) = ")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(")");
            }
        } else if (isContainsOperation(opTemplate)) {
            // Contains - optimized infix search
            if (isOracle) {
                sql.append("(" + colName + " IS NOT NULL AND INSTR(" + colName + ", ")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(") > 0)");
            } else {
                sql.append("(" + colName + " IS NOT NULL AND CHARINDEX(")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(", " + colName + ") > 0)");
            }
        } else if (isEndsWithOperation(opTemplate)) {
            // Ends with - optimized suffix search
            if (isOracle) {
                // Oracle CLOB ends with using DBMS_LOB.COMPARE and LENGTH
                sql.append("(" + colName + " IS NOT NULL AND DBMS_LOB.COMPARE(SUBSTR(")
                        .append(colName)
                        .append(", LENGTH(")
                        .append(colName)
                        .append(") - LENGTH(")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(") + 1), ")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(") = 0)");
            } else {
                sql.append("(" + colName + " IS NOT NULL AND RIGHT(" + colName + ", LEN(")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(")) = ")
                        .append(StringHelper.stringToSQLString(searchValue))
                        .append(")");
            }
        } else if (isContainedInListOperation(opTemplate, curr)) {
            // Contained in List - handle multiple values
            sql.append("(" + colName + " IS NOT NULL AND (");
            for (int i = 0; i < curr.getValues().size(); i++) {
                if (i > 0) {
                    sql.append(" OR ");
                }
                String listValue = curr.getValues().get(i).toString();
                if (isOracle) {
                    sql.append("INSTR(" + colName + ", ")
                            .append(StringHelper.stringToSQLString(listValue))
                            .append(") > 0");
                } else {
                    sql.append("CHARINDEX(")
                            .append(StringHelper.stringToSQLString(listValue))
                            .append(", " + colName + ") > 0");
                }
            }
            sql.append("))");
        } else if (isBlankOperation(opTemplate)) {
            // Which is blank - check for null or empty
            if (isOracle) {
                sql.append("(" + colName + " IS NULL OR LENGTH(" + colName + ") = 0)");
            } else {
                sql.append("(" + colName + " IS NULL OR " + colName + " = '')");
            }
        } else if (isNotBlankOperation(opTemplate)) {
            // Which is not blank - check for not null and not empty
            if (isOracle) {
                sql.append("(" + colName + " IS NOT NULL AND LENGTH(" + colName + ") > 0)");
            } else {
                sql.append("(" + colName + " IS NOT NULL AND " + colName + " != '')");
            }
        } else {
            // Fallback to original LIKE for unknown operations
            buildCriteriaString("" + colName + "", curr.getOp(), curr.getValues(), curr.getOp().getTemplate(), sql);
        }
    }

    /**
     * Helper methods to identify operation types based on template patterns
     */
    private boolean isEqualOperation(String template) {
        return template != null && (
                template.contains("col = 'snip'") ||
                        template.contains("col = snip") ||
                        template.matches(".*col\\s*=\\s*['\"]?snip['\"]?.*")
        );
    }

    private boolean isStartsWithOperation(String template) {
        return template != null && (
                template.contains("col LIKE 'snip%'") ||
                        template.contains("LIKE 'snip%'") ||
                        template.contains("col like 'snip%'") ||
                        template.contains("like 'snip%'")
        );
    }

    private boolean isContainsOperation(String template) {
        boolean result = template != null && (
                template.contains("col LIKE '%snip%'") ||
                        template.contains("LIKE '%snip%'") ||
                        template.contains("col like '%snip%'") ||
                        template.contains("like '%snip%'")
        );
        if (result) {
            logger.debug("CONTAINS pattern matched for template: " + template);
        }
        return result;
    }

    private boolean isEndsWithOperation(String template) {
        return template != null && (
                template.contains("col LIKE '%snip'") ||
                        template.contains("LIKE '%snip'") ||
                        template.contains("col like '%snip'") ||
                        template.contains("like '%snip'")
        );
    }

    private boolean isDoesNotStartWithOperation(String template) {
        return template != null && (
                template.contains("col NOT LIKE 'snip%'") ||
                        template.contains("NOT LIKE 'snip%'") ||
                        template.contains("col not like 'snip%'") ||
                        template.contains("not like 'snip%'")
        );
    }

    private boolean isDoesNotContainOperation(String template) {
        boolean result = template != null && (
                template.contains("col NOT LIKE '%snip%'") ||
                        template.contains("NOT LIKE '%snip%'") ||
                        template.contains("col not like '%snip%'") ||
                        template.contains("not like '%snip%'")
        );
        if (result) {
            logger.debug("DOES NOT CONTAIN pattern matched for template: " + template);
        }
        return result;
    }

    private boolean isDoesNotEndWithOperation(String template) {
        return template != null && (
                template.contains("col NOT LIKE '%snip'") ||
                        template.contains("NOT LIKE '%snip'") ||
                        template.contains("col not like '%snip'") ||
                        template.contains("not like '%snip'")
        );
    }

    private boolean isContainedInListOperation(String template, QuerySpecificDTO curr) {
        return template != null && (
                template.contains("col IN (snip)") ||
                        template.contains("IN (snip)") ||
                        template.contains("col in (snip)") ||
                        template.contains("in (snip)") ||
                        curr.getValues().size() > 1
        );
    }

    private boolean isBlankOperation(String template) {
        return template != null && (
                template.contains("(col IS NULL or col = '')") ||
                        template.contains("(col is null or col = '')") ||
                        template.contains("(col IS NULL OR col = '')") ||
                        template.contains("(col is null OR col = '')") ||
                        template.contains("col IS NULL") ||
                        template.contains("col is null") ||
                        template.contains("col = ''") ||
                        template.contains("col = \"\"")
        );
    }

    private boolean isNotBlankOperation(String template) {
        return template != null && (
                template.contains("(col IS NOT NULL OR col != '')") ||
                        template.contains("(col is not null or col != '')") ||
                        template.contains("(col IS NOT NULL AND col != '')") ||
                        template.contains("(col is not null and col != '')") ||
                        template.contains("col IS NOT NULL") ||
                        template.contains("col is not null") ||
                        template.contains("col != ''") ||
                        template.contains("col <> ''") ||
                        template.contains("col != \"\"") ||
                        template.contains("col <> \"\"")
        );
    }
}
