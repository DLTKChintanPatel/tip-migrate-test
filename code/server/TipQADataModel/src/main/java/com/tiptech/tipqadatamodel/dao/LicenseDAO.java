/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.annotation.JsonProperty;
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
import java.io.File;
import java.io.File;
import java.math.BigDecimal;
import java.net.InetAddress;
import org.hibernate.Criteria;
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
            logger.debug("Company Id = " + gSetup.getCompanyId() + "; Version = " + gSetup.getDbUpdateRev() + "; DB Type = " + gSetup.getDbType());
        }
        else {  //For Business Unit Level license, which is not setup currently, but will be when we're ready
            //GBusinessUnit gBusinessUnit = businessUnitDAO.getGBusinessUnit(businessUnit);
            //if (gBusinessUnit.getSerialNum() != null) {
            //    licenseInString = gBusinessUnit.getSerialNum();
            //}
        }

        logger.debug("from db license string:" + licenseInString);

        //For 7.7.x
        if (qaVersion.compareTo(TipQALicenseInfo.TIPQA_VERSION_78) < 0) {
            licenseInfo = new TipQALicenseInfo(licenseInString,
                    qaVersion,
                    gSetup.getCompanyId(),
                    gSetup.getCompanyName(),
                    gSetup.getLocation(),
                    gSetup.getNumUsers());
        } else {  //For 7.8.x and up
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
        cr.add(Restrictions.eq("moduleid", moduleId));
        List<GAudit> gAudits = cr.list();
        
        return ((gAudits.size() != 0) && !(gAudits.isEmpty()));
    }    

    public int getUserCount(String moduleId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GAudit.class);
        cr.add(Restrictions.eq("moduleid", moduleId));
        cr.setProjection(Projections.projectionList().add(
                Projections.groupProperty("loginid")).add(Projections.groupProperty("machine")));
        return cr.list().size();
       
    }
    
    public int getComputerCount(String loginId, String moduleId) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GAudit.class);
        cr.add(Restrictions.eq("loginid", loginId));
        cr.add(Restrictions.eq("moduleid", moduleId));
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
//        if(ConnectionStats.USED_DATABASE.equals(ConnectionStats.SUPPORTED_DATABASES.ORACLE)){
//            return ((BigDecimal)query.uniqueResult()).longValueExact();
//        }else{
//            return ((Integer)query.uniqueResult());
//        }
        long value = ((Number)query.uniqueResult()).longValue();
        return value;  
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
}
    
