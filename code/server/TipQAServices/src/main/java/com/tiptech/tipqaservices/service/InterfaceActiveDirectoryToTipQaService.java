// LINT_TAG E7D77034885AC36493FC689786D4A41E799EA47D56C860DB99DBB55F4C88BAE2
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.GHostTableDates;
import com.tiptech.tipqadatamodel.domain.HostToQAOptions;
import com.tiptech.tipqadatamodel.domain.StgPersonnel;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.dto.InterfaceAgentLogDTO;
import com.tiptech.tipqadatamodel.util.AgentLog;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.ldap.NamingException;
import org.springframework.ldap.core.AttributesMapper;
import org.springframework.ldap.core.LdapTemplate;
import org.springframework.stereotype.Repository;

import javax.naming.NamingEnumeration;
import javax.naming.directory.Attribute;
import javax.naming.directory.Attributes;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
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

    private static final String separatorOfSecurityGroup = ",";

    Boolean integrateActiveDirectoryIntoPersonnelAgent(AgentInfoDTO agentInfo, long logId) throws Exception {
        Boolean response = false;
        InterfaceAgentLogDTO logDTO = new InterfaceAgentLogDTO(agentInfo, logId);
        try {

            HostToQAOptions hostToQAOptions = agentInfo.getInterfaceOptions().hostToQAOptions;
            agentLog.pushAgentLogDetail(logId, agentInfo, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Started Integrating Active Directory into Personnel Agent");
            GHostTableDates hostDateObj = interfaceDAO.getAgentHostTableDate(agentInfo.getBusinessUnit(), "PERSONNEL");
            Date lastRan = hostDateObj.getDateModified();
            Date currentDate = null;
            Date hostLastImportDate = dateUtils.getCurrentDBDate();
            LdapTemplate activeDirectoryContext = interfaceService.createActiveDirectoryContext(hostToQAOptions.activeDirectoryConfigurationObj);
            try {
                populateStgPersonnel(activeDirectoryContext, agentInfo, logId, hostLastImportDate);
            }  finally {
                interfaceDAO.setAgentHostTableDate(hostDateObj, currentDate, lastRan);
            }
        } catch (Exception ex) {
            logExceptionForAgent(ex, "InterfaceActiveDirectoryToTipQaService.integrateActiveDirectoryIntoPersonnelAgent", logDTO);
        } finally {
            agentLog.pushAgentLog(logDTO.getLogs(), true);
            agentLog.pushAgentLogDetail(logDTO, EnumTypes.BACKGROUND_AGENT_LOG_LEVEL.DEBUG, "Completed Integration of Active Directory into Personnel Agent");
        }
        return response;
    }

    public List<Attributes> getUserFromActiveDirectory(LdapTemplate activeDirectoryContext) {
        return activeDirectoryContext.search(
                query()
                        .where("objectclass").is("person").and("givenName").isPresent()
                ,
                new AttributesMapper<Attributes>() {
                    public Attributes mapFromAttributes(Attributes attrs)
                            throws NamingException {
                        return attrs;
                    }
                });
    }

    public void populateStgPersonnel(LdapTemplate activeDirectoryContext, AgentInfoDTO agentInfo, long logId, Date hostLastImportDate) throws Exception {
        List<Attributes> userInfoFromActiveDirectory = getUserFromActiveDirectory(activeDirectoryContext);
        List<StgPersonnel> tempList = new ArrayList<>();
        for(Attributes userInfo : userInfoFromActiveDirectory) {
            StgPersonnel stgPersonnel = populateStgPersonnelFromActiveDir(userInfo, activeDirectoryContext, agentInfo);
            stgPersonnel.setHostLastImportDate(hostLastImportDate);
            tempList.add(stgPersonnel);
        }
        //int x = 10; // debug
    }

    StgPersonnel populateStgPersonnelFromActiveDir(Attributes userInfo, LdapTemplate activeDirectoryContext, AgentInfoDTO agentInfo) throws Exception {
        StgPersonnel personnel = new StgPersonnel();
        personnel.setPersonnelId("");
        personnel.setWorkCenter("");
        personnel.setFirstname((String)userInfo.get("cn").get()); /// TODO Add using Map
        personnel.setMiddleInitial("");
        personnel.setLastname((String)userInfo.get("sn").get());
        personnel.setPhone((String)userInfo.get("homephone").get()); //homephone
        personnel.setPhoneExtension("");
        personnel.setEmail((String)userInfo.get("mail").get());
        personnel.setLoginidAlias("");
        personnel.setTmAcRecord("");
        //personnel.setHostLastModifiedDate("");
        personnel.setValidDl("F");
        personnel.setDevPlanCreated("F");
        personnel.setShowStatus("F");
        personnel.setReceiveAmEmail("F");
        personnel.setReceiveCaEmail("F");
        personnel.setReceiveChEmail("F");
        personnel.setReceiveDmEmail("F");
        personnel.setReceiveNcEmail("F");
        personnel.setReceiveTmEmail("F");
        personnel.setReceiveSprEmail("F");
        personnel.setReceiveRiEmail("F");
        personnel.setReceiveGtEmail("F");
        populateDefaultValuesForPersonnel(personnel, agentInfo);
        populateSecurityGroup(userInfo, activeDirectoryContext, personnel);
        return personnel;
    }


    private void populateSecurityGroup(Attributes userInfo, LdapTemplate activeDirectoryContext, StgPersonnel personnel) throws Exception {
        List<String> groupNamesForTheUser = getUserSecurityGrpDn(userInfo);
        personnel.setSecurityGroups(getSecurityGrpName(groupNamesForTheUser, activeDirectoryContext));
    }

    private void populateDefaultValuesForPersonnel(StgPersonnel stgPersonnel, AgentInfoDTO agentInfo) throws Exception {
        if(isNullorEmpty(stgPersonnel.getValidDl())) {
            stgPersonnel.setValidDl("F");
        }
        if(isNullorEmpty(stgPersonnel.getDevPlanCreated())) {
            stgPersonnel.setDevPlanCreated("F");
        }
        if(isNullorEmpty(stgPersonnel.getShowStatus())) {
            stgPersonnel.setShowStatus("F");
        }
        if(isNullorEmpty(stgPersonnel.getReceiveAmEmail())) {
            stgPersonnel.setReceiveAmEmail("F");
        }
        if(isNullorEmpty(stgPersonnel.getReceiveCaEmail())) {
            stgPersonnel.setReceiveCaEmail("F");
        }
        if(isNullorEmpty(stgPersonnel.getReceiveChEmail())) {
            stgPersonnel.setReceiveChEmail("F");
        }
        if(isNullorEmpty(stgPersonnel.getReceiveDmEmail())) {
            stgPersonnel.setReceiveDmEmail("F");
        }
        if(isNullorEmpty(stgPersonnel.getReceiveNcEmail())) {
            stgPersonnel.setReceiveNcEmail("F");
        }
        if(isNullorEmpty(stgPersonnel.getReceiveTmEmail())) {
            stgPersonnel.setReceiveTmEmail("F");
        }
        if(isNullorEmpty(stgPersonnel.getReceiveSprEmail())) {
            stgPersonnel.setReceiveSprEmail("F");
        }
        if(isNullorEmpty(stgPersonnel.getReceiveRiEmail())) {
            stgPersonnel.setReceiveRiEmail("F");
        }
        if(isNullorEmpty(stgPersonnel.getReceiveGtEmail())) {
            stgPersonnel.setReceiveGtEmail("F");
        }
        stgPersonnel.setDfltBusinessUnit(agentInfo.getBusinessUnit());
        stgPersonnel.generateDefaultValues(agentInfo);
    }

    private List<String> getUserSecurityGrpDn(Attributes userInfo) throws Exception{
        List<String> groups = new ArrayList<>();
        NamingEnumeration<? extends Attribute> all = userInfo.getAll();
        while(all.hasMoreElements()) {
            Attribute attr = all.next();
            for(int i=0; i<attr.size();i++) {
                if(attr.getID().equals("memberOf")) {
                    groups.add(attr.get(i).toString());
                }
            }
        }
        return groups;

    }

    public String getSecurityGrpName(List<String> groups, LdapTemplate activeDirectoryContext) throws Exception{
        StringBuilder securityGrpName =  new StringBuilder();
        for(String group: groups) {
            List<Attributes> g = activeDirectoryContext.search(
                    query()
                            .where("objectclass").is("group")
                            .and("distinguishedName").is(group),
                    new AttributesMapper<Attributes>() {
                        public Attributes mapFromAttributes(Attributes attrs)
                                throws NamingException {
                            return attrs;
                        }
                    });
            boolean appendSeparator = false;
            for(Attributes a: g) {
                securityGrpName.append(appendSeparator ? separatorOfSecurityGroup : "" + (String) a.get("displayName").get());
                appendSeparator = true;
            }
        }
        return securityGrpName.toString();
    }
}
