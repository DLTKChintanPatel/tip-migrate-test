// LINT_TAG 21693B82E66DBA83B7986593392F05E7DC3890AE0D8874B9E9FED032E46D2CBA
package com.tiptech.tipqadatamodel.domain;


import java.math.BigDecimal;
import java.util.Date;
import java.util.Map;

public class CmEngChngReqRelDTO extends CmEngChngReqRel {
    // non-db fields
    private String caStatus;
    private String chStatus;
    private String cmStatus;
    private String ncStatus;

    // Custom Element Data
    private Map<Long, CmCustomData> customElementDataMap;

    public CmEngChngReqRelDTO() {
    }

    public CmEngChngReqRelDTO(Object[] item) {
        int index = 0;
        this.setCmsn(((BigDecimal) item[index++]).longValue());
        this.setPartNumber((String) item[index++]);
        this.setOldRev((String) item[index++]);
        this.setNewRev((String) item[index++]);
        this.setDmNum((item[index] != null) ? ((BigDecimal) item[index]).longValue() : null);
        index++;
        this.setDocRev((String) item[index++]);
        this.setDmTypeCode((String) item[index++]);
        this.setDmCategoryCode((String) item[index++]);
        this.setCategory((String) item[index++]);
        this.setChangeClassification((String) item[index++]);
        this.setChangeDisposition((String) item[index++]);
        this.setChangeEffectivity((String) item[index++]);
        this.setCaNum((String) item[index++]);
        this.setChNum((String) item[index++]);
        this.setCmNum((String) item[index++]);
        this.setNcNum((String) item[index++]);
        this.setBusinessUnit((String) item[index++]);
        this.setWhoModified((String) item[index++]);
        this.setDateModified((Date) item[index++]);
        this.setRevision(((BigDecimal) item[index++]).longValue());
        this.setCmEngChngReqRelPk(((BigDecimal) item[index++]).longValue());
        this.setCaStatus((String) item[index++]);
        this.setChStatus((String) item[index++]);
        this.setCmStatus((String) item[index++]);
        this.setNcStatus((String) item[index++]);
    }

    public String getCaStatus() {
        return caStatus;
    }

    public void setCaStatus(String caStatus) {
        this.caStatus = caStatus;
    }

    public String getChStatus() {
        return chStatus;
    }

    public void setChStatus(String chStatus) {
        this.chStatus = chStatus;
    }

    public String getCmStatus() {
        return cmStatus;
    }

    public void setCmStatus(String cmStatus) {
        this.cmStatus = cmStatus;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public Map<Long, CmCustomData> getCustomElementDataMap() {
        return customElementDataMap;
    }

    public void setCustomElementDataMap(Map<Long, CmCustomData> customElementDataMap) {
        this.customElementDataMap = customElementDataMap;
    }
}
