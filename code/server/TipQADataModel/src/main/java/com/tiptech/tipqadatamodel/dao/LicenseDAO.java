// LINT_TAG 5222BA25B975A8D7ADCAE2423C3FF75B496276F39677994BEF50F2BC374F4425
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.chilkatsoft.CkCrypt2;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.PropertyNamingStrategy;
import com.fasterxml.jackson.databind.cfg.MapperConfig;
import com.fasterxml.jackson.databind.introspect.AnnotatedMethod;
import com.tiptech.tipqadatamodel.domain.GAudit;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.domain.TipQALicenseInfo;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.TipUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.SQLQuery;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Criterion;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.crypto.BadPaddingException;
import javax.crypto.Cipher;
import javax.crypto.IllegalBlockSizeException;
import javax.crypto.NoSuchPaddingException;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;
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
import java.util.List;


/**
 *
 * @author mob
 */

@Repository(value = "LicenseDAO")
@Transactional
public class LicenseDAO extends BaseDAO {
    
    final static Logger logger = LogManager.getLogger(LicenseDAO.class);
    
//    @Autowired
//    private BusinessUnitDAO businessUnitDAO;
    
    @Autowired
    private GSetupDAO gSetupDAO;

    @Autowired
    private DateUtils dateUtils;

    public TipQALicenseInfo getLicense1(String businessUnit, String qaVersion, Boolean isVersionAbove77, String absoluteContextPath) throws Exception {
        String licenseInString = "";
        TipQALicenseInfo licenseInfo = null;
        GSetup gSetup = gSetupDAO.getGSetup("WEB");
        String secret = "TipTechWeb2020";
        if (gSetup != null && gSetup.getSerialNum() != null) {  //For Global license
            licenseInString = gSetup.getSerialNum();
            String lic = decryptLicKey(licenseInString, secret);
            System.out.println("Decrypted License String is : " + lic);

            ObjectMapper mapper = new ObjectMapper();
            mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES,false);
            // mapper.configure(DeserializationFeature.FAIL_ON_NULL_CREATOR_PROPERTIES, false);

            //mapper.setPropertyNamingStrategy(PropertyNamingStrategy.PASCAL_CASE_TO_CAMEL_CASE);
            //Also using @JsonProperty annotation in TipQALicenseInfo and TipQALicense classes to matchup the JSON coming from Delphi with mixed-case.
            //Alternatively, we can modify in Delphi to matchup with java-style JSON as well.
            /*mapper.setPropertyNamingStrategy(new PropertyNamingStrategy.UpperCamelCaseStrategy() {
                @Override
                public String nameForGetterMethod(final MapperConfig<?> config, final AnnotatedMethod method, final String defaultName) {
                    final JsonProperty annotation = method.getAnnotation(JsonProperty.class);
                    if (annotation != null) {
                        return annotation.value();
                    }
                    return super.nameForGetterMethod(config, method, defaultName);
                }
            });*/
            //  String lic1 = "{\"TQALicense\":{\"RegistrationID\":\"452\",\"RegistrationID\":\"452\",\"Registration Description\":\"Internal Testing\",\" instanceID\":\"TIP_TEST\",\"Number of Users\":\"100\",\"Location\":\"Pewaukee\",\"expiration\":\"2021-03-14\",\"AC\":true,\"AM\":true,\"CA\":true,\"GT\":true,\"IP\":true,\"NC\":true,\"RI\":true,\"SN\":true,\"SPC\":true,\"SR\":true,\"CH\":true,\"TM\":true,\"DM\":true,\"APQ\":true,\"FME\":true,\"TCM\":false,\"RSK\":false,\"SPR\":true,\"IManu\":true,\"IGeneric\":true,\"IOracle\":true,\"IDeltek\":true,\"ISAP\":true,\"SFE\":true,\"SFESeats\":\"100\",\"ViewOnly\":false,\"ViewOnlySeats\":\"\",\"Supplier\":false,\"SuppplierSeats\":\"\",\"Customer\":false,\"CustomerSeats\":\"\"}}";
            //  String lic2 = "{\"TQALicense\":{\"RegistrationID\":\"452\",\"Registration Description\":\"Internal Testing\",\"instanceID\":\"TIP_TEST\",\"licenseType\":\"sTEST\",\"version\":\"10.0.0.15\",\"siteName\":\"Test Field\",\"modSeats\":\"100\",\"location\":\"Pewaukee\",\"expiration\":\"2021-03-14\",\"AC\":true,\"AM\":true,\"CA\":true,\"GT\":true,\"IP\":true,\"NC\":true,\"RI\":true,\"SN\":true,\"SPC\":true,\"SR\":true,\"CH\":true,\"TM\":true,\"DM\":true,\"APQ\":true,\"FME\":true,\"TCM\":false,\"RSK\":false,\"SPR\":true,\"IManu\":true,\"IGeneric\":true,\"IOracle\":true,\"IDeltek\":true,\"ISAP\":true,\"SFE\":true,\"SFESeats\":\"100\",\"ViewOnly\":true,\"viewonlyseats\":\"100\",\"Supplier\":true,\"suppplierseats\":\"150\",\"Customer\":true,\"customerseats\":\"100\"}}";
            licenseInfo = mapper.readValue(lic, TipQALicenseInfo.class);
            logger.debug(licenseInfo.qaLicense.version);
            licenseInfo.setCompanyId(gSetup.getCompanyId());
            licenseInfo.setMaxLoginComputers(gSetup.getMaxLoginComputers());

        }
        return licenseInfo;
    }

        public TipQALicenseInfo getLicense(String businessUnit, String qaVersion, Boolean isVersionAbove77, String absoluteContextPath) throws Exception {
        String licenseInString = "";
        TipQALicenseInfo licenseInfo;
        GSetup gSetup = gSetupDAO.getGSetup("TIP");
        if (gSetup.getSerialNum() != null) {  //For Global license
            licenseInString = gSetup.getSerialNum();
        } 
        
        //For 7.7.x
        if (!isVersionAbove77) {
            licenseInfo = new TipQALicenseInfo(licenseInString,
                    qaVersion,
                    gSetup.getCompanyId(),
                    gSetup.getCompanyName(),
                    gSetup.getLocation(),
                    gSetup.getNumUsers(),
                    dateUtils.getCurrentDBDate());
        } else {  //For 7.8.x and up
            /** @TODO This is just for testing in 7.8x only, once we figure out encryption, will remove this. */
            //licenseInString = "{\"TQALicense\":{\"Version\":\"7.8.0\",\"Expiration\":\"2017-10-12T00:00:00.000Z\",\"InstanceID\":\"TIP_TEST\",\"SiteName\":\"Licensed for Test\",\"Location\":\"Waukesha, WI\",\"ModSeats\":50,\"PSSeats\":10,\"SFESeats\":10,\"IsNamedUser\":false,\"ModuleSet\":67108799,\"AC\":false,\"AM\":true,\"CA\":true,\"CH\":true,\"DM\":true,\"GT\":true,\"IP\":true,\"MES\":true,\"NC\":true,\"PS\":true,\"RI\":true,\"SFE\":true,\"SN\":true,\"SPC\":true,\"SPR\":true,\"SR\":true,\"TI\":true,\"TM\":true,\"IDeltek\":true,\"IGeneric\":true,\"IInfor\":true,\"IManu\":true,\"IMSDAX\":true,\"IOracle\":true,\"ISAP\":true}}";
            
            TipUtils.loadDependentLibs(absoluteContextPath);
            CkCrypt2 crypt = new CkCrypt2();

            boolean success = crypt.UnlockComponent(TipUtils.CHILKAT_UNLOCKBUNDLE_CODE);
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
        if (moduleId.equals(EnumTypes.APPLICATION_ID.SQM.toString())) {
            // rjw 3/9/18
            // SQM currently uses the generic "# of users" license, which means
            //  total users of iFrame, SQM, USM, etc.
            List<String> modules = new ArrayList();
            modules.add("SQM_SUPPLIER");
            modules.add("SFE");
            cr.add(Restrictions.not(Restrictions.in("moduleid", modules)));
        } else {
            cr.add(Restrictions.eq("moduleid", moduleId));
        }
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
    public boolean syncAudit(String client, String moduleId, String moduleFrom,  String loginId, String businessUnit, boolean isLogout, String sessionId) {
        Session session = sessionFactory.openSession();
        Transaction tx = null;
        logger.info("Syncing audit for "+ loginId);
        try {
            String serverName = InetAddress.getLocalHost().getHostName();
            tx = session.beginTransaction();
            tx.setTimeout(10000);
            Criteria cr = session.createCriteria(GAudit.class);
            cr.add(Restrictions.eq("machine", client));
            // Need this to handle ModuleID = SQM_SUPPLIER, which has ModuleFrom = SQM
            Criterion moduleIdEq = Restrictions.eq("moduleid", moduleId);
            Criterion moduleFromEq = Restrictions.eq("modulefrom", moduleFrom);
            Criterion modules = Restrictions.disjunction().add(moduleIdEq)
                                                          .add(moduleFromEq);
            cr.add(modules);
            
//            cr.add(Restrictions.eq("moduleid", moduleId));
            cr.add(Restrictions.eq("loginid", loginId));
            cr.add(Restrictions.eq("businessUnit", businessUnit));
            cr.add(Restrictions.eq("serverName", serverName));
            cr.addOrder(Order.desc("lastPingTime"));
            List<GAudit> gAuditList = cr.list();
            GAudit gAudit = null;

            if(gAuditList.isEmpty() && !StringHelper.isNullorEmpty(sessionId)) {
                cr = session.createCriteria(GAudit.class);
                cr.add(Restrictions.eq("sessionName", sessionId));
                cr.addOrder(Order.desc("lastPingTime"));
                gAuditList = cr.list();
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
                    gNewAudit.setLoginTime(dateUtils.getCurrentDBDate());
                    gNewAudit.setLoginid(loginId);
                    gNewAudit.setBusinessUnit(businessUnit);
                    gNewAudit.setLastPingTime(dateUtils.getCurrentDBDate());
                    gNewAudit.setModulefrom(moduleFrom);
                    gNewAudit.setServerName(serverName);
                    gNewAudit.setSessionName(sessionId);
                    session.save(gNewAudit);
                    logger.info("Syncing audit: login id "+ loginId + " added");
                }
            } 
            else {
                if (isLogout) {  //delete
                    //Delete all rows for this user/bu/machine/server.  Do not prevent logout if this has an error.
                    gAuditList.stream().forEach((ga) -> {
                        session.delete(ga);
                        logger.info("Syncing audit: login id "+ loginId + " deleted");
                        logger.info("Syncing audit: Deleted G_AUDIT_PK "+ ga.getGAuditPk());
                    });
                }
                else {  //updateRelation
                    //this.updateAudit(client, moduleId, loginId, businessUnit);
                    //updating just the PingTime doesn't actually updateRelation the GAudit for some reason, couldn't figure out why, may be a bug in hibernate.
                    //Updating PingTime along with another field (eg Comments) updates just fine.  So wrote a separate function updateAudit and called instead.
                    gAudit.setLastPingTime(dateUtils.getCurrentDBDate());
                    gAudit.setModuleid(moduleId);
                    gAudit.setBusinessUnit(businessUnit);
                    gAudit.setComments(dateUtils.getCurrentDBDate().toString());
                    session.update(gAudit);
                    logger.info("Syncing audit: login id "+ loginId + " updated");
                    logger.info("Syncing audit: Updated G_AUDIT_PK "+ gAudit.getGAuditPk());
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
}
    
