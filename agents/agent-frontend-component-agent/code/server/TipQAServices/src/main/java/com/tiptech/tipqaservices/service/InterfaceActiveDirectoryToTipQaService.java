// LINT_TAG 5130167751431BBB0C1195ACE06379BE8705435E9F622838881F714FC48DD599
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.AcIdsDAO;
import com.tiptech.tipqadatamodel.dao.StgPersonnelBumDAO;
import com.tiptech.tipqadatamodel.dao.StgPersonnelDAO;
import com.tiptech.tipqadatamodel.domain.ActiveDirectoryAndDatabaseFieldMap;
import com.tiptech.tipqadatamodel.domain.ActiveDirectoryConfigurationObj;
import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.HostToQAOptions;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.domain.StgPersonnelBum;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.ldap.core.AttributesMapper;
import org.springframework.ldap.core.LdapTemplate;
import org.springframework.ldap.query.SearchScope;
import org.springframework.stereotype.Repository;

import javax.naming.NamingEnumeration;
import javax.naming.directory.Attribute;
import javax.naming.directory.Attributes;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.StringTokenizer;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import static java.util.Objects.isNull;
import static org.springframework.ldap.query.LdapQueryBuilder.query;


@Repository(value = "InterfaceActiveDirectoryToTipQaService")
@Scope("singleton")
public class InterfaceActiveDirectoryToTipQaService extends InterfaceERPService {
    @Autowired
    private AgentLog agentLog;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private InterfaceService interfaceService;

    @Autowired
    private StgPersonnelDAO stgPersonnelDAO;

    @Autowired
    private StgPersonnelBumDAO stgPersonnelBumDAO;

    @Autowired
    private AcIdsDAO acIdsDAO;

    private static final String separatorOfSecurityGroup = ",";

    void integrateActiveDirectoryIntoPersonnelAgent(AgentInfoDTO agentInfo, long logId) throws Exception {
        InterfaceAgentLogDTO logDTO = new InterfaceAgentLogDTO(agentInfo, logId);
        try {
            HostToQAOptions hostToQAOptions = agentInfo.getInterfaceOptions().hostToQAOptions;
            agentLog.pushNextAgentLog(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Integrating Active Directory into Personnel Agent");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PERSONNEL_ACTIVE_DIRECTORY");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentUTCDate();
            if(hostToQAOptions.activeDirectoryConfigurationObj == null) {
                agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Unable to create LDAP Connection. Please provide connection information.");
                return;
            }
            String emptyConfigurationFieldsString = getActiveDirEmptyConfigFieldList(hostToQAOptions.activeDirectoryConfigurationObj);
            if (!isNullorEmpty(emptyConfigurationFieldsString)) {
                agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Unable to create LDAP Connection. Please provide correct connection input for " + emptyConfigurationFieldsString + " fields");
                return;
            }
            LdapTemplate activeDirectoryContext = createActiveDirectoryContext(hostToQAOptions.activeDirectoryConfigurationObj, logDTO);
            if (isNull(activeDirectoryContext)) {
                agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Error! Unable to create LDAP Connection.");
                return;
            }
            BaseDTO connectToAddStatus = interfaceService.connectToActiveDirectory(hostToQAOptions.activeDirectoryConfigurationObj, null);
            if (!"Connection Success!".equals(connectToAddStatus.getMessage())) {
                agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Error! Unable to Active Directory. Please provide proper Connection.");
                return;
            }
            Map<String, String> activeDirToStgTableMap = getActiveDirToStgTableMap(hostToQAOptions.activeDirDatabaseFieldMapForPersonnel);
            String unMappedColumns = listOfFieldsNeedsToBeMapped(activeDirToStgTableMap);
            if (!isNullorEmpty(unMappedColumns)) {
                agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.ERROR,
                        "Unable to continue Integration Active Directory. Please add proper Active Directory mapping for " + unMappedColumns + ".");
                return;
            }
            try {
                currentDate = populateStgPersonnel(activeDirectoryContext, activeDirToStgTableMap, agentInfo, hostLastImportDate, logDTO, lastRan);
            } finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceActiveDirectoryToTipQaService.integrateActiveDirectoryIntoPersonnelAgent", logDTO);
        } finally {
            completeAgentLogForAgent("Integration of Active Directory into Personnel Agent.", logDTO);
        }
        return;
    }

    private String listOfFieldsNeedsToBeMapped(Map<String, String> activeDirToStgTableMap) {
        List<String> columnsMustHaveActiveDirAttr = getListOfPriorityFieldsThatNeedsToHaveADAttr();
        List<String> columnsDoesNotHaveActiveDirAttr = new ArrayList<>();
        boolean missingNotNullColumn = false;
        for (String column : columnsMustHaveActiveDirAttr) {
            if (!activeDirToStgTableMap.containsKey(column) || activeDirToStgTableMap.get(column) == null) {
                columnsDoesNotHaveActiveDirAttr.add(column);
            }
        }
        for(String column : columnsDoesNotHaveActiveDirAttr) {
            if(!"PERSONNEL_ID".equals(column) && !"LOGINID".equals(column)) {
                missingNotNullColumn = true;
            }
        }
        return (missingNotNullColumn || (columnsDoesNotHaveActiveDirAttr.contains("PERSONNEL_ID") && columnsDoesNotHaveActiveDirAttr.contains("LOGINID")))
                ? columnsDoesNotHaveActiveDirAttr.stream().collect(Collectors.joining(", ")) : "";
    }

    private List<String> getListOfPriorityFieldsThatNeedsToHaveADAttr() {
        List<String> listOfColumnsName = new ArrayList<>();
        listOfColumnsName.add("PERSONNEL_ID");
        listOfColumnsName.add("LOGINID");
        return listOfColumnsName;
    }

    private String getActiveDirEmptyConfigFieldList(ActiveDirectoryConfigurationObj adConnectionObject) {
        List<String> emptyActiveDirConnectionFields = new ArrayList<>();
        if (isNullorEmpty(adConnectionObject.activeDirectoryHostUrl)) {
            emptyActiveDirConnectionFields.add("Host Url");
        }
        if (isNullorEmpty(adConnectionObject.activeDirectoryUserContext)) {
            emptyActiveDirConnectionFields.add("User Context");
        }
        if (isNullorEmpty(adConnectionObject.activeDirectoryUserDn)) {
            emptyActiveDirConnectionFields.add("User Dn");
        }
        if (isNullorEmpty(adConnectionObject.activeDirectoryUserPassword)) {
            emptyActiveDirConnectionFields.add("User Password");
        }

        return emptyActiveDirConnectionFields.size() > 0 ? emptyActiveDirConnectionFields.stream().collect(Collectors.joining(",")) : "";
    }

    private LdapTemplate createActiveDirectoryContext(ActiveDirectoryConfigurationObj configuration, InterfaceAgentLogDTO logDTO) throws Exception {
        LdapTemplate activeDirectoryContext = null;
        try {
            activeDirectoryContext = interfaceService.createActiveDirectoryContext(configuration);
        } catch (Throwable th) {
            agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.EXCEPTION,
                    th.toString());
        }
        return activeDirectoryContext;
    }


    public Map<String, String> getActiveDirToStgTableMap(List<ActiveDirectoryAndDatabaseFieldMap> userInterfaceMapping) {
        Map<String, String> activeDirToStgTableMap = new HashMap<>();
        for (ActiveDirectoryAndDatabaseFieldMap activeDirectoryAndDbMap : userInterfaceMapping) {
            activeDirToStgTableMap.put(activeDirectoryAndDbMap.databaseField, activeDirectoryAndDbMap.activeDirectoryField);
        }
        return activeDirToStgTableMap;
    }

    public List<Attributes> getUserFromActiveDirectory(LdapTemplate activeDirectoryContext, Date lastRanDate) throws Exception {
        String lastRanDateZuluStr = convertDateIntoZuluDateFormat(lastRanDate);
        return activeDirectoryContext.search(
                query()
                        .base("cn=users")
                        .where("objectclass").is("person").and("givenName").isPresent()
                        .and("whenChanged").gte(lastRanDateZuluStr)
                        .and("whenChanged").not().is(lastRanDateZuluStr)
                ,
                (AttributesMapper<Attributes>) attrs -> attrs);
    }

    public String convertDateIntoZuluDateFormat(Date lastRanDate) throws Exception {
        SimpleDateFormat dateFormat = new SimpleDateFormat("yyyyMMddHHmmss");
        Date lastRanDateZulu = dateFormat.parse(dateFormat.format(lastRanDate));
        String lastRanDateZuluStr = dateFormat.format(lastRanDateZulu);
        lastRanDateZuluStr = lastRanDateZuluStr + ".0Z";

        return lastRanDateZuluStr;
    }

    List<StgPersonnel> mapActiveDirectoryWithStgPersonnel(List<Attributes> userInfoFromActiveDirectory, AgentInfoDTO agentInfo, Map<String, String> activeDirToStgTableMap,
                                                          Map<String, String> securityGrpNameAndDnMap, Date hostLastImportDate, Map<String, StgPersonnelBum> relationalBumRec,
                                                          Map<String, String> personnelRecToProcess) throws Exception {
        List<StgPersonnel> stgPersonnelList = new ArrayList<>();
        for (Attributes userInfo : userInfoFromActiveDirectory) {
            StgPersonnel stgPersonnel = populateStgPersonnelFromActiveDir(userInfo, activeDirToStgTableMap, agentInfo, securityGrpNameAndDnMap);
            StgPersonnelBum stgPersonnelBum = populateStgPersonnelBumFromActiveDir(userInfo, activeDirToStgTableMap, agentInfo);
            stgPersonnelBum.setLoginid(stgPersonnel.getLoginid());
            stgPersonnel.setHostLastImportDate(hostLastImportDate);
            relationalBumRec.put(stgPersonnel.getLoginid(), stgPersonnelBum);
            personnelRecToProcess.put(stgPersonnel.getDistinguishedName(), stgPersonnel.getLoginid());
            stgPersonnelList.add(stgPersonnel);
        }

        stgPersonnelList.sort(Comparator.comparing(stgPersonnel -> stgPersonnel.getHostLastModifiedDate(), Comparator.nullsFirst(Comparator.naturalOrder())));
        return stgPersonnelList;
    }

    public Date populateStgPersonnel(LdapTemplate activeDirectoryContext, Map<String, String> activeDirToStgTableMap, AgentInfoDTO agentInfo,
                                     Date hostLastImportDate, InterfaceAgentLogDTO logDTO, Date lastRanDate) throws Exception {
        List<Attributes> userInfoFromActiveDirectory = getUserFromActiveDirectory(activeDirectoryContext, lastRanDate);

        Map<String, String> securityGrpNameAndDnMap = getSecurityGrpNameAndDnMap(activeDirectoryContext);
        Date currentDate = null;
        Map<String, StgPersonnelBum> relationalBumRec = new HashMap<>();
        Map<String, String> availableLoginIdInfo = new HashMap<>();
        List<StgPersonnel> remainingPersonnelListMissingMngr = new ArrayList<>();

        //Reading User info from active directory and assigning Loginid information.
        List<StgPersonnel> stgPersonnelList = mapActiveDirectoryWithStgPersonnel(userInfoFromActiveDirectory, agentInfo, activeDirToStgTableMap,
                securityGrpNameAndDnMap, hostLastImportDate, relationalBumRec, availableLoginIdInfo);
        List<String> missingManagerDnList = new ArrayList<>();

        for (StgPersonnel stgPersonnel : stgPersonnelList) {
            // Check if manger info is available or not. If not available then adding to a list for later update.
            // If available then updating Bum data With proper loginId info.
            if(!checkMngrInfoExistenceAndPopulateIfExist(stgPersonnel, relationalBumRec, availableLoginIdInfo)) {
                remainingPersonnelListMissingMngr.add(stgPersonnel);
                missingManagerDnList.add(relationalBumRec.get(stgPersonnel.getLoginid()).getAcSupervisor());
            }
        }

        //Now populate All Remaining Personnel Bum record's Supervisor info taking from active directory and Database.
        populateRemainingPersonnelRecord(remainingPersonnelListMissingMngr, missingManagerDnList, relationalBumRec,
                activeDirectoryContext, activeDirToStgTableMap.get("LOGINID"));

        //Now Populating all Stg Personnel Info into Database.
        for(StgPersonnel stgPersonnel: stgPersonnelList) {
            StgPersonnelBum stgPersonnelBum = relationalBumRec.get(stgPersonnel.getLoginid());
            stgPersonnelBum.setHostLastImportDate(hostLastImportDate);
            saveStgPersonnel(stgPersonnel, logDTO, stgPersonnelBum);
            Date hostRecordDate = stgPersonnel.getHostLastModifiedDate();
            if(hostRecordDate!=null) {
                currentDate = hostRecordDate;
            }
        }

        return currentDate;
    }

    private void populateRemainingPersonnelRecord( List<StgPersonnel> remainingPersonnelListMissingMngr, List<String> missingManagerDnList,
                                                   Map<String, StgPersonnelBum> relationalBumRec, LdapTemplate activeDirectoryContext, String loginIdAdMap) throws Exception {
        if(isNull(remainingPersonnelListMissingMngr) || remainingPersonnelListMissingMngr.size() == 0) {
            return;
        }
        Map<String, String> missingManagerDnLoginIdAliasPair = new HashMap<>();
        List<String> searchableLoginIdAliasList = new ArrayList<>();
        //Making a Map on Dn as Key and LoginidAlias as value.
        populateMissingBumLoginIdAliasInfoFromActiveDirectory(missingManagerDnList, activeDirectoryContext, missingManagerDnLoginIdAliasPair, loginIdAdMap);
        //Replacing Bum records supervisor info with Loginid Alias and prepare a list of Strings which will contain loginidalias
        replaceDnWithLoginIdAlias(remainingPersonnelListMissingMngr, relationalBumRec, missingManagerDnLoginIdAliasPair, searchableLoginIdAliasList);
        Map<String, String> missingManagerLoginIdAliasAndLoginIdPair = new HashMap<>();
        //Query and make a Map where loginidAlias as Key and loginid as value. Reading data from Database.
        populateLoginIdAliasAndLoginIdMap(searchableLoginIdAliasList, missingManagerLoginIdAliasAndLoginIdPair);
        //Updating all bum records' supervisor with proper loginid.
        replaceLoginIdAliasWithLoginId(remainingPersonnelListMissingMngr, relationalBumRec, missingManagerLoginIdAliasAndLoginIdPair);
        return;
    }

    private void populateLoginIdAliasAndLoginIdMap(List<String> searchableLoginIdAliasList, Map<String, String> missingManagerLoginIdAliasAndLoginIdPair) {
        if(isNull(searchableLoginIdAliasList) || searchableLoginIdAliasList.size() == 0 ) {
            return;
        }
        List<Object[]> loginIdAndAliasPairFromDb = acIdsDAO.getLoginIdAliasAndLoginIdList(searchableLoginIdAliasList);
        if(!isNull(loginIdAndAliasPairFromDb) && loginIdAndAliasPairFromDb.size() > 0) {

            for(Object[] loginIdAndAliasPair: loginIdAndAliasPairFromDb) {
                String loginId = (String) loginIdAndAliasPair[0];
                String loginIdAlias = (String) loginIdAndAliasPair[1];
                if(!isNullorEmpty(loginIdAlias) && !missingManagerLoginIdAliasAndLoginIdPair.containsKey(loginIdAlias)) {
                    missingManagerLoginIdAliasAndLoginIdPair.put(loginIdAlias, loginId);
                }
            }
        }
    }

    private void replaceDnWithLoginIdAlias( List<StgPersonnel> remainingStgPersonnelList, Map<String, StgPersonnelBum> relationalBumRec,
                                            Map<String, String> missingManagerDnLoginIdAliasPair, List<String> searchableLoginIdAliasList) {
        for(StgPersonnel stgPersonnel : remainingStgPersonnelList) {
            StgPersonnelBum stgPersonnelBum = relationalBumRec.get(stgPersonnel.getLoginid());
            populateTmAndAcSupervisorLoginId(stgPersonnelBum, missingManagerDnLoginIdAliasPair);
            if(!isNull(stgPersonnelBum) && !isNullorEmpty(stgPersonnelBum.getAcSupervisor())) {
                searchableLoginIdAliasList.add(stgPersonnelBum.getAcSupervisor());
            }
        }
    }

    private void replaceLoginIdAliasWithLoginId( List<StgPersonnel> remainingStgPersonnelList, Map<String, StgPersonnelBum> relationalBumRec,
                                            Map<String, String> missingManagerDnLoginIdAliasPair) {
        for(StgPersonnel stgPersonnel : remainingStgPersonnelList) {
            StgPersonnelBum stgPersonnelBum = relationalBumRec.get(stgPersonnel.getLoginid());
            populateTmAndAcSupervisorLoginId(stgPersonnelBum, missingManagerDnLoginIdAliasPair);
        }
    }

    private void populateMissingBumLoginIdAliasInfoFromActiveDirectory(List<String> missingManagerDnList, LdapTemplate activeDirectoryContext,
                                                                            Map<String, String> missingManagerDnLoginIdAliasPair, String loginIdAdMap) throws Exception {
        if(isNull(missingManagerDnList) || missingManagerDnList.size() == 0 ) {
            return;
        }
        String filterForGettingAllManagerLogin  = "(&(objectCategory=person)(objectclass=user)(|(distinguishedName="
                                                            + String.join(")(distinguishedName=", missingManagerDnList) + ")))";
        List<Attributes> dnAndLoginIdAliasList = activeDirectoryContext.search(
                query()
                        .base("")
                        .attributes("distinguishedName", loginIdAdMap)
                        .searchScope(SearchScope.SUBTREE).filter(filterForGettingAllManagerLogin) ,
                        (AttributesMapper<Attributes>) attrs -> attrs);

        for (Attributes dnAndLoginIdAlias : dnAndLoginIdAliasList) {
            if (dnAndLoginIdAlias.get(loginIdAdMap) != null && dnAndLoginIdAlias.get("distinguishedName") != null
                    && dnAndLoginIdAlias.get(loginIdAdMap).get() != null && dnAndLoginIdAlias.get("distinguishedName").get() != null) {
                missingManagerDnLoginIdAliasPair.put((String) dnAndLoginIdAlias.get("distinguishedName").get(), (String) dnAndLoginIdAlias.get(loginIdAdMap).get());
            }
        }
    }

    private boolean checkMngrInfoExistenceAndPopulateIfExist(StgPersonnel stgPersonnel, Map<String, StgPersonnelBum> relationalBumRec,
                                                                   Map<String, String> availableLoginIdInfo) {
        StgPersonnelBum stgPersonnelBum = relationalBumRec.containsKey(stgPersonnel.getLoginid()) ? relationalBumRec.get(stgPersonnel.getLoginid()) : null;
        if(isManagerInfoMissing(stgPersonnelBum, stgPersonnel, availableLoginIdInfo)) {
            return false;
        }
        populateTmAndAcSupervisorLoginId(stgPersonnelBum, availableLoginIdInfo);
        return  true;
    }

    private void saveStgPersonnel(StgPersonnel stgPersonnel, InterfaceAgentLogDTO logDTO, StgPersonnelBum stgPersonnelBum) throws  Exception {
        agentLog.addNextAgentLog(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DETAIL, "Personnel : " + stgPersonnel.getPersonnelId()
                + " Login Id : " + stgPersonnel.getLoginidAlias());
        stgPersonnelDAO.saveOrUpdatePersonnel(stgPersonnel, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        if(!isNull(stgPersonnelBum)) {
            stgPersonnelBumDAO.saveOrUpdatePersonnelBum(stgPersonnelBum, true, logDTO.getLogId(), logDTO.getAgentInfo(), logDTO.getLogs());
        }
    }

    private void populateTmAndAcSupervisorLoginId(StgPersonnelBum stgPersonnelBum, Map<String, String> availableLoginIdInfo) {
        if(isNull(stgPersonnelBum)) {
            return;
        }
        stgPersonnelBum.setTmSupervisor(getLoginIdForManager(availableLoginIdInfo, stgPersonnelBum.getTmSupervisor()));
        stgPersonnelBum.setAcSupervisor(getLoginIdForManager(availableLoginIdInfo, stgPersonnelBum.getAcSupervisor()));
    }

    private String getLoginIdForManager( Map<String, String> personnelRecToProcess, String distinguishedName ) {
        return personnelRecToProcess.get(distinguishedName);
    }

    private boolean isManagerInfoMissing(StgPersonnelBum stgPersonnelBum, StgPersonnel stgPersonnel, Map<String, String> personnelRecToProcess) {
        return !isNull(stgPersonnelBum) && !isNullorEmpty(stgPersonnelBum.getAcSupervisor())
                && !stgPersonnel.getDistinguishedName().equals(stgPersonnelBum.getAcSupervisor())
                        && isNull(personnelRecToProcess.get(stgPersonnelBum.getAcSupervisor()));
    }

    private String getValueFromActiveDirectoryAttribute(Attributes userInfo, String activeDirKeyword) throws Exception {
        if (activeDirKeyword == null || userInfo.get(activeDirKeyword) == null) {
            return null;
        }
        return (String) userInfo.get(activeDirKeyword).get();

    }

    private Date stringToDateForGmtFormat(String date) throws Exception {
        return date != null ?
                new SimpleDateFormat("yyyyMMddHHmmss").parse(date) : null;
    }

    StgPersonnelBum populateStgPersonnelBumFromActiveDir(Attributes userInfo, Map<String, String> activeDirToStgTableMap, AgentInfoDTO agentInfo) throws Exception {
        StgPersonnelBum personnelBum = new StgPersonnelBum();
        personnelBum.setPersonnelId(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("PERSONNEL_ID")));
        personnelBum.setTmSupervisor(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("TM_SUPERVISOR")));
        personnelBum.setDeptNum(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("DEPT_NUM")));
        personnelBum.setWorkShift(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("WORK_SHIFT")));
        personnelBum.setLocationCode(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("LOCATION_CODE")));
        personnelBum.setAcSupervisor(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("AC_SUPERVISOR")));
        personnelBum.setPersonnelTitle(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("PERSONNEL_TITLE")));
        populateDefaultValuesForPersonnelBum(personnelBum, agentInfo);
        return personnelBum;
    }

    private String populateLoginIdForPersonnel(String loginIdAlias) {
        String loginId = acIdsDAO.getExistingLoginIdRelatedToAlias(loginIdAlias);
        if(isNullorEmpty(loginId)) {
            loginId = stgPersonnelDAO.generateLoginId(7);
        }
        return loginId;
    }

    StgPersonnel populateStgPersonnelFromActiveDir(Attributes userInfo, Map<String, String> activeDirToStgTableMap, AgentInfoDTO agentInfo, Map<String, String> securityGrpNameAndDnMap) throws Exception {
        StgPersonnel personnel = new StgPersonnel();
        personnel.setPersonnelId(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("PERSONNEL_ID")));
        personnel.setLoginidAlias(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("LOGINID")));
        personnel.setLoginid(populateLoginIdForPersonnel(personnel.getLoginidAlias()));
        personnel.setFirstname(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("FIRSTNAME")));
        personnel.setMiddleInitial(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("MIDDLE_INITIAL")));
        personnel.setLastname(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("LASTNAME")));
        populatePhoneNumberAndExtension(personnel, userInfo, activeDirToStgTableMap);
        personnel.setEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("EMAIL")));
        personnel.setPersonnelType(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("PERSONNEL_TYPE")));
        personnel.setPersonnelClass(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("PERSONNEL_CLASS")));
        personnel.setDateHired(stringToDateForGmtFormat(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("DATE_HIRED"))));
        personnel.setDateAssessed(stringToDateForGmtFormat(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("DATE_ASSIGNED"))));
        personnel.setInspStampId(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("INSP_STAMP_ID")));
        personnel.setWorkCenter(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("WORK_CENTER")));
        personnel.setPartBuyer(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("PART_BUYER")));
        personnel.setPartPlanner(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("PART_PLANNER")));
        personnel.setHostLastModifiedDate(stringToDateForGmtFormat(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("HOST_LAST_MODIFIED_DATE"))));
        personnel.setDateAssessed(stringToDateForGmtFormat(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("DATE_ASSESSED"))));
        personnel.setNextAssessmentDate(stringToDateForGmtFormat(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("NEXT_ASSESSMENT_DATE"))));
        personnel.setReceiveFmeEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_FME_EMAIL")));
        personnel.setTmAcRecord(populateDefaultTmAcRecord(activeDirToStgTableMap.get("PERSONNEL_ID"), activeDirToStgTableMap.get("LOGINID")));
        personnel.setValidDl(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("VALID_DL")));
        personnel.setDevPlanCreated(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("DEV_PLAN_CREATED")));
        personnel.setShowStatus(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("SHOW_STATUS")));
        personnel.setReceiveAmEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_AM_EMAIL")));
        personnel.setReceiveCaEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_CA_EMAIL")));
        personnel.setReceiveChEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_CH_EMAIL")));
        personnel.setReceiveDmEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_DM_EMAIL")));
        personnel.setReceiveNcEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_NC_EMAIL")));
        personnel.setReceiveTmEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_TM_EMAIL")));
        personnel.setReceiveSprEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_SPR_EMAIL")));
        personnel.setReceiveRiEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_RI_EMAIL")));
        personnel.setReceiveGtEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_GT_EMAIL")));
        String approvalGrp = getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("APPROVAL_GROUP"));
        personnel.setApprovalGroup(isNullorEmpty(approvalGrp) ? "" : approvalGrp.toUpperCase());
        personnel.setReceiveFmeEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_FME_EMAIL")));
        personnel.setReceiveRskEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_RSK_EMAIL")));
        personnel.setReceiveCmEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_CM_EMAIL")));
        personnel.setReceiveApqEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_APQ_EMAIL")));
        personnel.setReceiveSfeEmail(getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("RECEIVE_SFE_EMAIL")));
        personnel.setDistinguishedName(getValueFromActiveDirectoryAttribute(userInfo, "distinguishedName"));
        populateDefaultValuesForPersonnel(personnel, agentInfo);
        populateSecurityGroup(userInfo, personnel, securityGrpNameAndDnMap);
        return personnel;
    }

    void populatePhoneNumberAndExtension(StgPersonnel personnel, Attributes userInfo, Map<String, String> activeDirToStgTableMap) throws Exception {
        String phoneNumberWithExtension = getValueFromActiveDirectoryAttribute(userInfo, activeDirToStgTableMap.get("PHONE"));
        if(isNullorEmpty(phoneNumberWithExtension)) {
            return;
        }
        StringTokenizer tokenizedPhoneAndExt = new StringTokenizer(phoneNumberWithExtension,"xX,;");
        while(tokenizedPhoneAndExt.hasMoreTokens()){
            if(isNullorEmpty(personnel.getPhone())) {
                personnel.setPhone(tokenizedPhoneAndExt.nextToken().trim());
            } else {
                personnel.setPhoneExtension(tokenizedPhoneAndExt.nextToken().trim());
            }
        }
    }

    private String populateDefaultTmAcRecord(String mappingForPersonnel, String mappingForLoginId) {
        if(!isNullorEmpty(mappingForPersonnel) && !isNullorEmpty(mappingForLoginId)) {
            return "B";
        }
        return isNullorEmpty(mappingForLoginId) ? "T" : "A";
    }


    private void populateDefaultValuesForPersonnelBum(StgPersonnelBum stgPersonnelBum, AgentInfoDTO agentInfo) throws Exception {
        stgPersonnelBum.setTmAllowBuAccess("F");
        stgPersonnelBum.setAcAllowBuAccess("F");
        stgPersonnelBum.setInstructor("F");
        stgPersonnelBum.setShowPartCost("F");
        stgPersonnelBum.setProjectAccess("F");
        stgPersonnelBum.setPrintPartCost("F");
        stgPersonnelBum.setAcTrace("F");
        stgPersonnelBum.setAmTrace("F");
        stgPersonnelBum.setCaTrace("F");
        stgPersonnelBum.setChTrace("F");
        stgPersonnelBum.setDmTrace("F");
        stgPersonnelBum.setGtTrace("F");
        stgPersonnelBum.setIpTrace("F");
        stgPersonnelBum.setNcTrace("F");
        stgPersonnelBum.setPsTrace("F");
        stgPersonnelBum.setRiTrace("F");
        stgPersonnelBum.setSnTrace("F");
        stgPersonnelBum.setSpcTrace("F");
        stgPersonnelBum.setSrTrace("F");
        stgPersonnelBum.setTmTrace("F");
        stgPersonnelBum.setSprTrace("F");
        stgPersonnelBum.setSfeTrace("F");
        stgPersonnelBum.generateDefaultValues(agentInfo);
    }

    private void populateSecurityGroup(Attributes userInfo, StgPersonnel personnel, Map<String, String> securityGrpNameAndDnMap) throws Exception {
        List<String> groupNamesForTheUser = getUserSecurityGrpDn(userInfo);
        personnel.setSecurityGroups(getSecurityGrpName(groupNamesForTheUser, securityGrpNameAndDnMap));
    }

    private void populateDefaultValuesForPersonnel(StgPersonnel stgPersonnel, AgentInfoDTO agentInfo) {
        if (isNullorEmpty(stgPersonnel.getTmAcRecord())) {
            stgPersonnel.setTmAcRecord("B");
        }
        if (isNullorEmpty(stgPersonnel.getValidDl())) {
            stgPersonnel.setValidDl("F");
        }
        if (isNullorEmpty(stgPersonnel.getDevPlanCreated())) {
            stgPersonnel.setDevPlanCreated("F");
        }
        if (isNullorEmpty(stgPersonnel.getShowStatus())) {
            stgPersonnel.setShowStatus("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveAmEmail())) {
            stgPersonnel.setReceiveAmEmail("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveCaEmail())) {
            stgPersonnel.setReceiveCaEmail("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveChEmail())) {
            stgPersonnel.setReceiveChEmail("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveDmEmail())) {
            stgPersonnel.setReceiveDmEmail("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveNcEmail())) {
            stgPersonnel.setReceiveNcEmail("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveTmEmail())) {
            stgPersonnel.setReceiveTmEmail("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveSprEmail())) {
            stgPersonnel.setReceiveSprEmail("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveRiEmail())) {
            stgPersonnel.setReceiveRiEmail("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveGtEmail())) {
            stgPersonnel.setReceiveGtEmail("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveFmeEmail())) {
            stgPersonnel.setReceiveFmeEmail("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveRskEmail())) {
            stgPersonnel.setReceiveRskEmail("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveCmEmail())) {
            stgPersonnel.setReceiveCmEmail("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveApqEmail())) {
            stgPersonnel.setReceiveApqEmail("F");
        }
        if (isNullorEmpty(stgPersonnel.getReceiveSfeEmail())) {
            stgPersonnel.setReceiveSfeEmail("F");
        }

        stgPersonnel.setDfltBusinessUnit(agentInfo.getBusinessUnit());
        stgPersonnel.generateDefaultValues(agentInfo);
    }

    private List<String> getUserSecurityGrpDn(Attributes userInfo) throws Exception {
        List<String> groups = new ArrayList<>();
        NamingEnumeration<? extends Attribute> all = userInfo.getAll();
        while (all.hasMoreElements()) {
            Attribute attr = all.next();
            for (int iterator = 0; iterator < attr.size(); iterator++) {
                if (attr.getID().equals("memberOf")) {
                    groups.add(attr.get(iterator).toString());
                }
            }
        }
        return groups;
    }

    public Map<String, String> getSecurityGrpNameAndDnMap(LdapTemplate activeDirectoryContext) throws Exception {
        Map<String, String> securityGrpNameAndDnMap = new HashMap<>();
        List<Attributes> groupNameAndDnList = activeDirectoryContext.search(
                query()
                        .attributes("displayName", "distinguishedName")
                        .where("objectclass").is("group")
                        .and("distinguishedName").isPresent(),
                (AttributesMapper<Attributes>) attrs -> attrs);

        for (Attributes groupNameAndDn : groupNameAndDnList) {
            if (groupNameAndDn.get("displayName") != null && groupNameAndDn.get("distinguishedName") != null
                    && groupNameAndDn.get("displayName").get() != null && groupNameAndDn.get("distinguishedName").get() != null) {
                securityGrpNameAndDnMap.put((String) groupNameAndDn.get("distinguishedName").get(), (String) groupNameAndDn.get("displayName").get());
            }
        }

        return securityGrpNameAndDnMap;
    }

    public String getSecurityGrpName(List<String> groups, Map<String, String> securityGrpNameAndDnMap) throws Exception {
        StringBuilder securityGrpName = new StringBuilder();
        boolean appendSeparator = false;
        for (String group : groups) {
            if (securityGrpNameAndDnMap.get(group) != null && (!isNullorEmpty(securityGrpNameAndDnMap.get(group)))) {
                securityGrpName.append(appendSeparator ? separatorOfSecurityGroup + securityGrpNameAndDnMap.get(group).toUpperCase() : securityGrpNameAndDnMap.get(group).toUpperCase());
                appendSeparator = true;
            }
        }
        return securityGrpName.toString();
    }
}
