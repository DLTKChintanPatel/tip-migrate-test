// LINT_TAG 5CF3C1F65EE81BA2C43D3870FE9B07FA515C52E0994ED4AE77A8CAA22BD53C1D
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
    private String request;
    private String response;
    private String operation;
    private String userType;
    private String sourceKey;
    private String vNumber;
    private String siteCode;
    private String moduleType;
    private long sequenceNumber;
    private String revision;
    private String eventType;
    private String form;
    private String filename;
    private String yearMonth;
    private long atSn;
    private String exportLicense;
    private Date exportDateValid;
    private String exportClassificationUs;
    private String exportClassificationUk;
    private String connectionIp;
    private String proprietary;
    private long attachmentGrp;
    private String poNumber;
    private long poLine;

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

    public String getvNumber() {
        return vNumber;
    }

    public void setvNumber(String vNumber) {
        this.vNumber = vNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public long getSequenceNumber() {
        return sequenceNumber;
    }

    public void setSequenceNumber(long sequenceNumber) {
        this.sequenceNumber = sequenceNumber;
    }

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public String getForm() {
        return form;
    }

    public void setForm(String form) {
        this.form = form;
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public String getYearMonth() {
        return yearMonth;
    }

    public void setYearMonth(String yearMonth) {
        this.yearMonth = yearMonth;
    }

    public long getAtSn() {
        return atSn;
    }

    public void setAtSn(long atSn) {
        this.atSn = atSn;
    }

    public String getExportLicense() {
        return exportLicense;
    }

    public void setExportLicense(String exportLicense) {
        this.exportLicense = exportLicense;
    }

    public Date getExportDateValid() {
        return exportDateValid;
    }

    public void setExportDateValid(Date exportDateValid) {
        this.exportDateValid = exportDateValid;
    }

    public String getExportClassificationUs() {
        return exportClassificationUs;
    }

    public void setExportClassificationUs(String exportClassificationUs) {
        this.exportClassificationUs = exportClassificationUs;
    }

    public String getExportClassificationUk() {
        return exportClassificationUk;
    }

    public void setExportClassificationUk(String exportClassificationUk) {
        this.exportClassificationUk = exportClassificationUk;
    }

    public String getConnectionIp() {
        return connectionIp;
    }

    public void setConnectionIp(String connectionIp) {
        this.connectionIp = connectionIp;
    }

    public String getProprietary() {
        return proprietary;
    }

    public void setProprietary(String proprietary) {
        this.proprietary = proprietary;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }
    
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
