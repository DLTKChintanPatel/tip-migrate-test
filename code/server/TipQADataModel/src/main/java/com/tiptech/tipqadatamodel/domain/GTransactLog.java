// LINT_TAG B61802547FA5F289979908F91DDD31BC4211096AFE91A5736B39AE6D8BF4E992
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

//import static java.lang.Math.log;
//import static java.rmi.server.LogStream.log;
import java.sql.Clob;
import java.util.Date;
//import javax.persistence.Basic;
//import javax.persistence.Column;
//import javax.persistence.FetchType;
//import javax.persistence.Lob;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author mob
 */
public class GTransactLog extends DomainBase {
    
     final static Logger log = LogManager.getLogger(GTransactLog.class);

    private long transactId;
    private Date transactDate;
    private String loginId;
    private String businessUnit;

//    @Lob
//    @Basic(fetch = FetchType.EAGER)
//    @Column(name = "REQUEST", columnDefinition = "CLOB", nullable = true)
    private Clob request;

//    @Lob
//    @Basic(fetch = FetchType.EAGER)
//    @Column(name = "RESPONSE", columnDefinition = "CLOB", nullable = true)
    private Clob response;
    private String operation;
    private String userType;
    private String sourceKey;

    public long getTransactId() {
        return transactId;
    }

    public void setTransactId(long transactId) {
        this.transactId = transactId;
    }

    public Date getTransactDate() {
        return transactDate;
    }

    public void setTransactDate(Date transactDate) {
        this.transactDate = transactDate;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Clob getRequest() {
        return request;
    }

    public void setRequest(Clob request) {
        //tryClob2String(request);
        this.request = request;
    }

    public Clob getResponse() {
        return response;
    }

    public void setResponse(Clob response) {
        //tryClob2String(response);
        this.response = response;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public String getUserType() {
        return userType;
    }

    public void setUserType(String userType) {
        this.userType = userType;
    }

    public String getSourceKey() {
        return sourceKey;
    }

    public void setSourceKey(String sourceKey) {
        this.sourceKey = sourceKey;
    }

//    public static String clobStringConversion(Clob clb) throws IOException, SQLException
//     {
//       if (clb == null)
//      return  "";
//              
//       StringBuffer str = new StringBuffer();
//       String strng;
//                
//      
//     BufferedReader bufferRead = new BufferedReader(clb.getCharacterStream());
//     
//       while ((strng=bufferRead .readLine())!=null)
//        str.append(strng);
//     
//       return str.toString();
//     } 
    
//    public static final String tryClob2String(final Object value) {
//        final Clob clobValue = (Clob) value;
//        String result = null;
//
//        try {
//            final long clobLength = clobValue.length();
//            result = clobValue.getSubString(1, (int) clobValue.length());
//
//        } catch (SQLException e) {
//            log.error("tryClob2String ERROR: {}", e);
//        } finally {
//            if (clobValue != null) {
//                try {
//                    clobValue.free();
//                } catch (SQLException e) {
//                    log.error("CLOB FREE ERROR: {}", e);
//                }
//            }
//        }
//
//        return result;
//    }

}
