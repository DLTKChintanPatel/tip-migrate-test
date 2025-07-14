// LINT_TAG 88259B50028BED8AAAD4B36D0F32D27F41B7D6711CE600F8A13EC4B708E782C2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.tiptech.tipqadatamodel.domain.GAudit;
import com.tiptech.tipqadatamodel.domain.GAuditHourlyCnt;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.TipQALicenseInfo;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.crypto.BadPaddingException;
import javax.crypto.Cipher;
import javax.crypto.IllegalBlockSizeException;
import javax.crypto.NoSuchPaddingException;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import jakarta.persistence.Tuple;
import jakarta.persistence.criteria.*;
import java.net.InetAddress;
import java.nio.charset.StandardCharsets;
import java.security.DigestException;
import java.security.InvalidAlgorithmParameterException;
import java.security.InvalidKeyException;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Base64;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import static com.tiptech.tipqadatamodel.util.ListUtils.isListNullOrEmpty;


/**
 *
 * @author mob
 */

@Repository(value = "LicenseDAO")
@Transactional
@Scope( "singleton" )
public class LicenseDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(LicenseDAO.class);

    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private SecurityDAO securityDAO;

    public TipQALicenseInfo getLicense() throws Exception {
        String licenseInString = "";
        TipQALicenseInfo licenseInfo = null;
        GSetup gSetup = gSetupDAO.getGSetup("WEB");
        String secret = "TipTechWeb2020";
        if (gSetup != null && gSetup.getSerialNum() != null) {  //For Global license
            licenseInString = gSetup.getSerialNum();
            String lic = decryptLicKey(licenseInString, secret);

            ObjectMapper mapper = new ObjectMapper();
            mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES,false);
            // mapper.configure(DeserializationFeature.FAIL_ON_NULL_CREATOR_PROPERTIES, false);

            licenseInfo = mapper.readValue(lic, TipQALicenseInfo.class);
            logger.debug(licenseInfo.qaLicense.version);
            licenseInfo.setCompanyId(gSetup.getCompanyId());
            licenseInfo.setMaxLoginComputers(gSetup.getMaxLoginComputers());

        }
        return licenseInfo;
    }

    public Boolean getUserAlreadyLoggedIn(String sessionId) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "sessionName", sessionId));
        conditions.add(new QueryCondition(ConditionType.EQ, "isLoggedIn", "T"));
        List<GAudit> gAudits = queryList(GAudit.class, conditions, session);
        return ((gAudits.size() != 0) && !(gAudits.isEmpty()));
    }

    public Boolean getUserAlreadyLoggedIn(String loginId, String machine, String moduleId) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "machine", machine));
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleid", moduleId));
        conditions.add(new QueryCondition(ConditionType.EQ, "isLoggedIn", "T"));
        List<GAudit> gAudits = queryList(GAudit.class, conditions, session);
        return ((gAudits.size() != 0) && !(gAudits.isEmpty()));
    }

    public synchronized boolean recordHourlyCount(Date timeNow) {
        Session session = sessionFactory.getCurrentSession();

        insertGAuditHourlyCntForSpecificWorkFlow(session, timeNow, "T");    // workflow: TIPQA
        insertGAuditHourlyCntForSpecificWorkFlow(session, timeNow, "S");    // workflow: TIPSFE
        insertGAuditHourlyCntForSpecificWorkFlow(session, timeNow, "R");    // workflow: READONLY

        return true;
    }

    private void insertGAuditHourlyCntForSpecificWorkFlow(Session session, Date timeNow, String workflow) {

        List<Object[]> list = getTotalLoggedInUserListForCounting(session, workflow);

        List<String> businessUnitList = list.stream().map(row ->String.valueOf( row[4])).distinct().collect(Collectors.toList());
        businessUnitList.add("!!!");

//        item[0] -> OSUSER
//        item[1] -> MACHINE
//        item[2] -> VIEW ONLY SECURITY GROUP
//        item[3] -> MODULE ID
//        item[4] -> BUSINESS UNIT

        for(int i=0;i<businessUnitList.size();i++) {
            String businessUnit = businessUnitList.get(i);
            long totalUser = 0;
            List<QueryCondition> conditions = new ArrayList<>();
            conditions.add(new QueryCondition(ConditionType.EQ, "dateHour", timeNow));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.EQ, "workflow", workflow));
            GAuditHourlyCnt gAuditHourlyCnt = querySingle(session, GAuditHourlyCnt.class, conditions);
            if(gAuditHourlyCnt != null) {
                logger.info("Recording hourly user count skipped for business unit: {}", businessUnit);
                continue;
            } else {
                logger.debug("recordHourlyCount != null for business unit: {}", businessUnit);
            }
            if ("S".equals(workflow)) {
                totalUser = list.stream().filter(item -> "TIPSFE".equals(item[3]) && "F".equals(item[2]) && ((item[4].equals(businessUnit) && !businessUnit.equals("!!!")) || businessUnit.equals("!!!"))).count();
            } else if ("R".equals(workflow)) {
                // If a user has both read-only and non-read-only security groups, then we are removing those records from the list.
                // Users with mixed security groups will have two records. So, we filter the list to find out the number of users who have a non-read-only
                // security group and multiply the count  of the filtered list by 2 because that user must have a read-only security group.
                // Then we subtract the result from the total list size so that we can find only read-only users.
                totalUser = list.size() - (2 * list.stream().filter(item -> "F".equals(item[2]) && ((item[4].equals(businessUnit) && !businessUnit.equals("!!!")) || businessUnit.equals("!!!"))).count());
            } else {
                totalUser = list.stream().filter(item -> !"TIPSFE".equals(item[3]) && "F".equals(item[2]) && ((item[4].equals(businessUnit) && !businessUnit.equals("!!!")) || businessUnit.equals("!!!"))).count();
            }

            if (totalUser > 0) {
                try {
                    GAuditHourlyCnt hourlyCount = new GAuditHourlyCnt();
                    hourlyCount.setDateHour(timeNow);
                    hourlyCount.setUserCount(Long.valueOf(totalUser));
                    hourlyCount.setBusinessUnit(businessUnit);
                    hourlyCount.setWorkflow(workflow);
                    session.save(hourlyCount);
                } catch (Exception ex) {
                    logger.error(ex.getMessage());
                }
            }
        }
    }

    public List<Object[]> getTotalLoggedInUserListForCounting(Session session, String workflow) {

        StringBuilder sql = new StringBuilder();
        sql.append("SELECT DISTINCT ga.OSUSER, ga.MACHINE, asge.VIEW_ONLY_SECURITY_GROUP, ga.MODULEID, ga.BUSINESS_UNIT FROM  G_AUDIT ga \n");
        sql.append("INNER JOIN   AC_ID_SECGRP_REL aisr on aisr.LOGINID  = ga.LOGINID and aisr.BUSINESS_UNIT = ga.BUSINESS_UNIT \n");
        sql.append("INNER JOIN AC_SECURITY_GROUP asg on asg.SECURITY_GROUP = aisr.SECURITY_GROUP  and asg.BUSINESS_UNIT = aisr.BUSINESS_UNIT \n");
        sql.append("INNER JOIN AC_SECURITY_GROUP_EXT asge on asge.AC_SECURITY_GROUP_PK = asg.AC_SECURITY_GROUP_PK \n");
        if(workflow.equals("R")) {
            sql.append("where ga.READ_ONLY = 'T'");
        }

        NativeQuery query = session.createNativeQuery(sql.toString());
        return query.getResultList();
    }

    public int getUserCount(String moduleId) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<Tuple> criteriaQuery = builder.createQuery(Tuple.class);
        Root<GAudit> root = criteriaQuery.from(GAudit.class);
        List<Predicate> predicates = new ArrayList<>();

        if (moduleId.equals(EnumTypes.APPLICATION_ID.SQM.toString())) {
            // rjw 3/9/18
            // SQM currently uses the generic "# of users" license, which means
            //  total users of iFrame, SQM, USM, etc.
            List<String> modules = new ArrayList();
            modules.add("SQM_SUPPLIER");
            modules.add("SFE");
            predicates.add(builder.not(builder.in(root.get("moduleid")).value(modules)));
        } else {
            predicates.add(builder.equal(root.get("moduleid"), moduleId));
        }

        criteriaQuery.groupBy(root.get("loginid"), root.get("machine"));
        predicates.add(builder.equal(root.get("isLoggedIn"), "T"));
        criteriaQuery
                .multiselect(root.get("loginid"), root.get("machine"))
                .where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        return session.createQuery(criteriaQuery).getResultList().size();
    }
    
    public int getComputerCount(String loginId, String moduleId) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
        conditions.add(new QueryCondition(ConditionType.EQ, "moduleid", moduleId));
        conditions.add(new QueryCondition(ConditionType.EQ, "isLoggedIn", "T"));
        return queryList(GAudit.class, conditions, session).size();
    }
    
    public long getOverageCount(int licenseCount, String workflow) {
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
        sql.append("and WORKFLOW = :workflow ");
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
        NativeQuery query = session.createNativeQuery(sql.toString());
        
        query.setParameter("licenseCount", licenseCount);
        query.setParameter("workflow", workflow);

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
     * @param viewOnlySecurityGroup: The user's consolidated security group's view only security group value
     * @return true/false
     */
    public boolean syncAudit(String client, String moduleId, String moduleFrom,  String loginId, String businessUnit,
                             boolean isLogout, String sessionId, String viewOnlySecurityGroup) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        logger.info("Syncing audit for "+ loginId);
        try {
            String serverName = InetAddress.getLocalHost().getHostName();
            tx = session.beginTransaction();
            tx.setTimeout(10000);
            List<QueryCondition> conditions = new ArrayList<>();
            List<OrderCondition> orders = new ArrayList<>();

            conditions.add(new QueryCondition(ConditionType.EQ, "machine", client));

            // Need this to handle ModuleID = SQM_SUPPLIER, which has ModuleFrom = SQM
            List<GroupQueryCondition> groupQueryConditionList = new ArrayList<>();
            groupQueryConditionList.add(new GroupQueryCondition(GroupCondtionOperationType.OR, new ArrayList<>()));
            groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "moduleid", moduleId));
            groupQueryConditionList.get(0).addConditionToTheGroup(new QueryCondition(ConditionType.EQ, "modulefrom", moduleFrom));
            
//            cr.add(Restrictions.eq("moduleid", moduleId));
            conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
            conditions.add(new QueryCondition(ConditionType.EQ, "serverName", serverName));
            orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "lastPingTime"));

            List<GAudit> gAuditList = queryList(GAudit.class, conditions, session, orders, groupQueryConditionList);
            GAudit gAudit = null;

            if(gAuditList.isEmpty() && !StringHelper.isNullorEmpty(sessionId)) {
                conditions = new ArrayList<>();
                orders = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "sessionName", sessionId));
                orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "lastPingTime"));
                gAuditList = queryList(GAudit.class, conditions, orders, session);
            }

            if(gAuditList.isEmpty() && !StringHelper.isNullorEmpty(sessionId)) {
                conditions = new ArrayList<>();
                orders = new ArrayList<>();
                conditions.add(new QueryCondition(ConditionType.EQ, "machine", client));
                conditions.add(new QueryCondition(ConditionType.EQ, "loginid", loginId));
                orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "lastPingTime"));
                gAuditList = queryList(GAudit.class, conditions, orders, session);
            }

            if (!gAuditList.isEmpty()) {
                gAudit = gAuditList.get(0);
            }
            if (gAudit == null) {  //insert
                if (!isLogout) {
                    GAudit gNewAudit = new GAudit();
                    gNewAudit.setMachine(client);
                    gNewAudit.setModuleid(moduleId);
                    gNewAudit.setOsuser(loginId);
                    gNewAudit.setLoginTime(dateUtils.getCurrentUTCDate());
                    gNewAudit.setLoginid(loginId);
                    gNewAudit.setBusinessUnit(businessUnit);
                    gNewAudit.setLastPingTime(dateUtils.getCurrentUTCDate());
                    gNewAudit.setModulefrom(moduleFrom);
                    gNewAudit.setServerName(serverName);
                    gNewAudit.setSessionName(sessionId);
                    gNewAudit.setReadOnly(viewOnlySecurityGroup);
                    gNewAudit.setIsLoggedIn("T");
                    session.save(gNewAudit);
                    logger.info("Syncing audit: login id "+ loginId + " added");
                }
            }
            else {
                if (isLogout) {  //delete
                    //Delete all rows for this user/bu/machine/server.  Do not prevent logout if this has an error.
                    gAuditList.stream().forEach((ga) -> {
                        if(ga.getSessionName().equals(sessionId)) {
                            ga.setIsLoggedIn("F");
                            ga.setLogoutTime(dateUtils.getCurrentUTCDate());
                            GAudit persistedGAudit = session.merge(ga);
                            logger.info("Syncing audit: login id " + loginId + " has it's IS_LOGGED_IN flag set to 'F'");
                            logger.info("Syncing audit: Updated G_AUDIT_PK " + persistedGAudit.getGAuditPk());
                        }
                    });
                }
                else {  //updateRelation
                    //this.updateAudit(client, moduleId, loginId, businessUnit);
                    //updating just the PingTime doesn't actually updateRelation the GAudit for some reason, couldn't figure out why, may be a bug in hibernate.
                    //Updating PingTime along with another field (eg Comments) updates just fine.  So wrote a separate function updateAudit and called instead.
                    gAudit.setLastPingTime(dateUtils.getCurrentUTCDate());
                    gAudit.setModuleid(moduleId);
                    gAudit.setBusinessUnit(businessUnit);
                    gAudit.setSessionName(sessionId);
                    gAudit.setComments(dateUtils.getCurrentUTCDate().toString());
                    gAudit.setReadOnly(viewOnlySecurityGroup);
                    gAudit.setIsLoggedIn("T");
                    gAudit.setLogoutTime(null);
                    GAudit persistedGAudit = session.merge(gAudit);
                    logger.info("Syncing audit: login id "+ loginId + " updated");
                    logger.info("Syncing audit: Updated G_AUDIT_PK "+ persistedGAudit.getGAuditPk());
                    //Delete any duplicate rows in G_AUDIT.  Do not prevent login if this has an error.
                    if (gAuditList.size() > 1) {
                        for(int i=1; i<gAuditList.size(); i++) {
                            session.delete(gAuditList.get(i));
                            logger.info("Syncing audit: Deleted duplicate G_AUDIT_PK "+ gAuditList.get(i).getGAuditPk());
                        }
                    }
                }
            }
            tx.commit();
            session.close();
            logger.info("Syncing audit completed without any error");
            return true;
        } 
        catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            logger.error("syncAudit: "+e.getMessage(), e);
            return true;  //Error here should not prevent login/logout.
        }
    }

    public String decryptLicKey(String encryptedText, String secret) {

        String decryptedText = null;
        byte[] cipherData = Base64.getDecoder().decode(encryptedText);
        byte[] saltData = Arrays.copyOfRange(cipherData, 8, 16);

        MessageDigest md5 = null;
        try {
            md5 = MessageDigest.getInstance("MD5");
            if(secret == null) {
                secret = TipUtils.DECLIC_PRIVATE_KEY;
            }
            final byte[][] keyAndIV = GenerateKeyAndIV(32, 16, 1, saltData, secret.getBytes(StandardCharsets.UTF_8), md5);
            SecretKeySpec key = new SecretKeySpec(keyAndIV[0], "AES");
            IvParameterSpec iv = new IvParameterSpec(keyAndIV[1]);

            byte[] encrypted = Arrays.copyOfRange(cipherData, 16, cipherData.length);
            Cipher aesCBC = Cipher.getInstance("AES/CBC/PKCS5Padding");
            aesCBC.init(Cipher.DECRYPT_MODE, key, iv);
            byte[] decryptedData = aesCBC.doFinal(encrypted);
            decryptedText = new String(decryptedData, StandardCharsets.UTF_8);
        } catch (NoSuchAlgorithmException | NoSuchPaddingException e) {
            e.printStackTrace();
            logger.error("decryptLicKey-NoSuchAlgorithmException | NoSuchPaddingException: "+e.getMessage(), e);
        } catch (InvalidKeyException e) {
            e.printStackTrace();
            logger.error("decryptLicKey-InvalidKeyException: "+e.getMessage(), e);
        } catch (InvalidAlgorithmParameterException e) {
            e.printStackTrace();
            logger.error("decryptLicKey-InvalidAlgorithmParameterException: "+e.getMessage(), e);
        } catch (IllegalBlockSizeException e) {
            e.printStackTrace();
            logger.error("decryptLicKey-IllegalBlockSizeException: "+e.getMessage(), e);
        } catch (BadPaddingException e) {
            e.printStackTrace();
            logger.error("decryptLicKey-BadPaddingException: "+e.getMessage(), e);
        }
        return decryptedText;
    }

    /**
     * Generates a key and an initialization vector (IV) with the given salt and password.
     * <p>
     * This method is equivalent to OpenSSL's EVP_BytesToKey function
     * (see https://github.com/openssl/openssl/blob/master/crypto/evp/evp_key.c).
     * By default, OpenSSL uses a single iteration, MD5 as the algorithm and UTF-8 encoded password data.
     * </p>
     * @param keyLength the length of the generated key (in bytes)
     * @param ivLength the length of the generated IV (in bytes)
     * @param iterations the number of digestion rounds
     * @param salt the salt data (8 bytes of data or <code>null</code>)
     * @param password the password data (optional)
     * @param md the message digest algorithm to use
     * @return an two-element array with the generated key and IV
     */
    public byte[][] GenerateKeyAndIV(int keyLength, int ivLength, int iterations, byte[] salt, byte[] password, MessageDigest md) {

        int digestLength = md.getDigestLength();
        int requiredLength = (keyLength + ivLength + digestLength - 1) / digestLength * digestLength;
        byte[] generatedData = new byte[requiredLength];
        int generatedLength = 0;

        try {
            md.reset();

            // Repeat process until sufficient data has been generated
            while (generatedLength < keyLength + ivLength) {

                // Digest data (last digest if available, password data, salt if available)
                if (generatedLength > 0) {
                    md.update(generatedData, generatedLength - digestLength, digestLength);
                }
                md.update(password);
                if (salt != null) {
                    md.update(salt, 0, 8);
                }
                md.digest(generatedData, generatedLength, digestLength);

                // additional rounds
                for (int i = 1; i < iterations; i++) {
                    md.update(generatedData, generatedLength, digestLength);
                    md.digest(generatedData, generatedLength, digestLength);
                }

                generatedLength += digestLength;
            }

            // Copy key and IV into separate byte arrays
            byte[][] result = new byte[2][];
            result[0] = Arrays.copyOfRange(generatedData, 0, keyLength);
            if (ivLength > 0) {
                result[1] = Arrays.copyOfRange(generatedData, keyLength, keyLength + ivLength);
            }
            return result;

        } catch (DigestException e) {
            throw new RuntimeException(e);

        } finally {
            // Clean out temporary data
            Arrays.fill(generatedData, (byte)0);
        }
    }

    public List<String> getBusinessUnitListForHourlyCount() {
        List<String> businessUnitList = new ArrayList<>();
        try {
            Session session = sessionFactory.getCurrentSession();
            CriteriaBuilder builder = session.getCriteriaBuilder();
            CriteriaQuery<Tuple> criteria = builder.createQuery(Tuple.class);
            Root<GAudit> root = criteria.from(GAudit.class);
            Expression<String> businessUnitExpr = root.get("businessUnit");
            Expression<Date> maxPingTimeExpr = (Expression<Date>) builder.max(root.get("lastPingTime"))
                                                                          .as(Date.class)
                                                                          .alias("maxLastPingTime");
    
            criteria.multiselect(businessUnitExpr, maxPingTimeExpr);
            criteria.where(builder.equal(root.get("isLoggedIn"), "T"));
            criteria.groupBy(businessUnitExpr);
            criteria.orderBy(builder.desc(maxPingTimeExpr));
    
            List<Tuple> auditList = session.createQuery(criteria).list();
            if(!isListNullOrEmpty(auditList)) {
                businessUnitList.addAll(auditList.stream().map(item -> item.get(0).toString()).toList());
            }
        } catch (Exception ex) {
            logger.error(ex);
            throw ex;
        }
        return businessUnitList;
    }

}

