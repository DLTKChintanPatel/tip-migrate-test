/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.TipQALicenseInfo;
import com.tiptech.tipqadatamodel.domain.GSetup;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.PropertyNamingStrategy;
import com.fasterxml.jackson.databind.cfg.MapperConfig;
import com.fasterxml.jackson.databind.introspect.AnnotatedMethod;
import com.tiptech.tipqadatamodel.domain.GAudit;
import com.tiptech.tipqadatamodel.domain.GAuditHourlyCnt;
import java.io.File;
import java.math.BigDecimal;
import java.net.InetAddress;
import org.hibernate.Criteria;
import org.hibernate.Query;
import org.hibernate.criterion.Restrictions;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import com.chilkatsoft.CkCrypt2;
import com.tiptech.tipqadatamodel.util.ConnectionStats;


/**
 *
 * @author mob
 */

@Repository(value = "LicenseDAO")
@Transactional
public class LicenseDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(LicenseDAO.class);
    
    @Autowired
    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private GSetupDAO gSetupDAO;

    private static void loadDependentLibs(String absoluteContextPath) {
        boolean isOSUnixBased = true;
        try {
            absoluteContextPath = (absoluteContextPath == null ? "":absoluteContextPath);
            String osName = System.getProperty("os.name");
            if(osName != null) {
                osName = osName.toLowerCase();
                if(osName.contains("win")) {
                    isOSUnixBased = false;
                }
            }
            StringBuffer libPathBuff = new StringBuffer(50)
                    .append(absoluteContextPath)
//                    .append(".").append(File.separator).append("WEB-INF").append(File.separator);
                    .append(File.separator).append("WEB-INF").append(File.separator);
            if(!isOSUnixBased) {
                libPathBuff.append("dll").append(File.separator).append("chilkat.dll");
            } else {
                libPathBuff.append("so").append(File.separator).append("libchilkat.so");
            }
            logger.debug("3P runtime lib path is : "+libPathBuff);
            System.load(libPathBuff.toString());
        } catch (UnsatisfiedLinkError e) {
            System.err.println("Native code library failed to load.\n" + e);
            System.exit(1);
        }
  
    }
    public TipQALicenseInfo getLicense(String businessUnit, String qaVersion, String absoluteContextPath) throws Exception {
        String licenseInString = "";
        TipQALicenseInfo licenseInfo;
        GSetup gSetup = gSetupDAO.getGSetup();
        if (gSetup.getSerialNum() != null) {  //For Global license
            licenseInString = gSetup.getSerialNum();
//            System.out.println("Company Id = " + gSetup.getCompanyId() + "; Version = " + gSetup.getDbUpdateRev() + "; DB Type = " + gSetup.getDbType());
        }
        else {  //For Business Unit Level license, which is not setup currently, but will be when we're ready
            GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
            //if (gBusinessUnit.getSerialNum() != null) {
            //    licenseInString = gBusinessUnit.getSerialNum();
            //}
        }


        //For 7.7.x
        if (qaVersion.compareTo(TipQALicenseInfo.TIPQA_VERSION_78) < 0) {
            licenseInfo = new TipQALicenseInfo(licenseInString,
                    qaVersion,
                    gSetup.getCompanyId(),
                    gSetup.getCompanyName(),
                    gSetup.getLocation(),
                    gSetup.getNumUsers());
        }
        else {  //For 7.8.x and up
            /** @TODO This is just for testing in 7.8x only, once we figure out encryption, will remove this. */
            //licenseInString = "{\"TQALicense\":{\"Version\":\"7.8.0\",\"Expiration\":\"2017-10-12T00:00:00.000Z\",\"InstanceID\":\"TIP_TEST\",\"SiteName\":\"Licensed for Test\",\"Location\":\"Waukesha, WI\",\"ModSeats\":50,\"PSSeats\":10,\"SFESeats\":10,\"IsNamedUser\":false,\"ModuleSet\":67108799,\"AC\":false,\"AM\":true,\"CA\":true,\"CH\":true,\"DM\":true,\"GT\":true,\"IP\":true,\"MES\":true,\"NC\":true,\"PS\":true,\"RI\":true,\"SFE\":true,\"SN\":true,\"SPC\":true,\"SPR\":true,\"SR\":true,\"TI\":true,\"TM\":true,\"IDeltek\":true,\"IGeneric\":true,\"IInfor\":true,\"IManu\":true,\"IMSDAX\":true,\"IOracle\":true,\"ISAP\":true}}";
            
            loadDependentLibs(absoluteContextPath);
            CkCrypt2 crypt = new CkCrypt2();

            boolean success = crypt.UnlockComponent("TPTECH.CB11017_G9CLhYpy315f");
            if (success != true) {
                throw new Exception("License is corrupt and invalid.");
            }
            crypt.put_CryptAlgorithm("3des");
            crypt.put_CipherMode("cbc");
            crypt.put_KeyLength(192);
            crypt.put_PaddingScheme(0);
            crypt.put_EncodingMode("base64");
            crypt.SetSecretKeyViaPassword(qaVersion + gSetup.getCompanyId());
            String lic = crypt.decryptStringENC(licenseInString);
            ObjectMapper mapper = new ObjectMapper();

            //mapper.setPropertyNamingStrategy(PropertyNamingStrategy.PASCAL_CASE_TO_CAMEL_CASE);
            //Also using @JsonProperty annotation in TipQALicenseInfo and TipQALicense classes to matchup the JSON coming from Delphi with mixed-case.
            //Alternatively, we can modify in Delphi to matchup with java-style JSON as well.
            mapper.setPropertyNamingStrategy(new PropertyNamingStrategy.PascalCaseStrategy() {
                @Override
                public String nameForGetterMethod(final MapperConfig<?> config, final AnnotatedMethod method, final String defaultName) {
                    final JsonProperty annotation = method.getAnnotation(JsonProperty.class);
                    if (annotation != null) {
                        return annotation.value();
                    }
                    return super.nameForGetterMethod(config, method, defaultName);
                }
            });
            
            licenseInfo = mapper.readValue(lic, TipQALicenseInfo.class);
            logger.debug(licenseInfo.qaLicense.version);

            licenseInfo.setCompanyId(gSetup.getCompanyId());
        }

        licenseInfo.setMaxLoginComputers(gSetup.getMaxLoginComputers());

        return licenseInfo;
    }
    
    public Boolean getUserAlreadyLoggedIn(String loginId, String machine, String moduleId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GAudit.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("machine", machine));
        if ((!"SFE".equals(moduleId)) && (!"PS".equals(moduleId))) {
            cr.add(Restrictions.not(Restrictions.in("machine", new String[]{"SFE", "PS"})));
        }
        List<GAudit> gAudits = cr.list();
        
        return ((gAudits != null) && (gAudits.isEmpty()));
    }    

    public int getUserCount() {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GAudit.class);
        cr.add(Restrictions.ne("loginid", "ti_user"));
        cr.add(Restrictions.not(Restrictions.in("moduleid", new String[]{"SFE", "PS"})));
        cr.setProjection(Projections.projectionList().add(Projections.groupProperty("loginid")).add(Projections.groupProperty("machine")));
        return cr.list().size();
        //GAudit gAudit = cr.setResultTransformer(Transformers.aliasToBean(GAudit.class));        
        //List<GAudit> objectList = (List<GAudit>) cr.list();
       
    }
    
    public int getComputerCount(String loginId, String moduleId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GAudit.class);
        cr.add(Restrictions.eq("loginid", loginId));
        if ((!"SFE".equals(moduleId)) && (!"PS".equals(moduleId))) {
            cr.add(Restrictions.not(Restrictions.in("moduleid", new String[]{"SFE", "PS"})));
        }
        else {
            cr.add(Restrictions.eq("moduleid", moduleId));
        }
        return cr.list().size();

    }
    
    public long getOverageCount(int licenseCount) {
        /** @TODO This is an Oracle version SQL, need to plug-in MsSql version below */
        //* Couldn't figure out the common sql or hibernate/hql versions yet!
        //
        //select * from GAuditHourlyCnt where trunc(dateHour) < trunc(current_date()-30)
        //if(fromDate!=null){
        //    criteria.add(Restrictions.sqlRestriction("TRUNC(COLUMN) >= TO_DATE('" + dataFrom + "','dd/mm/yyyy')"));
        //
        StringBuilder sql = new StringBuilder(2048);
        //Oracle
        sql.append("select count(g.userCount) as TimesLicenseCountExceeded ");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append("from (select trunc(DATE_HOUR) as DAY, max(USER_COUNT) as userCount ");
        }else{
            sql.append("from (select convert(datetime, convert(date,DATE_HOUR)) as DAY, max(USER_COUNT) as userCount ");
        }    
        sql.append("from G_AUDIT_HOURLY_CNT where BUSINESS_UNIT = :businessUnit ");
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            sql.append("and DATE_HOUR >= trunc(sysdate - 30) group by trunc(DATE_HOUR)) g where g.userCount > :licenseCount");
        }else{
            sql.append("and DATE_HOUR >= convert(datetime, convert(date,getdate() - 30)) group by convert(datetime, convert(date,DATE_HOUR))) g where g.userCount > :licenseCount");
        }  
         
        //MsSql
        //select count(g.userCount) AS TimesLicenseCountExceeded
        //  from (select dateadd(DD, datediff(DD, 0, DATE_HOUR), 0) as DAY, MAX(userCount) as userCount
        //  from G_AUDIT_HOURLY_CNT where BUSINESS_UNIT = :businessUnit
        //  and DATE_HOUR >= dateadd(DD, datediff(DD, 30, getdate()), 0)
        //  group by dateadd(DD, datediff(DD, 0, DATE_HOUR), 0)) g where g.userCount > :licenseCount
        
        Session session = sessionFactory.getCurrentSession();
        SQLQuery query = session.createSQLQuery(sql.toString());
        
        query.setParameter("licenseCount", licenseCount);

        /** @TODO For Global License, businessUnit = "!!!", for BU license we have to set the BusinessUnit here once we're ready. */
        query.setParameter("businessUnit", "!!!");          
        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
            return ((BigDecimal)query.uniqueResult()).longValueExact();
        }else{
            return ((Integer)query.uniqueResult());
        }     
    }
    
    /**
     * Sync up the G_AUDIT's for all the Business Units and Login IDs by client's machine, moduleId, and serverName
     * 
     * @param client: Machine Id of a calling client
     * @param moduleId: Module Id of a calling client
     * @param loginId: Login Id of a calling client
     * @param businessUnit: Business Unit of a calling client
     * @param isLogout: A flag denotes whether login or logout is being triggered. False means Login, True means Logout
     * @return true/false
     */
    public boolean syncAudit(String client, String moduleId, String loginId, String businessUnit, boolean isLogout) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        try {
            String serverName = InetAddress.getLocalHost().getHostName();
            tx = session.beginTransaction();
            tx.setTimeout(10000);
            Criteria cr = session.createCriteria(GAudit.class);
            cr.add(Restrictions.eq("machine", client));
            cr.add(Restrictions.eq("moduleid", moduleId));
            cr.add(Restrictions.eq("loginid", loginId));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            cr.add(Restrictions.eq("serverName", serverName));
            cr.addOrder(Order.desc("lastPingTime"));
            List<GAudit> gAuditList = cr.list();
            GAudit gAudit = null;
            if (!gAuditList.isEmpty()) {
                gAudit = gAuditList.get(0);
            }
            if (gAudit == null) {  //insert
                if (!isLogout) {
                    GAudit gNewAudit = new GAudit();
                    gNewAudit.setMachine(client);
                    gNewAudit.setModuleid(moduleId);
                    gNewAudit.setOsuser(loginId);
                    gNewAudit.setLoginTime(dateUtils.getCurrentDBDate());
                    gNewAudit.setLoginid(loginId);
                    gNewAudit.setBusinessUnit(businessUnit);
                    gNewAudit.setLastPingTime(dateUtils.getCurrentDBDate());
                    gNewAudit.setModulefrom(moduleId);
                    gNewAudit.setServerName(serverName);
                    session.save(gNewAudit);
                }
            } 
            else {
                if (isLogout) {  //delete
                    //Delete all rows for this user/bu/machine/server.  Do not prevent logout if this has an error.
                    gAuditList.stream().forEach((ga) -> {
                        session.delete(ga);
                    });
                }
                else {  //update
                    //this.updateAudit(client, moduleId, loginId, businessUnit);
                    //updating just the PingTime doesn't actually update the GAudit for some reason, couldn't figure out why, may be a bug in hibernate.
                    //Updating PingTime along with another field (eg Comments) updates just fine.  So wrote a separate function updateAudit and called instead.
                    gAudit.setLastPingTime(dateUtils.getCurrentDBDate());
                    gAudit.setComments(dateUtils.getCurrentDBDate().toString());
                    session.update(gAudit);
                    //Delete any duplicate rows in G_AUDIT.  Do not prevent login if this has an error.
                    if (gAuditList.size() > 1) {
                        for(int i=1; i<gAuditList.size(); i++) {
                            session.delete(gAuditList.get(i));
                        }
                    }
                }
            }
            tx.commit();
            session.close();
            return true;
        } 
        catch (Exception e) {
            if (tx != null) 
                tx.rollback();
            session.close();
            logger.error("syncAudit: "+e.getMessage(), e);
            return true;  //Error here should not prevent login/logout.
        }
    }
    
    /**
     * Update the G_AUDIT's ping-time for all the Business Units and Login IDs by client's machine, moduleId, and serverName
     * 
     * @param client: Machine Id of a calling client
     * @param moduleId: Module Id of a calling client
     * @param loginId: Login Id of a calling client
     * @param businessUnit: Business Unit of a calling client
     * @return void
     */
    //update the audit ping-time for all the bu's and loginid's for the client's machine, moduleId, and serverName
    private void updateAudit(String client, String moduleId, String loginId, String businessUnit) {
        try {
            String serverName = InetAddress.getLocalHost().getHostName();
            Session session = sessionFactory.getCurrentSession();
            StringBuilder sb = new StringBuilder(200);

            sb.append("update GAudit");
            sb.append(" set lastPingTime=:lastPingTime, businessUnit=:businessUnit, loginid=:loginid");
            sb.append(" where machine=:machine and moduleid=:moduleid and serverName=:serverName");

            Query query = session.createQuery(sb.toString());
            query.setParameter("lastPingTime", dateUtils.getCurrentDBDate());
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("loginid", loginId);
            query.setParameter("machine", client);
            query.setParameter("moduleid", moduleId);
            query.setParameter("serverName", serverName);
            query.executeUpdate();
        }
        catch (Exception e) {
            logger.error(e.getMessage(), e);
        }
    }
    
    /**
     * Hourly Audit Count (per Business Unit)
     * The merge handles both Insert and Update
     * 
     * @return true/false
     */
    public boolean syncHourlyAudit() {
        try {
            StringBuilder sb = new StringBuilder(2048);
            sb.append("merge into G_AUDIT_HOURLY_CNT target ");
            sb.append("using (select GROUPED.USER_COUNT, GROUPED.BUSINESS_UNIT from G_AUDIT_HOURLY_CNT, ");
            sb.append("         (select count(*) as USER_COUNT, BUSINESS_UNIT from ");
            sb.append("           (select LOGINID, MACHINE, BUSINESS_UNIT from G_AUDIT ");
            sb.append("            where (LOGINID <> 'ti_user') ");
            sb.append("              and not (MODULEID in ('PS', 'SFE', 'MES')) ");
            sb.append("              and (MODULEFROM is null or (not MODULEFROM in ('PS', 'SFE'))) ");
            sb.append("            group by LOGINID, MACHINE, BUSINESS_UNIT) GROUPED_AUDIT ");
            sb.append("          group by BUSINESS_UNIT) GROUPED ");
            sb.append("          where G_AUDIT_HOURLY_CNT.DATE_HOUR = :dateHour ");
            sb.append("            and G_AUDIT_HOURLY_CNT.BUSINESS_UNIT = GROUPED.BUSINESS_UNIT ");
            sb.append("            and GROUPED.USER_COUNT > G_AUDIT_HOURLY_CNT.USER_COUNT ");
            sb.append("      ) source ");
            sb.append("on (target.DATE_HOUR = :dateHour and target.BUSINESS_UNIT = source.BUSINESS_UNIT) ");
            sb.append("when matched then update set target.USER_COUNT = source.USER_COUNT ");
            sb.append("when not matched then ");
            sb.append("insert (DATE_HOUR, USER_COUNT, BUSINESS_UNIT) ");
            sb.append("values (:dateHour, source.USER_COUNT, source.BUSINESS_UNIT)");
            
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sb.toString());
            query.setParameter("dateHour", dateUtils.getDateHour());
            return (query.executeUpdate() >= 0);
        } 
        catch (Exception e) {
            logger.error(e.getMessage(), e);
            return false;
        }
    }
    
    /**
     * Aggregate Hourly Audit Count: Insert Default (tagged as !!!)
     * Note: Used table G_HELP as a dummy table to inject the default values into the SQL.
     * This serves a replacement of Oracle DUAL to have a common SQL for Oracle/MsSql.
     * 
     * @return true/false
     */
    private boolean insertDefaultAggregateHourlyAudit() {
        try {
            StringBuilder sb = new StringBuilder(2048);
            sb.append("merge into G_AUDIT_HOURLY_CNT target ");
            sb.append("using (select :dateHour as DATE_HOUR, 0 as USER_COUNT, '!!!' as BUSINESS_UNIT from G_HELP where G_HELP_PK = (select min(G_HELP_PK) from G_HELP)) source ");
            sb.append("on (target.DATE_HOUR = :dateHour and target.BUSINESS_UNIT = '!!!') ");
            sb.append("when not matched then ");
            sb.append("insert (DATE_HOUR, USER_COUNT, BUSINESS_UNIT) ");
            sb.append("values (source.DATE_HOUR, source.USER_COUNT, source.BUSINESS_UNIT)");

            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sb.toString());
            query.setParameter("dateHour", dateUtils.getDateHour());
            return (query.executeUpdate() >= 0);
        } 
        catch (Exception e) {
            logger.error(e.getMessage(), e);
            return false;
        }
    }
    
    /**
     * Sync Aggregate Hourly Audit Count (tagged as !!!)
     * Note: Used table G_HELP as a dummy table to inject the default values into the SQL.
     * This serves a replacement of Oracle DUAL to have a common SQL for Oracle/MsSql.
     * 
     * @return true/false
     */
    public boolean syncAggregateHourlyAudit() {
        try {
            //Insert default: Couldn't figure out the insert into the same merge below yet, 
            // so written a separate insert which is called before update.  It only executes if default doesn't exist already.
            boolean resp = insertDefaultAggregateHourlyAudit();
            
            if (resp){
                //Update
                StringBuilder sb = new StringBuilder(2048);
                sb.append("merge into G_AUDIT_HOURLY_CNT target ");
                sb.append("using (select GROUPED.USER_COUNT, GROUPED.BUSINESS_UNIT from G_AUDIT_HOURLY_CNT, ");
                sb.append("         (select count(*) as USER_COUNT, '!!!' as BUSINESS_UNIT from ");
                sb.append("           (select LOGINID, MACHINE from G_AUDIT ");
                sb.append("            where (LOGINID <> 'ti_user') ");
                sb.append("              and not (MODULEID in ('PS', 'SFE', 'MES')) ");
                sb.append("              and (MODULEFROM is null or (not MODULEFROM in ('PS', 'SFE'))) ");
                sb.append("            group by LOGINID, MACHINE) GROUPED_AUDIT ");
                sb.append("         ) GROUPED ");
                sb.append("         where G_AUDIT_HOURLY_CNT.DATE_HOUR = :dateHour ");
                sb.append("           and G_AUDIT_HOURLY_CNT.BUSINESS_UNIT = '!!!' ");
                sb.append("           and GROUPED.USER_COUNT > G_AUDIT_HOURLY_CNT.USER_COUNT ");
                sb.append("      ) source ");
                sb.append("on (target.DATE_HOUR = :dateHour and target.BUSINESS_UNIT = source.BUSINESS_UNIT) ");
                sb.append("when matched then update set target.USER_COUNT = source.USER_COUNT ");
//            sb.append("when not matched then ");
//            sb.append("insert (DATE_HOUR, USER_COUNT, BUSINESS_UNIT) ");
//            sb.append("values (:dateHour, source.USER_COUNT, source.BUSINESS_UNIT)");

                Session session = sessionFactory.getCurrentSession();
                SQLQuery query = session.createSQLQuery(sb.toString());
                query.setParameter("dateHour", dateUtils.getDateHour());
                resp = (query.executeUpdate() >= 0);
            }
            return resp;
        } 
        catch (Exception e) {
            logger.error(e.getMessage(), e);
            return false;
        }
    }
    
    //Not being used currently but preserving the code. Its a single merge sql to handle insert/update/delete 
    // but couldn't figure out the common sql for both oracle/sql. So written an alternative methods syncAudit/updateAudit above.
    public boolean mergeAudit(String client, String moduleId, String loginId, String businessUnit, boolean isLogout) {
        try {
            /** @TODO This is an Oracle version SQL, for MsSql version, enable gblDbType below */
            //Differences:
            // 1. Oracle has WHERE clause in UPDATE, DELETE and INSERT but MsSql has the condition in WHEN
            // 2. DUAL
            String serverName = InetAddress.getLocalHost().getHostName();
            StringBuilder sb = new StringBuilder(2048);
            sb.append("merge into G_AUDIT target ");
            sb.append("using (select '")
              .append(client).append("' as MACHINE, '")
              .append(moduleId).append("' as MODULEID, '")
              .append(loginId).append("' as LOGINID, '")
              .append(businessUnit).append("' as BUSINESS_UNIT, '")
              .append(serverName).append("' as SERVER_NAME, '")
              .append(isLogout ? 'T' : 'F').append("' as IS_LOGOUT ")
              .append("from dual")
              .append(") source ");
            sb.append("on (target.MACHINE = source.MACHINE and target.MODULEID = source.MODULEID and target.LOGINID = source.LOGINID ");
            sb.append("  and target.BUSINESS_UNIT = source.BUSINESS_UNIT and target.SERVER_NAME = source.SERVER_NAME) ");
            sb.append("when matched then ");
            sb.append("  update set target.LAST_PING_TIME = :currDate ");  // I want to add "WHERE source.IS_LOGOUT = 'F'" at this line but Oracle doesn't like it!
            sb.append("  delete where source.IS_LOGOUT = 'T' ");
            sb.append("when not matched then ");
            sb.append("  insert (MACHINE, OSUSER, MODULEID, LOGIN_TIME, LOGINID, BUSINESS_UNIT, LAST_PING_TIME, MODULEFROM, SERVER_NAME) ");
            sb.append("  values (:client, :loginId, :moduleId, :currDate, :loginId, :businessUnit, :currDate, :moduleId, :serverName) ");
            sb.append("  where source.IS_LOGOUT = 'F'");
            
//MS-SQL version            
//merge into G_AUDIT target
//using (select 'MOB-TIP' as MACHINE, 'USM' as MODULEID, 'mob1' as LOGINID, 'OR2' as BUSINESS_UNIT, 'MOB-TIP' as SERVER_NAME, 'T' as IS_LOGOUT) source
//on (target.MACHINE = source.MACHINE and target.MODULEID = source.MODULEID and target.LOGINID = source.LOGINID and target.BUSINESS_UNIT = source.BUSINESS_UNIT and target.SERVER_NAME = source.SERVER_NAME)
//when matched and SOURCE.IS_LOGOUT = 'F' then 
//  update set target.LAST_PING_TIME = :currDate
//when matched and source.IS_LOGOUT = 'T' then 
//  delete
//when not matched and source.IS_LOGOUT = 'F' then
//  insert (MACHINE, OSUSER, MODULEID, LOGIN_TIME, LOGINID, BUSINESS_UNIT, LAST_PING_TIME, MODULEFROM, SERVER_NAME) 
//  values ('MOB-TIP', 'mob1', 'USM', :currDate, 'mob1', 'OR2', :currDate, 'USM', 'MOB-TIP');
  
            Session session = sessionFactory.getCurrentSession();
            SQLQuery query = session.createSQLQuery(sb.toString());
            query.setParameter("client", client);
            query.setParameter("loginId", loginId);
            query.setParameter("moduleId", moduleId);
            query.setParameter("businessUnit", businessUnit);
            query.setParameter("currDate", dateUtils.getCurrentDBDate());
            query.setParameter("serverName", serverName);
            return query.executeUpdate() >= 0;
        } 
        catch (Exception e) {
            logger.error(e.getMessage(), e);
            return false;
        }
    }

    //not being used currently but preserving the code
    public boolean syncHourly() {
        try {
            Session session = sessionFactory.getCurrentSession();
            Criteria cr = session.createCriteria(GAuditHourlyCnt.class);
            cr.add(Restrictions.ne("loginid", "ti_user"));
            cr.add(Restrictions.not(Restrictions.in("moduleid", new String[]{"SFE", "PS"})));
            cr.setProjection(Projections.projectionList().add(Projections.groupProperty("loginid")).add(Projections.groupProperty("machine")));
            cr.list().size();
            return true;
        } 
        catch (Exception e) {
            logger.error(e.getMessage(), e);
            return false;
        }
    }
    
}
    
