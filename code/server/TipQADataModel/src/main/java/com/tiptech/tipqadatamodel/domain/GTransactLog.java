// LINT_TAG 2A27754B37094883CEAD8C0976E22072A7E1507414753A1AAFA832815D7270B4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

//import static java.lang.Math.log;
//import static java.rmi.server.LogStream.log;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.sql.Clob;

import java.util.Date;
import javax.persistence.Lob;
//import javax.persistence.Basic;
//import javax.persistence.Column;
//import javax.persistence.FetchType;
//import javax.persistence.Lob;

/**
 *
 * @author mob
 */
public class GTransactLog extends DomainBase {
 
    private long transactId;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date transactDate;
//    private String fromDate;
//    private String toDate;
    private String loginId;
    private String businessUnit;

    @Lob
//    @Basic(fetch = FetchType.EAGER)
//    @Column(name = "REQUEST", columnDefinition = "CLOB", nullable = true)
     private Clob request;

    @Lob
//    @Basic(fetch = FetchType.EAGER)
//    @Column(name = "RESPONSE", columnDefinition = "CLOB", nullable = true)
    private Clob response;
    private String operation;
    private String userType;
    private String sourceKey;

    public GTransactLog(Object[] element) {
       this.transactId = ((Number)element[0]).longValue();
       this.transactDate = (Date)element[1];
        this.loginId = (String)element[2];
        this.businessUnit = (String)element[3];
        this.request = (Clob)element[4];
        this.response = (Clob)element[5];
        this.operation = (String)element[6];
        this.userType = (String)element[7];
        this.sourceKey = (String)element[8];
    }

    public GTransactLog() {
    }
    

    
    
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
    
//     public String getFromDate() {
//        return fromDate;
//    }
//
//    public void setFromDate(String fromDate) {
//        this.fromDate = fromDate;
//    }
//
//    public String getToDate() {
//        return toDate;
//    }
//
//    public void setToDate(String toDate) {
//        this.toDate = toDate;
//    }
//    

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
    
// private String clobToString(Clob data) {
//    StringBuilder sb = new StringBuilder();
//    try {
//        Reader reader = data.getCharacterStream();
//        BufferedReader br = new BufferedReader(reader);
//
//        String line;
//        while(null != (line = br.readLine())) {
//            sb.append(line);
//        }
//        br.close();
//    } catch (SQLException e) {
//        e.printStackTrace();
//    } catch (IOException e) {
//        e.printStackTrace();
//        // handle this exception
//    }
//    return sb.toString();
//}

   

 

}
