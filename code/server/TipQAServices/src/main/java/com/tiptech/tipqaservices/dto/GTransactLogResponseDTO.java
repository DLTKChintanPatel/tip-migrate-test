// LINT_TAG 9C2AEA032D1FF2B036CA234C7FFE7C25ED734A2F77974B368217A66FC939FBC3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.GTransactLog;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.Reader;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

/**
 *
 * @author CSD5595
 */
public class GTransactLogResponseDTO extends BaseDTO{
    
    final static Logger log = LogManager.getLogger(GTransactLog.class);
    
    
    private long transactId;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date transactDate;
    private String fromDate;
    private String toDate;
    private String loginId;
    private String businessUnit;

    public String getFromDate() {
        return fromDate;
    }

    public void setFromDate(String fromDate) {
        this.fromDate = fromDate;
    }

    public String getToDate() {
        return toDate;
    }

    public void setToDate(String toDate) {
        this.toDate = toDate;
    }

    //@Lob
//    @Basic(fetch = FetchType.EAGER)
//    @Column(name = "REQUEST", columnDefinition = "CLOB", nullable = true)
     private String request;

    //@Lob
//    @Basic(fetch = FetchType.EAGER)
//    @Column(name = "RESPONSE", columnDefinition = "CLOB", nullable = true)
    private String response;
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

    public String getRequest() {
         return request;
    }

    public void setRequest(String request) {
          this.request = request;
    }

    public String getResponse() {
        return response;
    }

    public void setResponse(String response) {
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
    
    
//       public static final String tryClob2String(final Object value) {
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
       
    public static final String clobToString(Clob data) {
        StringBuilder sb = new StringBuilder();
        try {
            if (data != null) {
                Reader reader = data.getCharacterStream();
                BufferedReader br = new BufferedReader(reader);

                String line;
                while (null != (line = br.readLine())) {
                    sb.append(line);
                }
                br.close();
            }
        } catch (SQLException e) {
            e.printStackTrace();
        } catch (IOException e) {
            e.printStackTrace();
            // handle this exception
        }
        return sb.toString();
    }
    
}
